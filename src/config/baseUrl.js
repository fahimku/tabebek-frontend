// const development = 'https://app.tabebek.com/public/apiV1/';

// const workingdirectory = 'https://bhcfmspanel.tabebek.com/public/apiV1/';

// const workingdirectory = 'http://localhost/tabebek-workingdirectory/public/apiV1/';
// const workingdirectory = 'https://portal.tabebek.com/public/apiV1/';

// const workingdirectory = 'http://localhost/tabebek-workingdirectory/public/apiV1/';
const workingdirectory = 'https://portal.tabebek.com/public/apiV1/';

// const workingdirectory = 'https://movepanel.tabebek.com/public/apiV1/';
// const development = 'http://localhost/backend-before-start-service-order/public/apiV1/';
// const myopanel = 'https://myopanel.tabebek.com/public/apiV1/';
// const localhost = 'http://localhost/EMR28May/public/apiV1/';
// const portal = 'https://portal.tabebek.com/public/apiV1/';
// const childsparkpanel = 'https://childsparkpanel.tabebek.com/public/apiV1/';
const movepanel = 'https://movepanel.tabebek.com/public/apiV1/';
const aocpanel = 'https://aocpanel.tabebek.com/public/apiV1/';
const bhcfmspanel = 'https://bhcfmspanel.tabebek.com/public/apiV1/';
const bellapanel = 'https://bellapanel.tabebek.com/public/apiV1/';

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
  } else {
    development = workingdirectory;
  }
  return { development };
};
// export const baseUrl =
//   process.env.NODE_ENV === "development" ? development : production;
export const baseUrl = getSideImage()?.development;
