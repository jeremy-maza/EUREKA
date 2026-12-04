import 'reflect-metadata';
import { Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { API_PREFIX, configureApp } from './common/configure-app';
import { parseCorsOrigins } from './config/cors.config';

async function bootstrap(): Promise<void> {
  const app = await NestFactory.create(AppModule);
  const config = app.get(ConfigService);
  // `Retry-After` debe ser legible desde otro origen: el frontend lo muestra en los 429 (login limitado).
  app.enableCors({
    origin: parseCorsOrigins(
      config.get<string>('CORS_ORIGIN', 'http://localhost:5173'),
      config.get<string>('CORS_ALLOWED_ORIGINS'),
    ),
    exposedHeaders: ['Retry-After'],
  });
  app.enableShutdownHooks();
  configureApp(app);

  const port = config.get<number>('PORT', 3000);
  await app.listen(port);
  Logger.log(
    `API lista en http://localhost:${port}/${API_PREFIX} — docs en /${API_PREFIX}/docs`,
    'Bootstrap',
  );
}

void bootstrap();
