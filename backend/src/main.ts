import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { ValidationErrorFilter } from './mongo-validation.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Apply validation globally for incoming DTOs
  app.useGlobalPipes(new ValidationPipe());
  
  // Enable Cross-Origin Resource Sharing
  app.enableCors();
  
  // Apply the custom MongoDB validation error filter
  app.useGlobalFilters(new ValidationErrorFilter());
  
  // Listen on the environment port or default to 3000
  await app.listen(process.env.PORT || 3000);
}

bootstrap();