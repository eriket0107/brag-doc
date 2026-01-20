import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

import { env } from '../env';
import { ConsoleLogger } from '@nestjs/common';

const port = env.PORT || 3000;
const URL =
  env.NODE_ENV === 'prod'
    ? `https://${env.HOST}:${port}`
    : ` http://${env.HOST}:${port}`;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    logger: new ConsoleLogger({
      colors: true,
      logLevels: ['verbose', 'debug', 'log', 'warn', 'error', 'fatal'],
    }),
  });

  const config = new DocumentBuilder()
    .setTitle('Brag Brain')
    .setDescription('The cats API description')
    .setVersion('1.0')
    .addTag('cats')
    .build();
  const documentFactory = () => SwaggerModule.createDocument(app, config);

  SwaggerModule.setup('api', app, documentFactory);

  await app.listen(port, '0.0.0.0');
  console.log(`🚀  Application is running on: ${URL}`);
  console.log(`📝 Swagger is running on: ${URL}/api`);
}

void bootstrap();
