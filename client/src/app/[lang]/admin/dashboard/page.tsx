import { getDictionary } from '../../../../get-dictionary';
import { Locale } from '../../../../i18n-config';
import DashboardPage from '../../../../components/DashboardPage';

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);
    return <DashboardPage params={{ lang }} dict={dict} />;
}
