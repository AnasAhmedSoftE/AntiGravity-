import { getDictionary } from '../../../../get-dictionary';
import { Locale } from '../../../../i18n-config';
import LoginPage from '../../../../components/LoginPage';

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);
    return <LoginPage params={{ lang }} dict={dict} />;
}
