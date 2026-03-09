import { Injectable, NestMiddleware } from '@nestjs/common';
import { Request, Response, NextFunction } from 'express';
import { I18nService } from '../i18n/i18n.service';

@Injectable()
export class LanguageMiddleware implements NestMiddleware {
  constructor(private readonly i18n: I18nService) {}

  use(req: Request, _res: Response, next: NextFunction) {
    const supported = this.i18n.getSupportedLanguages();
    const defaultLang = this.i18n.getDefaultLanguage();

    // Read language from Accept-Language header
    let lang =
      (req.headers['accept-language'] as string) ||
      defaultLang;

    // Accept-Language can be "en-US,en;q=0.9,ar;q=0.8" — extract primary
    if (lang.includes(',')) {
      lang = lang.split(',')[0];
    }
    // Strip region code (e.g. "en-US" -> "en")
    if (lang.includes('-')) {
      lang = lang.split('-')[0];
    }

    lang = lang.trim().toLowerCase();

    // Fallback to default if not supported
    if (!supported.includes(lang)) {
      lang = defaultLang;
    }

    (req as any).lang = lang;
    next();
  }
}

