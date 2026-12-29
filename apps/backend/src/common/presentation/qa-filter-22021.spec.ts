import type { ArgumentsHost } from '@nestjs/common';
import { AppError } from '../domain/app-error';
import { HttpErrorFilter } from './http-exception.filter';

/**
 * QA Gilang, alur 2026-12-29 #7, review ulang ke-2.
 * Jaring pengaman SQLSTATE 22021 lewat jalur `catch()` utuh (bukan hanya helper-nya):
 * status, bentuk body kontrak `Error`, dan urutan prioritas terhadap AppError/HttpException.
 */
interface Captured {
  status: number;
  body: { error: { code: string; message: string; details?: Record<string, string> } };
}

function run(exception: unknown): Captured {
  const out = { status: 0, body: undefined } as unknown as Captured;
  const res = {
    status(code: number) {
      out.status = code;
      return this;
    },
    json(body: Captured['body']) {
      out.body = body;
      return this;
    },
  };
  const host = { switchToHttp: () => ({ getResponse: () => res }) } as unknown as ArgumentsHost;
  new HttpErrorFilter().catch(exception, host);
  return out;
}

// Bentuk pesan Prisma (query engine / driver adapter pg) untuk NUL di parameter.
const PRISMA_UNKNOWN = Object.assign(
  new Error(
    'Invalid `prisma.group.findUnique()` invocation:\n\nError occurred during query execution:\n' +
      'ConnectorError(ConnectorError { kind: QueryError(PostgresError { code: "22021", ' +
      'message: "invalid byte sequence for encoding \\"UTF8\\": 0x00" }) })',
  ),
  { name: 'PrismaClientUnknownRequestError', clientVersion: '6.x' },
);

describe('QA review ulang ke-2: filter memetakan 22021 ke 400 VALIDATION_FAILED', () => {
  it('error Prisma ber-pesan "invalid byte sequence" dibalas 400 dengan bentuk Error kontrak', () => {
    const { status, body } = run(PRISMA_UNKNOWN);
    expect(status).toBe(400);
    expect(body.error.code).toBe('VALIDATION_FAILED');
    expect(typeof body.error.message).toBe('string');
    expect(body.error.details).toEqual({ body: expect.any(String) });
  });

  it('respons tidak membocorkan detail query/engine', () => {
    const { body } = run(PRISMA_UNKNOWN);
    const text = JSON.stringify(body);
    expect(text).not.toMatch(/prisma|ConnectorError|22021|0x00/i);
  });

  it('error dengan meta.code 22021 (driver adapter) juga 400', () => {
    const err = Object.assign(new Error('Raw query failed'), { code: 'P2010', meta: { code: '22021' } });
    expect(run(err).status).toBe(400);
  });

  it('AppError tetap didahulukan walau pesannya mirip', () => {
    const { status, body } = run(new AppError(404, 'NOT_FOUND', 'invalid byte sequence for encoding'));
    expect(status).toBe(404);
    expect(body.error.code).toBe('NOT_FOUND');
  });

  it('error lain tetap 500 INTERNAL_ERROR (jaring pengaman tidak menelan semua error)', () => {
    const { status, body } = run(new Error('connection terminated unexpectedly'));
    expect(status).toBe(500);
    expect(body.error.code).toBe('INTERNAL_ERROR');
  });
});
