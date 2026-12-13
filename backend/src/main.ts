import { NestFactory } from '@nestjs/core';
import { spawn } from 'child_process';
import { dirname, join } from 'path';
import { AppModule } from './app.module';

function startJsonServer() {
  const dbPath = join(__dirname, '..', 'data', 'db.json');
  const pkgPath = require.resolve('json-server/package.json');
  const pkg = require(pkgPath);
  const binRel = typeof pkg.bin === 'string' ? pkg.bin : pkg.bin['json-server'];
  const jsonServerScript = join(dirname(pkgPath), binRel);

  const child = spawn(
    process.execPath,
    [jsonServerScript, '--watch', dbPath, '--port', '3001'],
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
