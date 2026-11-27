import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import {
  OnGatewayConnection,
  OnGatewayDisconnect,
  OnGatewayInit,
  WebSocketGateway,
  WebSocketServer,
} from '@nestjs/websockets';
import type { IncomingMessage } from 'node:http';
import type { Client } from '@matreshka/bff/core';
import type { Server, WebSocket } from 'ws';
import { resolveClientSettings } from '../../matreshka/host/client-settings-resolver';
import { matreshkaInstance } from '../../matreshka/host/matreshka-instance';
import { isMatreshkaWsTlsEnabled } from './matreshka-ws-tls';

function matreshkaWsGatewayPort(): number {
  const raw = process.env.MATRESHKA_WS_PORT ?? '3001';
  const port = Number(raw);
  return Number.isFinite(port) && port > 0 ? port : 3001;
}

@WebSocketGateway(matreshkaWsGatewayPort())
export class MatreshkaWsGateway
  implements OnGatewayInit, OnGatewayConnection, OnGatewayDisconnect
{
  @WebSocketServer()
  server!: Server;

  private readonly logger = new Logger(MatreshkaWsGateway.name);
  private readonly matreshkaClients = new WeakMap<WebSocket, Client>();

  constructor(private readonly configService: ConfigService) {}

  afterInit() {
    const protocol = isMatreshkaWsTlsEnabled() ? 'WSS' : 'WS';
    this.logger.log(
      `Matreshka ${protocol} server started on port ${this.resolvePort()}`,
    );
  }

  handleConnection(client: WebSocket, request?: IncomingMessage) {
    const query = request?.url?.split('?')[1] ?? '';
    const params = new URLSearchParams(query);

    const matreshkaClient = matreshkaInstance.getClient(params);
    this.matreshkaClients.set(client, matreshkaClient);

    matreshkaClient.error$.subscribe((error) => {
      this.logger.error(error);
    });

    client.on('message', (message: Buffer) => {
      matreshkaClient.newMessage(message.toString());
    });

    matreshkaClient.attachTransport((message) => {
      try {
        client.send(JSON.stringify(message));
      } catch (error) {
        this.logger.error(error);
      }
    });

    matreshkaInstance.initClient(
      matreshkaClient,
      params,
      resolveClientSettings,
    );
  }

  handleDisconnect(client: WebSocket) {
    const matreshkaClient = this.matreshkaClients.get(client);
    if (matreshkaClient) {
      matreshkaClient.detachTransport();
      matreshkaInstance.clientDisconnect$.next(matreshkaClient);
    }
  }

  private resolvePort(): number {
    const raw = this.configService.get<string>('MATRESHKA_WS_PORT', '3001');
    const port = Number(raw);
    return Number.isFinite(port) && port > 0 ? port : 3001;
  }
}
