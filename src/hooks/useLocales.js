import { useTranslation } from 'react-i18next';
// material
import { enUS, deDE, frFR } from '@mui/x-date-pickers';
import { arSA } from 'date-fns/locale';
// import { enUS, deDE, frFR } from '@mui/material/locale';

// ----------------------------------------------------------------------

const LANGS = [
  {
    label: 'English',
    value: 'en',
    systemValue: enUS,
    icon: '/statics/icons/ic_flag_en.svg'
  },
  {
    label: 'Arabic',
    value: 'ar',
    systemValue: frFR,
    icon: '/statics/icons/ic_flag_sar.svg',
  },
];

export default function useLocales() {
  const { i18n, t: translate } = useTranslation();
  const langStorage = localStorage.getItem('i18nextLng');
  const currentLang = LANGS.find((_lang) => _lang.value === langStorage) || LANGS[0];

  const handleChangeLanguage = (newlang) => {
    i18n.changeLanguage(newlang);
  };

  return {
    onChangeLang: handleChangeLanguage,
    translate,
    currentLang,
    allLang: LANGS
  };
}
