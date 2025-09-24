import * as z from 'zod';

export const enum SupportedLanguages {
  EN_EN = 'en-EN',
  FR_FR = 'fr-FR',
  HI_IN = 'hi-IN',
}


export const languageSchema = z.enum([
  SupportedLanguages.EN_EN,
  SupportedLanguages.FR_FR,
  SupportedLanguages.HI_IN,
]);

export type Language = z.infer<typeof languageSchema>;
