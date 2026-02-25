import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import { loadYamlFileSync } from './loader';

import enCommonContent from '../locales/en/common.yaml?raw';
import enSlidesContent from '../locales/en/slides.yaml?raw';
import viCommonContent from '../locales/vi/common.yaml?raw';
import viSlidesContent from '../locales/vi/slides.yaml?raw';

const enCommon = loadYamlFileSync(enCommonContent) as Record<string, string>;
const enSlides = loadYamlFileSync(enSlidesContent) as Record<string, string>;
const viCommon = loadYamlFileSync(viCommonContent) as Record<string, string>;
const viSlides = loadYamlFileSync(viSlidesContent) as Record<string, string>;

const resources = {
  en: {
    common: enCommon,
    slides: enSlides,
  },
  vi: {
    common: viCommon,
    slides: viSlides,
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en',
  fallbackLng: 'en',
  defaultNS: 'common',
  ns: ['common', 'slides'],
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
