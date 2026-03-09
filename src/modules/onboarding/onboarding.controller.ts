import {
  Controller,
  Post,
  Put,
  Get,
  Body,
  Query,
  Req,
  UseGuards,
  UsePipes,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiHeader,
} from '@nestjs/swagger';
import type { Request } from 'express';
import { OnboardingService } from './onboarding.service';
import {
  RegisterDto,
  LoginDto,
  ForgotPasswordDto,
  ResetPasswordDto,
  UpdateProfileDto,
} from './onboarding.dto';
import { JoiValidationPipe } from '../../common/pipes/joi-validation.pipe';
import {
  registerSchema,
  loginSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
  updateProfileSchema,
} from './onboarding.validation';
import { JwtAuthGuard } from '../../common/guards/jwt-auth.guard';

@ApiTags('Onboarding')
@ApiHeader({
  name: 'Accept-Language',
  required: false,
  description: 'Language preference (en, ar, fr)',
  enum: ['en', 'ar', 'fr'],
})
@Controller('onboarding')
export class OnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post('register')
  @ApiOperation({ summary: 'Register a new user' })
  @ApiResponse({ status: 201, description: 'User registered successfully' })
  @ApiResponse({ status: 400, description: 'Validation error or user already exists' })
  @UsePipes(new JoiValidationPipe(registerSchema))
  async register(@Req() req: Request, @Body() dto: RegisterDto) {
    return this.onboardingService.register(dto, (req as any).lang);
  }

  @Post('login')
  @ApiOperation({ summary: 'Login user' })
  @ApiResponse({ status: 200, description: 'Login successful' })
  @ApiResponse({ status: 401, description: 'Invalid credentials' })
  @UsePipes(new JoiValidationPipe(loginSchema))
  async login(@Req() req: Request, @Body() dto: LoginDto) {
    return this.onboardingService.login(dto, (req as any).lang);
  }

  @Post('forgot-password')
  @ApiOperation({ summary: 'Request password reset' })
  @ApiResponse({ status: 200, description: 'Password reset email sent' })
  @ApiResponse({ status: 404, description: 'User not found' })
  @UsePipes(new JoiValidationPipe(forgotPasswordSchema))
  async forgotPassword(@Req() req: Request, @Body() dto: ForgotPasswordDto) {
    return this.onboardingService.forgotPassword(dto, (req as any).lang);
  }

  @Post('reset-password')
  @ApiOperation({ summary: 'Reset password using token' })
  @ApiResponse({ status: 200, description: 'Password reset successful' })
  @ApiResponse({ status: 400, description: 'Invalid or expired token' })
  @UsePipes(new JoiValidationPipe(resetPasswordSchema))
  async resetPassword(@Req() req: Request, @Body() dto: ResetPasswordDto) {
    return this.onboardingService.resetPassword(dto, (req as any).lang);
  }

  @Get('verify')
  @ApiOperation({ summary: 'Verify email token' })
  @ApiResponse({ status: 200, description: 'Email verified successfully' })
  @ApiResponse({ status: 400, description: 'Invalid or expired token' })
  async verifyToken(@Req() req: Request, @Query('token') token: string) {
    return this.onboardingService.verifyToken(token, (req as any).lang);
  }

  @Put('profile')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Update user profile' })
  @ApiResponse({ status: 200, description: 'Profile updated successfully' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  @UsePipes(new JoiValidationPipe(updateProfileSchema))
  async updateProfile(@Req() req: Request, @Body() dto: UpdateProfileDto) {
    const userId = (req as any).user.sub;
    return this.onboardingService.updateProfile(userId, dto, (req as any).lang);
  }

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: 'Logout user' })
  @ApiResponse({ status: 200, description: 'Logout successful' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async logout(@Req() req: Request) {
    const userId = (req as any).user.sub;
    return this.onboardingService.logout(userId, (req as any).lang);
  }
}

