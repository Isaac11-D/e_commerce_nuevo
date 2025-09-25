import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

// Crea el servidor que estará escuchando en el puerto 3000 y es el que levantará
async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe()); // esta línea se toma de la documentación
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
