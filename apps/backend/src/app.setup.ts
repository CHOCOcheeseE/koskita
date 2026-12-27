import { INestApplication } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import helmet from 'helmet';
import { HttpErrorFilter } from './common/presentation/http-exception.filter';
import { createValidationPipe } from './common/presentation/validation';
import { resolveCorsOrigins } from './config/cors';

/** Pengaturan bersama untuk main.ts dan tes e2e (header keamanan dan CORS ikut dites). */
export function configureApp(app: INestApplication): void {
  app.use(helmet());
  app.enableCors({ origin: resolveCorsOrigins(app.get(ConfigService).get<string>('CORS_ORIGINS')) });
  app.setGlobalPrefix('v1');
  app.useGlobalPipes(createValidationPipe());
  app.useGlobalFilters(new HttpErrorFilter());
}
