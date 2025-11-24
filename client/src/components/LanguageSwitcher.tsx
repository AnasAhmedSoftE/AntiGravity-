'use client';

import { usePathname, useRouter } from 'next/navigation';
import { i18n } from '../i18n-config';

export default function LanguageSwitcher() {
    const pathname = usePathname();
    const router = useRouter();

    const redirectedPathName = (locale: string) => {
        if (!pathname) return '/';
        const segments = pathname.split('/');
        segments[1] = locale;
        return segments.join('/');
    };

    const currentLocale = pathname?.split('/')[1] || 'en';

    return (
        <div className="inline-flex bg-white border border-gray-300 rounded-lg p-1 shadow-sm">
            {i18n.locales.map((locale) => (
                <button
                    key={locale}
                    onClick={() => router.push(redirectedPathName(locale))}
                    className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${currentLocale === locale
                            ? 'bg-blue-600 text-white'
                            : 'text-gray-700 hover:bg-gray-100'
                        }`}
                >
                    {locale === 'en' ? 'English' : 'العربية'}
                </button>
            ))}
        </div>
    );
}
