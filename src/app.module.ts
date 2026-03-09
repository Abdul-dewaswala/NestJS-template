import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { JwtModule } from '@nestjs/jwt';
import { OnboardingModule } from './modules/onboarding/onboarding.module';
import { getDatabaseConfig } from './config/database.config';
import { User } from './models/user.model';
import { UserDetail } from './models/user-detail.model';
import { LoggerService } from './common/logger/logger.service';
import { I18nService } from './common/i18n/i18n.service';
import { LoggerMiddleware } from './common/middleware/logger.middleware';
import { LanguageMiddleware } from './common/middleware/language.middleware';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),
    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        ...getDatabaseConfig(configService),
        models: [User, UserDetail],
      }),
      inject: [ConfigService],
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      useFactory: (configService: ConfigService) => ({
        secret: configService.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: configService.get<string>('JWT_EXPIRES_IN', '1h') as any,
        },
      }),
      inject: [ConfigService],
      global: true,
    }),
    OnboardingModule,
  ],
  providers: [LoggerService, I18nService],
  exports: [LoggerService, I18nService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LanguageMiddleware, LoggerMiddleware).forRoutes('*');
  }
}
