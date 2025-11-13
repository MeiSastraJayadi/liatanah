import {use} from 'react';
import {setRequestLocale} from 'next-intl/server';
import {useTranslations} from 'next-intl';

interface Params {
    params : {
        locale : string
    }
}


export default function IndexPage({params} : {params: Promise<{locale: string}>}) {
  
  const {locale} = use(params);
  // Enable static rendering
  setRequestLocale(locale);
 
  // Once the request locale is set, you
  // can call hooks from `next-intl`
  const t = useTranslations('HomePage');

  return <h1>{t('title')}</h1>;
}