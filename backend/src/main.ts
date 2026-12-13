import { NestFactory } from '@nestjs/core';
import { existsSync } from 'fs';
import { join } from 'path';
import { AppModule } from './app.module';

function startEmbeddedJsonServer() {
  const candidates = [
    join(__dirname, '..', 'data', 'db.json'),
    join(__dirname, '..', '..', 'db.json'),
    join(process.cwd(), 'backend', 'data', 'db.json'),
    join(process.cwd(), 'db.json'),
  ];
  const dbPath = candidates.find((p) => existsSync(p)) ?? candidates[0];
  console.log('Встроенный json-server запускается с базой:', dbPath);

  try {
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    const jsonServer = require('json-server');
    const server = jsonServer.create();
    const router = jsonServer.router(dbPath);
    const middlewares = jsonServer.defaults();

    server.use(middlewares);
    server.use(router);
    server.listen(3001, '127.0.0.1', () => {
      console.log('json-server слушает http://127.0.0.1:3001');
    });
  } catch (err) {
    console.error('Ошибка встроенного json-server:', err);
  }
}

async function bootstrap() {
  startEmbeddedJsonServer();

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
