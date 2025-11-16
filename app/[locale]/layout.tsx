import {NextIntlClientProvider, hasLocale} from 'next-intl';
import {notFound} from 'next/navigation';
import {routing} from '@/i18n/routing';
import { setRequestLocale } from 'next-intl/server';
import { Provider } from '@/components/ui/provider'; 
import Navbar from '@/components/widgets/navbar';

type Props = {
  children: React.ReactNode;
  params: Promise<{locale: string}>;
};
 
export default async function LocaleLayout({children, params}: Props) {
  // Ensure that the incoming `locale` is valid
  const {locale} = await params;
  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html suppressHydrationWarning>
        <body suppressHydrationWarning>
            <NextIntlClientProvider>
                <Provider>
                    <Navbar locale={locale}/>
                    {children}
                </Provider>
            </NextIntlClientProvider>
        </body>
    </html>
  );
}