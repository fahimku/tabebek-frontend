import { useTranslation } from 'react-i18next';
// material
import { enUS } from '@mui/x-date-pickers';
import { arSA } from 'date-fns/locale';
import useSettings from './useSettings';

// ----------------------------------------------------------------------

const LANGS = [
  {
    label: 'English',
    value: 'en',
    systemValue: enUS,
    icon: '/statics/icons/ic_flag_en.svg',
  },
  {
    label: 'Arabic',
    value: 'ar',
    systemValue: arSA,
    icon: '/statics/icons/ic_flag_sar.svg',
  },
];

export default function useLocales() {
  const { i18n, t: translate } = useTranslation();
  const { onChangeDirection } = useSettings();
  const langStorage = localStorage.getItem('i18nextLng');
  const currentLang = LANGS.find((_lang) => _lang.value === langStorage) || LANGS[0];

  const handleChangeLanguage = (newlang) => {
    localStorage.setItem('i18nextLng', newlang);
    i18n.changeLanguage(newlang);
    if (newlang === 'ar') {
      onChangeDirection({
        target: {
          value: 'rtl',
        },
      });
    } else {
      onChangeDirection({
        target: {
          value: 'ltr',
        },
      });
    }
  };

  return {
    onChangeLang: handleChangeLanguage,
    translate,
    currentLang,
    allLang: LANGS,
  };
}
