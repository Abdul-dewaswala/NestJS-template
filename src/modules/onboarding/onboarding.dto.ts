import { ApiProperty } from '@nestjs/swagger';

export class RegisterDto {
  @ApiProperty({ example: 'johndoe', description: 'Unique username' })
  username: string;

  @ApiProperty({ example: 'john@example.com', description: 'User email address' })
  email: string;

  @ApiProperty({ example: 'StrongP@ss1', description: 'User password' })
  password: string;

  @ApiProperty({ example: 'John', description: 'First name', required: false })
  firstname?: string;

  @ApiProperty({ example: 'Doe', description: 'Last name', required: false })
  lastname?: string;
}

export class LoginDto {
  @ApiProperty({ example: 'john@example.com', description: 'User email address' })
  email: string;

  @ApiProperty({ example: 'StrongP@ss1', description: 'User password' })
  password: string;
}

export class ForgotPasswordDto {
  @ApiProperty({ example: 'john@example.com', description: 'User email address' })
  email: string;
}

export class ResetPasswordDto {
  @ApiProperty({ example: 'reset-token-string', description: 'Password reset token' })
  token: string;

  @ApiProperty({ example: 'NewStrongP@ss1', description: 'New password' })
  password: string;

  @ApiProperty({ example: 'NewStrongP@ss1', description: 'Confirm new password' })
  confirmPassword: string;
}

export class VerifyTokenDto {
  @ApiProperty({ example: 'verify-token-string', description: 'Email verification token' })
  token: string;
}

export class UpdateProfileDto {
  @ApiProperty({ example: 'John', description: 'First name', required: false })
  firstname?: string;

  @ApiProperty({ example: 'Doe', description: 'Last name', required: false })
  lastname?: string;

  @ApiProperty({ example: 'male', description: 'Gender', required: false, enum: ['male', 'female', 'other'] })
  gender?: string;

  @ApiProperty({ example: '1990-01-15', description: 'Date of birth', required: false })
  dob?: string;

  @ApiProperty({ example: '+1234567890', description: 'Phone number', required: false })
  phone?: string;

  @ApiProperty({ example: '123 Main St', description: 'Address', required: false })
  address?: string;

  @ApiProperty({ example: 'New York', description: 'City', required: false })
  city?: string;

  @ApiProperty({ example: 'NY', description: 'State', required: false })
  state?: string;

  @ApiProperty({ example: 'US', description: 'Country', required: false })
  country?: string;

  @ApiProperty({ example: '10001', description: 'Zip code', required: false })
  zipCode?: string;
}

