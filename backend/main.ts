import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(); // Para que el frontend pueda conectar
  await app.listen(3001);
  console.log('API Tienda FLT en puerto 3001');
}
bootstrap();
