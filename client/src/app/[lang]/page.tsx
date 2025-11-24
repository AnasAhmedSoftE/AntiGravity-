import { getDictionary } from '../../get-dictionary';
import { Locale } from '../../i18n-config';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import Link from 'next/link';

async function getApprovedRequests() {
    const res = await fetch('http://localhost:3001/api/requests/approved', { cache: 'no-store' });
    if (!res.ok) return [];
    return res.json();
}

export default async function Home({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);
    const requests = await getApprovedRequests();

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <header className="bg-white shadow-sm border-b border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
                    <div className="flex justify-between items-center">
                        <h1 className="text-2xl font-bold text-gray-900">{dict.common.title}</h1>
                        <div className="flex items-center gap-4">
                            <Link href={`/${lang}/submit`} className="btn-primary">
                                + {dict.common.submit}
                            </Link>
                            <LanguageSwitcher />
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-8">
                    <h2 className="text-lg font-semibold text-gray-900 mb-1">{dict.home.welcome}</h2>
                    <p className="text-gray-600">Browse approved wedding celebrations</p>
                </div>

                {requests.length === 0 ? (
                    <div className="card text-center py-12">
                        <svg className="w-16 h-16 mx-auto text-gray-400 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        <p className="text-gray-500 text-lg">{dict.home.noRequests}</p>
                    </div>
                ) : (
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        {requests.map((req: any) => (
                            <div key={req.id} className="card">
                                <h3 className="text-lg font-semibold text-gray-900 mb-3">{req.coupleNames}</h3>

                                <div className="space-y-2">
                                    <div className="flex items-center text-gray-700">
                                        <svg className="w-5 h-5 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                        </svg>
                                        <span>{new Date(req.weddingDate).toLocaleDateString(lang === 'ar' ? 'ar-SA' : 'en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                    </div>

                                    <div className="flex items-center text-gray-700">
                                        <svg className="w-5 h-5 mr-3 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                        </svg>
                                        <span>{req.location}</span>
                                    </div>
                                </div>

                                {req.details && (
                                    <p className="mt-4 pt-4 border-t border-gray-100 text-gray-600 text-sm">
                                        {req.details}
                                    </p>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </main>

            {/* Footer */}
            <footer className="mt-12 py-6 border-t border-gray-200">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <Link href={`/${lang}/admin/login`} className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                        {dict.common.adminLogin}
                    </Link>
                </div>
            </footer>
        </div>
    );
}
