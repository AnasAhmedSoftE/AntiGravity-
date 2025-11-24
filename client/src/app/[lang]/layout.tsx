import type { Metadata } from 'next';
import '../globals.css';
import { i18n } from '../../i18n-config';

export const metadata: Metadata = {
    title: 'Wedding Data Manager',
    description: 'Submit and view wedding requests',
};

export async function generateStaticParams() {
    return i18n.locales.map((locale) => ({ lang: locale }));
}

export default async function RootLayout({
    children,
    params,
}: {
    children: React.ReactNode;
    params: Promise<{ lang: string }>;
}) {
    const { lang } = await params;
    return (
        <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'}>
            <body className="bg-gray-50 text-gray-900 min-h-screen flex flex-col">
                {children}
            </body>
        </html>
    );
}
