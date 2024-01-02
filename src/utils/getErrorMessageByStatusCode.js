export function getErrorMessageByStatusCode(error) {
  var statusCode = error?.response?.status;
  var statusMsg = error?.response?.data?.message;
  let errorObject = {};

  switch (statusCode) {
    case 400:
      errorObject = {
        message: statusMsg,
        // message: 'Unable to process your request. Please check your Information and try again.',
        // message: 'Invalid request. Please check your Information and try again.',
        // icon: '❌',
      };
      break;

    case 401:
      errorObject = {
        message: statusMsg,
        // message: 'Access denied. Please log in again to continue.',
        // icon: '🔒',
      };
      break;

    case 403:
      errorObject = {
        message: statusMsg,
        // message:
        //   'Access denied. You do not have permission to access this resource. Contact your administrator for assistance.',
        // icon: '🔐',
      };
      break;

    case 404:
      errorObject = {
        message: statusMsg,
        // icon: '🔍',
      };
      break;

    case 422:
      errorObject = {
        message: statusMsg,
        // message: 'Unable to process your request. Please check your Information and try again.',
        // icon: '❌',
      };
      break;

    case 500:
      errorObject = {
        message: statusMsg,
        // message: 'Oops! Something went wrong on our end. Please try again later.',
        // icon: '🛑',
      };
      break;

    case 503:
      errorObject = {
        message: statusMsg,
        // message: 'Our service is temporarily unavailable. Please try again later.',
        // icon: '🚧',
      };
      break;

    default:
      errorObject = {
        message: statusMsg,
        // message: 'Something went wrong. Please try again or contact support.',
        // icon: '❓',
      };
      break;
  }

  return errorObject;
}
