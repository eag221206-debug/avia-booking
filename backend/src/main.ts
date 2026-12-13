import { NestFactory } from '@nestjs/core';
import { spawn } from 'child_process';
import { join } from 'path';
import { AppModule } from './app.module';

function startJsonServer() {
  const dbPath = join(__dirname, '..', 'data', 'db.json');
  const jsonServerBin = join(__dirname, '..', 'node_modules', '.bin', 'json-server');

  const child = spawn(jsonServerBin, ['--watch', dbPath, '--port', '3001'], {
    stdio: 'inherit',
    shell: true,
  });

  child.on('error', (err) => {
    console.error('Ошибка запуска json-server:', err);
  });
}

async function bootstrap() {
  startJsonServer();

  const app = await NestFactory.create(AppModule);

  app.setGlobalPrefix('api');

  app.enableCors({
    origin: true,
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
    allowedHeaders: 'Content-Type, Accept, Authorization',
    credentials: true,
  });

  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
