import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      transform: true,
      whitelist: true,
      forbidNonWhitelisted: true,
    }),
  );

  const config = new DocumentBuilder()
    .setTitle('Schedule Pet API')
    .setDescription(
      'API completa para agendamento de serviços em pet shops. Gerencia usuários, pets, raças, pet shops, serviços e agendamentos.',
    )
    .setVersion('1.0.0')
    .addTag('Auth', 'Autenticação e autorização')
    .addTag('Users', 'Gerenciamento de usuários')
    .addTag('Pets', 'Gerenciamento de pets')
    .addTag('Breeds', 'Raças de animais')
    .addTag('PetShops', 'Gerenciamento de pet shops')
    .addTag('Appointments', 'Agendamentos de serviços')
    .addBearerAuth()
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document);

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
