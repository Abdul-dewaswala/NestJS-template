import {
  Injectable,
  BadRequestException,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectModel } from '@nestjs/sequelize';
import * as bcrypt from 'bcrypt';
import * as crypto from 'crypto';
import { User } from '../../models/user.model';
import { UserDetail } from '../../models/user-detail.model';
import { RegisterDto, LoginDto, ForgotPasswordDto, ResetPasswordDto, UpdateProfileDto } from './onboarding.dto';
import { JwtPayload, AuthResponse } from './onboarding.interface';
import { MailService } from '../../common/services/mail.service';
import { I18nService } from '../../common/i18n/i18n.service';
import { LoggerService } from '../../common/logger/logger.service';

@Injectable()
export class OnboardingService {
  constructor(
    @InjectModel(User) private readonly userModel: typeof User,
    @InjectModel(UserDetail) private readonly userDetailModel: typeof UserDetail,
    private readonly jwtService: JwtService,
    private readonly mailService: MailService,
    private readonly i18n: I18nService,
    private readonly logger: LoggerService,
  ) {}

  async register(dto: RegisterDto): Promise<AuthResponse> {
    const existingUser = await this.userModel.findOne({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException(this.i18n.t('user_already_exists'));
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    const verifyToken = crypto.randomBytes(32).toString('hex');

    const user = await this.userModel.create({
      username: dto.username,
      email: dto.email,
      password: hashedPassword,
      firstname: dto.firstname || null,
      lastname: dto.lastname || null,
      verifyToken,
    } as any);

    await this.userDetailModel.create({ userId: user.id } as any);
    await this.mailService.sendVerificationEmail(dto.email, verifyToken);

    this.logger.log(`User registered: ${dto.email}`);
    return { message: this.i18n.t('register_success') };
  }

  async login(dto: LoginDto): Promise<AuthResponse> {
    const user = await this.userModel.findOne({ where: { email: dto.email } });
    if (!user) {
      throw new UnauthorizedException(this.i18n.t('invalid_credentials'));
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException(this.i18n.t('invalid_credentials'));
    }

    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      username: user.username,
    };
    const accessToken = this.jwtService.sign(payload);

    this.logger.log(`User logged in: ${dto.email}`);
    return {
      message: this.i18n.t('login_success'),
      accessToken,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        firstname: user.firstname,
        lastname: user.lastname,
      },
    };
  }

  async forgotPassword(dto: ForgotPasswordDto): Promise<AuthResponse> {
    const user = await this.userModel.findOne({ where: { email: dto.email } });
    if (!user) {
      throw new NotFoundException(this.i18n.t('user_not_found'));
    }

    const resetToken = crypto.randomBytes(32).toString('hex');
    await user.update({ resetToken });
    await this.mailService.sendPasswordResetEmail(dto.email, resetToken);

    this.logger.log(`Password reset requested for: ${dto.email}`);
    return { message: this.i18n.t('password_reset_sent') };
  }

  async resetPassword(dto: ResetPasswordDto): Promise<AuthResponse> {
    const user = await this.userModel.findOne({
      where: { resetToken: dto.token },
    });
    if (!user) {
      throw new BadRequestException(this.i18n.t('token_invalid'));
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);
    await user.update({ password: hashedPassword, resetToken: null });

    this.logger.log(`Password reset for user: ${user.email}`);
    return { message: this.i18n.t('password_reset_success') };
  }

  async verifyToken(token: string): Promise<AuthResponse> {
    const user = await this.userModel.findOne({
      where: { verifyToken: token },
    });
    if (!user) {
      throw new BadRequestException(this.i18n.t('token_invalid'));
    }

    await user.update({
      verifyToken: null,
      verifiedAt: new Date(),
    });

    this.logger.log(`Email verified for user: ${user.email}`);
    return { message: this.i18n.t('email_verified') };
  }

  async updateProfile(userId: number, dto: UpdateProfileDto): Promise<AuthResponse> {
    const user = await this.userModel.findByPk(userId);
    if (!user) {
      throw new NotFoundException(this.i18n.t('user_not_found'));
    }

    if (dto.firstname !== undefined || dto.lastname !== undefined) {
      await user.update({
        firstname: dto.firstname ?? user.firstname,
        lastname: dto.lastname ?? user.lastname,
      });
    }

    const { firstname, lastname, ...detailFields } = dto;
    if (Object.keys(detailFields).length > 0) {
      await this.userDetailModel.update(detailFields, {
        where: { userId },
      });
    }

    this.logger.log(`Profile updated for user ID: ${userId}`);
    return { message: this.i18n.t('profile_updated') };
  }

  async logout(userId: number): Promise<AuthResponse> {
    const user = await this.userModel.findByPk(userId);
    if (user) {
      await user.update({ rememberToken: null });
    }
    this.logger.log(`User logged out: ID ${userId}`);
    return { message: this.i18n.t('logout_success') };
  }
}

