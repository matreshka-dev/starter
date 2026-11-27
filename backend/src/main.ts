import 'dotenv/config';
import { NestFactory } from '@nestjs/core';
import { NestExpressApplication } from '@nestjs/platform-express';
import { AppModule } from './app.module';
import { MatreshkaWsAdapter } from './matreshka/matreshka-ws.adapter';

function matreshkaCorsOrigins(): string[] {
  const ids = (process.env.APPLICATION_IDS ?? 'localhost:4200').split(',');

  const origins = ids
    .map((id) => id.trim())
    .filter(Boolean)
    .flatMap((id) => {
      if (id.includes('://')) {
        return [id];
      }

      return [`http://${id}`, `https://${id}`];
    });

  return [...new Set(origins)];
}

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  app.enableCors({
    origin: matreshkaCorsOrigins(),
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  });
  app.useWebSocketAdapter(new MatreshkaWsAdapter(app));
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
