import { Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { CLOCK, Clock } from '../common/domain/clock';
import { InMemoryLoginAttemptStore } from './data/in-memory-login-attempt.store';
import {
  BcryptPasswordHasher,
  CryptoRefreshTokenFactory,
  JwtAccessTokenSigner,
  PrismaRefreshTokenRepository,
  PrismaUserRepository,
} from './data/prisma-auth.repositories';
import { AuthUseCases } from './domain/auth.use-cases';
import {
  ACCESS_TOKEN_SIGNER,
  AccessTokenSigner,
  AUTH_SETTINGS,
  AuthSettings,
  LOGIN_ATTEMPT_STORE,
  LoginAttemptStore,
  PASSWORD_HASHER,
  PasswordHasher,
  REFRESH_TOKEN_FACTORY,
  REFRESH_TOKEN_REPOSITORY,
  RefreshTokenFactory,
  RefreshTokenRepository,
  USER_REPOSITORY,
  UserRepository,
} from './domain/ports';
import { AuthController } from './presentation/auth.controller';

@Module({
  controllers: [AuthController],
  providers: [
    { provide: USER_REPOSITORY, useClass: PrismaUserRepository },
    { provide: REFRESH_TOKEN_REPOSITORY, useClass: PrismaRefreshTokenRepository },
    { provide: PASSWORD_HASHER, useClass: BcryptPasswordHasher },
    { provide: ACCESS_TOKEN_SIGNER, useClass: JwtAccessTokenSigner },
    { provide: REFRESH_TOKEN_FACTORY, useClass: CryptoRefreshTokenFactory },
    {
      provide: AUTH_SETTINGS,
      inject: [ConfigService],
      useFactory: (config: ConfigService): AuthSettings => ({
        refreshTokenTtlDays: Number(config.get('REFRESH_TOKEN_TTL_DAYS') ?? 30),
        loginMaxFailures: Number(config.get('LOGIN_EMAIL_MAX_FAILURES') ?? 5),
        loginWindowMs: Number(config.get('LOGIN_EMAIL_WINDOW_MS') ?? 900_000),
      }),
    },
    {
      provide: LOGIN_ATTEMPT_STORE,
      inject: [AUTH_SETTINGS, CLOCK],
      useFactory: (settings: AuthSettings, clock: Clock): LoginAttemptStore =>
        new InMemoryLoginAttemptStore(settings.loginWindowMs, () => clock.now()),
    },
    {
      provide: AuthUseCases,
      inject: [
        USER_REPOSITORY,
        REFRESH_TOKEN_REPOSITORY,
        PASSWORD_HASHER,
        ACCESS_TOKEN_SIGNER,
        REFRESH_TOKEN_FACTORY,
        CLOCK,
        AUTH_SETTINGS,
        LOGIN_ATTEMPT_STORE,
      ],
      useFactory: (
        users: UserRepository,
        tokens: RefreshTokenRepository,
        hasher: PasswordHasher,
        signer: AccessTokenSigner,
        factory: RefreshTokenFactory,
        clock: Clock,
        settings: AuthSettings,
        attempts: LoginAttemptStore,
      ) => new AuthUseCases(users, tokens, hasher, signer, factory, clock, settings, attempts),
    },
  ],
  exports: [USER_REPOSITORY],
})
export class AuthModule {}
