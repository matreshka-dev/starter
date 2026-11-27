import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MatreshkaWsGateway } from './matreshka-ws.gateway';

@Module({
  imports: [ConfigModule],
  providers: [MatreshkaWsGateway],
})
export class MatreshkaWsModule {}
