import { Logger } from '@nestjs/common';
import { WsAdapter } from '@nestjs/platform-ws';
import type { INestApplicationContext } from '@nestjs/common';
import type { IncomingMessage } from 'node:http';
import type { Server as HttpServer } from 'node:http';
import { createServer, type Server as HttpsServer } from 'node:https';
import { WebSocketServer, type WebSocket } from 'ws';
import { resolveMatreshkaWsTlsOptions } from './matreshka-ws-tls';

export type MatreshkaRawWsConnectionHandler = (
  client: WebSocket,
  request: IncomingMessage,
) => void;

/** WS-адаптер Matreshka: общий HTTP(S)-сервер на порту, маршрутизация по path. */
export class MatreshkaWsAdapter extends WsAdapter {
  static active: MatreshkaWsAdapter | undefined;

  protected override readonly logger = new Logger(MatreshkaWsAdapter.name);
  private httpsServer: HttpsServer | null = null;

  constructor(appOrHttpServer: INestApplicationContext) {
    super(appOrHttpServer);
    MatreshkaWsAdapter.active = this;
  }

  create(port: number, options: Record<string, unknown> = {}): unknown {
    const tlsOptions = resolveMatreshkaWsTlsOptions();
    const { path, ...wsOptions } = options;

    const httpServer = this.ensureSharedHttpServer(port, tlsOptions);
    this.listenHttpServer(httpServer, port, tlsOptions !== null);

    const wsServer = Object.assign(
      new WebSocketServer({
        noServer: true,
        ...wsOptions,
      }),
      { path: '/' },
    );
    this.bindErrorHandler(wsServer);
    this.addWsServerToRegistry(
      wsServer,
      port,
      typeof path === 'string' ? path : '/',
    );

    return wsServer;
  }

  /** Дополнительный path на том же порту. */
  registerRawWsPath(
    port: number,
    path: string,
    onConnection: MatreshkaRawWsConnectionHandler,
  ): void {
    const tlsOptions = resolveMatreshkaWsTlsOptions();
    const httpServer = this.ensureSharedHttpServer(port, tlsOptions);
    this.listenHttpServer(httpServer, port, tlsOptions !== null);

    const wsServer = Object.assign(new WebSocketServer({ noServer: true }), {
      path,
    });
    this.bindErrorHandler(wsServer);
    wsServer.on('connection', onConnection);
    this.addWsServerToRegistry(wsServer, port, path);
  }

  protected override ensureHttpServerExists(
    port: number,
    httpServer?: HttpServer,
  ): HttpServer | undefined {
    const existing = this.httpServersRegistry.get(port) as
      HttpServer | undefined;
    if (existing) {
      return existing;
    }

    return super.ensureHttpServerExists(port, httpServer);
  }

  private ensureSharedHttpServer(
    port: number,
    tlsOptions: ReturnType<typeof resolveMatreshkaWsTlsOptions>,
  ): HttpServer | HttpsServer {
    if (tlsOptions) {
      if (!this.httpsServer) {
        this.httpsServer = createServer(tlsOptions);
        this.httpsServer.on('error', (error) => {
          this.logger.error('Matreshka WSS server error', error);
        });
      }

      return this.ensureHttpServerExists(port, this.httpsServer)!;
    }

    return this.ensureHttpServerExists(port)!;
  }

  private listenHttpServer(
    httpServer: HttpServer | HttpsServer,
    port: number,
    tls: boolean,
  ): void {
    if (httpServer.listening) {
      return;
    }

    httpServer.listen(port, () => {
      this.logger.log(
        `Matreshka ${tls ? 'WSS' : 'WS'} server listening on port ${port}`,
      );
    });
  }
}
