import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { OnboardingController } from './onboarding.controller';
import { OnboardingService } from './onboarding.service';
import { User } from '../../models/user.model';
import { UserDetail } from '../../models/user-detail.model';
import { MailService } from '../../common/services/mail.service';
import { I18nService } from '../../common/i18n/i18n.service';
import { LoggerService } from '../../common/logger/logger.service';

@Module({
  imports: [SequelizeModule.forFeature([User, UserDetail])],
  controllers: [OnboardingController],
  providers: [OnboardingService, MailService, I18nService, LoggerService],
  exports: [OnboardingService],
})
export class OnboardingModule {}

