// const localWorking = 'http://212.227.240.195/tabebek';
const localWorking = 'http://localhost/tabebek-workingdirectory/public/apiV1/';
// const portal = 'https://eradah.tabebek.net/public/apiV1/';
// const portal = 'https://portal.tabebek.com/public/apiV1/';
const portalNewServer = 'https://demopanel.tabebek.info/apiV1/';
// const portal = 'https://demopanel.tabebek.info/public/apiV1/';
// const portal = 'http://212.227.240.195/tabebek/public/apiV1/';

const eradah = 'https://app.tabebek.com/public/apiV1/';
const childsparkpanel = 'https://childsparkpanel.tabebek.com/public/apiV1/';
const myopanel = 'https://myopanel.tabebek.com/public/apiV1/';
const movepanel = 'https://movepanel.tabebek.com/public/apiV1/';
const aocpanel = 'https://aocpanel.tabebek.com/public/apiV1/';
const bhcfmspanel = 'https://bhcfmspanel.tabebek.info/apiV1/';
const bellapanel = 'https://bellapanel.tabebek.com/public/apiV1/';
const earthypanel = 'https://earthypanel.tabebek.com/public/apiV1/';
const sowtpanel = 'https://sowtpanel.tabebek.com/public/apiV1/';
const ercpanel = 'https://ercpanel.tabebek.info/apiV1/';
const eliteskillspanel = 'https://eliteskillspanel.tabebek.info/apiV1/';

const workingdirectory = portalNewServer;

const getSideImage = () => {
  var development = '';
  const location = window.location.origin;
  var development = workingdirectory;
  if (location === 'https://bhcfms.tabebek.com') {
    development = bhcfmspanel;
  } else if (location === 'https://bellapt.tabebek.com') {
    development = bellapanel;
  } else if (location === 'https://move.tabebek.com') {
    development = movepanel;
  } else if (location === 'https://aoc.tabebek.com') {
    development = aocpanel;
  } else if (location === 'https://sowt.tabebek.com') {
    development = sowtpanel;
  } else if (location === 'https://earthy.tabebek.com') {
    development = earthypanel;
  } else if (location === 'https://childspark.tabebek.com') {
    development = childsparkpanel;
  } else if (location === 'https://myo.tabebek.com') {
    development = myopanel;
  } else if (location === 'https://eradah.tabebek.com') {
    development = eradah;
  } else if (location === 'https://erc.tabebek.com') {
    development = ercpanel;
  } else if (location === 'https://eliteskills.tabebek.com') {
    development = eliteskillspanel;
  } else if (location === 'https://demo.tabebek.info') {
    development = portalNewServer;
  } else {
    development = workingdirectory;
  }
  return { development };
};
// export const baseUrl =
//   process.env.NODE_ENV === "development" ? development : production;

export const downloadFileBaseUrl = `${getSideImage()?.development}/public/invoice_xml/`;
export const respondIOUrl = `https://api.respond.io/v2`;

export const baseUrl = `${getSideImage()?.development}/`;
export const patientPortalBaseUrl = `${getSideImage()?.development}/webptPortal/`;

// export const baseUrl = 'https://portal.tabebek.com/public/apiV1/';
// export const patientPortalBaseUrl = 'https://portal.tabebek.com/public/webptPortal/';
