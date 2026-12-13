import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { AviaController } from './avia.controller';
import { DatabaseService } from './shared/database/database.service';

@Module({
  imports: [
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', '..', 'dist', 'avia-booking', 'browser'),
      exclude: ['/api/{*test}'],
    }),
  ],
  controllers: [AviaController],
  providers: [DatabaseService],
})
export class AppModule {}
