import * as Joi from 'joi';

export const registerSchema = Joi.object({
  username: Joi.string().min(3).max(100).required().messages({
    'string.min': 'Username must be at least 3 characters',
    'string.max': 'Username must not exceed 100 characters',
    'any.required': 'Username is required',
  }),
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().min(8).max(128).required().messages({
    'string.min': 'Password must be at least 8 characters',
    'string.max': 'Password must not exceed 128 characters',
    'any.required': 'Password is required',
  }),
  firstname: Joi.string().max(100).optional().allow(''),
  lastname: Joi.string().max(100).optional().allow(''),
});

export const loginSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
  password: Joi.string().required().messages({
    'any.required': 'Password is required',
  }),
});

export const forgotPasswordSchema = Joi.object({
  email: Joi.string().email().required().messages({
    'string.email': 'Please provide a valid email address',
    'any.required': 'Email is required',
  }),
});

export const resetPasswordSchema = Joi.object({
  token: Joi.string().required().messages({
    'any.required': 'Reset token is required',
  }),
  password: Joi.string().min(8).max(128).required().messages({
    'string.min': 'Password must be at least 8 characters',
    'any.required': 'New password is required',
  }),
  confirmPassword: Joi.string()
    .valid(Joi.ref('password'))
    .required()
    .messages({
      'any.only': 'Passwords do not match',
      'any.required': 'Confirm password is required',
    }),
});

export const verifyTokenSchema = Joi.object({
  token: Joi.string().required().messages({
    'any.required': 'Verification token is required',
  }),
});

export const updateProfileSchema = Joi.object({
  firstname: Joi.string().max(100).optional().allow(''),
  lastname: Joi.string().max(100).optional().allow(''),
  gender: Joi.string().valid('male', 'female', 'other').optional(),
  dob: Joi.string()
    .pattern(/^[0-9]{4}-[0-9]{2}-[0-9]{2}$/)
    .optional()
    .messages({
      'string.pattern.base': 'Date of birth must be in YYYY-MM-DD format',
    }),
  phone: Joi.string().max(255).optional().allow(''),
  address: Joi.string().optional().allow(''),
  city: Joi.string().max(255).optional().allow(''),
  state: Joi.string().max(100).optional().allow(''),
  country: Joi.string().max(100).optional().allow(''),
  zipCode: Joi.string().max(20).optional().allow(''),
});

