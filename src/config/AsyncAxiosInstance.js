import axios from 'axios';
import { toast } from 'react-toastify';
import store from '../services/store';
import { baseUrl } from './baseUrl';
import { getErrorMessageByStatusCode } from 'src/utils/getErrorMessageByStatusCode';

let onPasswordExpiryCallback = null;

export const setOnPasswordExpiry = (cb) => {
  onPasswordExpiryCallback = cb;
};

export const AsyncInstance = axios.create({
  baseURL: baseUrl,
  // timeout: 10000,
  headers: {
    Accept: 'application/json',
    // "Content-Type": "multipart/form-data",
    'Content-Type': 'application/json',
  },
});

const responseSuccessHandler = (response) => {
  if (response?.data?.password_expiry === true && onPasswordExpiryCallback) {
    onPasswordExpiryCallback(); // Trigger dialog
  }
  return response;
};

const responseErrorHandler = (error) => {
  // console.log(error, 'err in response');

  if (!navigator.onLine) {
    toast.error("It seems there's an issue with your internet connection. Please check your network and try again.", {
      icon: '🌐',
    });
  }

  const errorObject = getErrorMessageByStatusCode(error);
  if (error?.response?.status === 404) {
    toast.warn(errorObject?.message);
  } else if (error?.response?.status === 401) {
    // toast.warn(errorObject?.message);
    sessionStorage.clear();
    localStorage.clear();
    window.location.reload();
    navigate('/auth/sign-in');
  } else {
    toast.error(errorObject?.message);
  }

  return Promise.reject(error);
};

AsyncInstance.interceptors.request.use(
  (config) => {
    // const bearerToken = localStorage.getItem('bearerToken');
    const bearerToken = store?.getState()?.AuthSlice?.userData?.accessToken;
    if (bearerToken) {
      config.headers.Authorization = `Bearer ${bearerToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

AsyncInstance.interceptors.response.use(
  (response) => responseSuccessHandler(response),
  (error) => responseErrorHandler(error)
);

export default AsyncInstance;

// 400 bad request
// 401 Unauthorized is the status code to return when the client provides no credentials or invalid credentials
// 403 Forbidden is the status code to return when a client has valid credentials but not enough privileges to perform an action on a resource.
// 422 Unprocessable Entity response status code indicates that the server understands the content type of the request entity, and the syntax of the request entity is correct, but it was unable to process the contained instructions
// 404 page not found or file not found error message
