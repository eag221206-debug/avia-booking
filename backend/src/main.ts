import { NestFactory } from '@nestjs/core';
import { spawn } from 'child_process';
import { existsSync } from 'fs';
import { dirname, join } from 'path';
import { AppModule } from './app.module';

function startJsonServer() {
  const candidates = [
    join(__dirname, '..', 'data', 'db.json'),
    join(__dirname, '..', '..', 'db.json'),
    join(process.cwd(), 'backend', 'data', 'db.json'),
    join(process.cwd(), 'db.json'),
  ];
  const dbPath = candidates.find((p) => existsSync(p)) ?? candidates[0];
  console.log('Запуск json-server с базой:', dbPath);

  const pkgPath = require.resolve('json-server/package.json');
  const pkg = require(pkgPath);
  const binRel = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin['json-server'];
  const jsonServerScript = join(dirname(pkgPath), binRel);

  const child = spawn(
    process.execPath,
    [jsonServerScript, dbPath, '--port', '3001', '--host', '127.0.0.1'],
    { stdio: 'inherit' },
  );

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
