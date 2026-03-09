import { NestFactory } from '@nestjs/core';
import { VersioningType } from '@nestjs/common';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { LoggerService } from './common/logger/logger.service';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Global Logger
  const logger = app.get(LoggerService);
  app.useLogger(logger);

  // Global Exception Filter
  app.useGlobalFilters(new HttpExceptionFilter(logger));

  // Enable CORS
  app.enableCors();

  // Enable API Versioning (URI-based: /api/v1/..., /api/v2/...)
  app.setGlobalPrefix('api');
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // Swagger Setup
  const config = new DocumentBuilder()
    .setTitle('NestJS Application API')
    .setDescription(
      'API documentation for the NestJS application.\n\n' +
      '**Multi-language Support:** Set the `Accept-Language` header to receive responses in your preferred language.\n\n' +
      'Supported languages: `en` (English), `ar` (Arabic), `fr` (French). Defaults to `en`.',
    )
    .setVersion('1.0')
    .addBearerAuth()
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  const port = process.env.APP_PORT || 3000;
  await app.listen(port);
  logger.log(`Application is running on: http://localhost:${port}`);
  logger.log(`Swagger docs available at: http://localhost:${port}/api/docs`);
}
bootstrap();
