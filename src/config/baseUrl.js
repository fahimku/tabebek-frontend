// const development = 'http://localhost/backend-before-start-service-order';
// const eradah = 'https://app.tabebek.com';
const localWorking = 'http://localhost/tabebek-workingdirectory';
// const myopanel = 'https://myopanel.tabebek.com';
// const localhost = 'http://localhost/EMR28May';
const portal = 'https://portal.tabebek.com';
// const portal = 'http://212.227.240.195/tabebek';
const eradah = 'https://app.tabebek.com';
const childsparkpanel = 'https://childsparkpanel.tabebek.com';
const myopanel = 'https://myopanel.tabebek.com';
const movepanel = 'https://movepanel.tabebek.com';
const aocpanel = 'https://aocpanel.tabebek.com';
const bhcfmspanel = 'https://bhcfmspanel.tabebek.com';
const bellapanel = 'https://bellapanel.tabebek.com';
const earthypanel = 'https://earthypanel.tabebek.com';
const sowtpanel = 'https://sowtpanel.tabebek.com';

const workingdirectory = localWorking;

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
  } else if (location === 'https://demo.tabebek.com') {
    development = portal;
  } else {
    development = workingdirectory;
  }
  return { development };
};
// export const baseUrl =
//   process.env.NODE_ENV === "development" ? development : production;

// export const baseUrl = `${getSideImage()?.development}/public/apiV1/`;
export const downloadFileBaseUrl = `${getSideImage()?.development}/public/invoice_xml/`;
// export const patientPortalBaseUrl = `${getSideImage()?.development}/public/webptPortal/`;

export const respondIOUrl = `https://api.respond.io/v2`;

export const baseUrl = 'https://portal.tabebek.com/public/apiV1/'; 
export const patientPortalBaseUrl = 'https://portal.tabebek.com/public/webptPortal/';
