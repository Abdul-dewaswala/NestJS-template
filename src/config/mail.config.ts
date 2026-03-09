import { ConfigService } from '@nestjs/config';

export interface MailConfig {
  host: string;
  port: number;
  user: string;
  password: string;
  from: string;
}

export const getMailConfig = (configService: ConfigService): MailConfig => ({
  host: configService.get<string>('MAIL_HOST', 'smtp.gmail.com'),
  port: configService.get<number>('MAIL_PORT', 587),
  user: configService.get<string>('MAIL_USER', ''),
  password: configService.get<string>('MAIL_PASSWORD', ''),
  from: configService.get<string>('MAIL_FROM', 'noreply@nestjs-app.com'),
});

