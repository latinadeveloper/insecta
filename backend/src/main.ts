// backend/src/main.ts

import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Enable CORS with configuration
  app.enableCors({
    origin: 'http://localhost:3001', // Allow requests from the frontend
    credentials: true, // Allow cookies or auth headers if needed
  });

  await app.listen(3000);
}
bootstrap();
