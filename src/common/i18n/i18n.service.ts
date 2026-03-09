import { Injectable, OnModuleInit } from '@nestjs/common';
import * as i18next from 'i18next';
import * as path from 'path';
import * as fs from 'fs';

const SUPPORTED_LANGUAGES = ['en', 'ar', 'fr'];
const DEFAULT_LANGUAGE = 'en';

@Injectable()
export class I18nService implements OnModuleInit {
  async onModuleInit() {
    const resources: Record<string, { translation: Record<string, string> }> = {};
    const localesDir = path.join(__dirname, 'locales');

    for (const lang of SUPPORTED_LANGUAGES) {
      const filePath = path.join(localesDir, `${lang}.json`);
      if (fs.existsSync(filePath)) {
        resources[lang] = {
          translation: JSON.parse(fs.readFileSync(filePath, 'utf-8')),
        };
      }
    }

    await i18next.init({
      lng: DEFAULT_LANGUAGE,
      fallbackLng: DEFAULT_LANGUAGE,
      supportedLngs: SUPPORTED_LANGUAGES,
      resources,
    });
  }

  t(key: string, lang?: string, options?: any): string {
    return i18next.t(key, { lng: lang || DEFAULT_LANGUAGE, ...options }) as string;
  }

  getSupportedLanguages(): string[] {
    return SUPPORTED_LANGUAGES;
  }

  getDefaultLanguage(): string {
    return DEFAULT_LANGUAGE;
  }
}

