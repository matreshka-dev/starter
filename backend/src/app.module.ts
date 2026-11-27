import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { MatreshkaWsModule } from './matreshka/matreshka-ws.module';

@Module({
  imports: [ConfigModule.forRoot(), MatreshkaWsModule],
})
export class AppModule {}
