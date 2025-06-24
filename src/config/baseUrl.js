// src/config/envConfig.js

const dynamicEnvs = {
  'eradah.tabebek.com': {
    api: 'https://app.tabebek.com/public',
    portal: 'https://app.tabebek.com/public/webptPortal/',
  },
  'childspark.tabebek.com': {
    api: 'https://childsparkpanel.tabebek.com/public',
    portal: 'https://childsparkpanel.tabebek.com/public/webptPortal/',
  },
  'myo.tabebek.com': {
    api: 'https://myopanel.tabebek.com/public',
    portal: 'https://myopanel.tabebek.com/public/webptPortal/',
  },
  'aoc.tabebek.com': {
    api: 'https://aocpanel.tabebek.info/public',
    portal: 'https://aocpanel.tabebek.com/public/webptPortal/',
  },
  'bhcfms.tabebek.com': {
    api: 'https://bhcfmspanel.tabebek.info',
    portal: 'https://bhcfmspanel.tabebek.info/webptPortal/',
  },
  'bellapt.tabebek.com': {
    api: 'https://bellapanel.tabebek.com/public',
    portal: 'https://bellapanel.tabebek.com/public/webptPortal/',
  },
  'sowt.tabebek.com': {
    api: 'https://sowtpanel.tabebek.com/public',
    portal: 'https://sowtpanel.tabebek.com/public/webptPortal/',
  },
  'earthy.tabebek.com': {
    api: 'https://earthypanel.tabebek.com/public',
    portal: 'https://earthypanel.tabebek.com/public/webptPortal/',
  },
  'erc.tabebek.com': {
    api: 'https://ercpanel.tabebek.info',
    portal: 'https://ercpanel.tabebek.info/webptPortal/',
  },
  'eliteskills.tabebek.com': {
    api: 'https://eliteskillspanel.tabebek.info',
    portal: 'https://eliteskillspanel.tabebek.info/webptPortal/',
  },
  'bedayah.tabebek.com': {
    api: 'https://bedayapanel.tabebek.info',
    portal: 'https://bedayapanel.tabebek.info/webptPortal/',
  },
  'demo.tabebek.info': {
    api: 'https://demopanel.tabebek.info/public',
    portal: 'https://demopanel.tabebek.info/webptPortal/',
  },
};
// https://aocpanel.tabebek.info/public/apiV1/

const currentHost = 'demo.tabebek.info';
// const currentHost = window.location.hostname;

const defaultEnv = {
  api: process.env.REACT_APP_API_URL || 'https://demopanel.tabebek.info',
  portal: process.env.REACT_APP_PATIENT_PORTAL_URL || 'https://demopanel.tabebek.info/webptPortal/',
};

// const resolvedEnv = dynamicEnvs[currentHost] || defaultEnv;
const resolvedEnv = defaultEnv;

export const baseUrl = `${resolvedEnv.api}/apiV1/`;
export const patientPortalBaseUrl = resolvedEnv.portal;
export const downloadFileBaseUrl = `${resolvedEnv.api}/invoice_xml/`;
export const respondIOUrl = 'https://api.respond.io/v2';
