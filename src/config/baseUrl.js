// src/config/envConfig.js

const dynamicEnvs = {
  'eradah.tabebek.com': {
    api: 'https://app.tabebek.com/public/apiV1/',
    portal: 'https://app.tabebek.com/public/webptPortal/',
  },
  'childspark.tabebek.com': {
    api: 'https://childsparkpanel.tabebek.com/public/apiV1/',
    portal: 'https://childsparkpanel.tabebek.com/public/webptPortal/',
  },
  'myo.tabebek.com': {
    api: 'https://myopanel.tabebek.com/public/apiV1/',
    portal: 'https://myopanel.tabebek.com/public/webptPortal/',
  },
  'aoc.tabebek.com': {
    api: 'https://aocpanel.tabebek.com/public/apiV1/',
    portal: 'https://aocpanel.tabebek.com/public/webptPortal/',
  },
  'bhcfms.tabebek.com': {
    api: 'https://bhcfmspanel.tabebek.info/apiV1/',
    portal: 'https://bhcfmspanel.tabebek.info/webptPortal/',
  },
  'bellapt.tabebek.com': {
    api: 'https://bellapanel.tabebek.com/public/apiV1/',
    portal: 'https://bellapanel.tabebek.com/public/webptPortal/',
  },
  'sowt.tabebek.com': {  
    api: 'https://sowtpanel.tabebek.com/public/apiV1/',
    portal: 'https://sowtpanel.tabebek.com/public/webptPortal/',
  },
  'earthy.tabebek.com': {
    api: 'https://earthypanel.tabebek.com/public/apiV1/',
    portal: 'https://earthypanel.tabebek.com/public/webptPortal/',
  },
  'erc.tabebek.com': {
    api: 'https://ercpanel.tabebek.info/apiV1/',
    portal: 'https://ercpanel.tabebek.info/webptPortal/',
  },
  'eliteskills.tabebek.com': {
    api: 'https://eliteskillspanel.tabebek.info/apiV1/',
    portal: 'https://eliteskillspanel.tabebek.info/webptPortal/',
  },
  'bedaya.tabebek.com': {
    api: 'https://bedayapanel.tabebek.info/apiV1/',
    portal: 'https://bedayapanel.tabebek.info/webptPortal/',
  },
  'demo.tabebek.info': {
    api: 'https://demopanel.tabebek.info/apiV1/',
    portal: 'https://demopanel.tabebek.info/webptPortal/',
  },
};

// const currentHost = 'childspark.tabebek.com';
const currentHost = window.location.hostname;
const defaultEnv = {
  api: process.env.REACT_APP_API_URL || 'http://localhost/tabebek-workingdirectory/public/apiV1/',
  portal: process.env.REACT_APP_PATIENT_PORTAL_URL || 'http://localhost/tabebek-workingdirectory/public/webptPortal/',
};

const resolvedEnv = dynamicEnvs[currentHost] || defaultEnv;

export const baseUrl = resolvedEnv.api;
export const patientPortalBaseUrl = resolvedEnv.portal;
export const downloadFileBaseUrl = `${baseUrl}public/invoice_xml/`;
export const respondIOUrl = 'https://api.respond.io/v2';
