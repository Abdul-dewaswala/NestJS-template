import { Injectable, OnModuleInit } from '@nestjs/common';
import * as i18next from 'i18next';

@Injectable()
export class I18nService implements OnModuleInit {
  async onModuleInit() {
    await i18next.init({
      lng: 'en',
      fallbackLng: 'en',
      resources: {
        en: {
          translation: {
            welcome: 'Welcome to the application',
            register_success: 'User registered successfully',
            login_success: 'Login successful',
            logout_success: 'Logout successful',
            invalid_credentials: 'Invalid email or password',
            user_not_found: 'User not found',
            user_already_exists: 'User with this email already exists',
            password_reset_sent: 'Password reset email sent',
            password_reset_success: 'Password reset successful',
            token_valid: 'Token is valid',
            token_invalid: 'Invalid or expired token',
            profile_updated: 'Profile updated successfully',
            email_verified: 'Email verified successfully',
            validation_error: 'Validation error',
            internal_error: 'Internal server error',
          },
        },
      },
    });
  }

  t(key: string, options?: any): string {
    return i18next.t(key, options) as string;
  }
}

