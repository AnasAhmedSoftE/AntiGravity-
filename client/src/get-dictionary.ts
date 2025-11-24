import 'server-only';
import type { Locale } from './i18n-config';
import { i18n } from './i18n-config';

const dictionaries = {
    en: () => import('./dictionaries/en.json').then((module) => module.default),
    ar: () => import('./dictionaries/ar.json').then((module) => module.default),
};

export const getDictionary = async (locale: Locale) => {
    if (!dictionaries[locale]) {
        console.warn(`Dictionary not found for locale: ${locale}, falling back to default.`);
        return dictionaries[i18n.defaultLocale]();
    }
    return dictionaries[locale]();
};
