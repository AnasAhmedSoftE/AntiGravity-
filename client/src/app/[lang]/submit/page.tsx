import { getDictionary } from '../../../get-dictionary';
import { Locale } from '../../../i18n-config';
import SubmitPage from '../../../components/SubmitPage';

export default async function Page({ params }: { params: Promise<{ lang: Locale }> }) {
    const { lang } = await params;
    const dict = await getDictionary(lang);
    return <SubmitPage params={{ lang }} dict={dict} />;
}
