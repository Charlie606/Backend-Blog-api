import { NestFactory, Reflector } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { ROlesGuard } from './auth/roles.guard';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    forbidNonWhitelisted: true,
    transform: true
  }))

// const reflector = app.get(Reflector)
// app.useGlobalGuards(new JwtAuthGuard(reflector))

const reflector = app.get(Reflector)
app.useGlobalGuards( new JwtAuthGuard(reflector), new ROlesGuard(reflector))

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
