import axios from 'axios';
import { toast } from 'react-toastify';
import { getErrorMessageByStatusCode } from 'src/utils/getErrorMessageByStatusCode';
import { respondIOUrl } from './baseUrl';

export const RespondioInstance = axios.create({
  baseURL: respondIOUrl,
  // timeout: 10000,
  headers: {
    Accept: 'application/json',
    // "Content-Type": "multipart/form-data",
  },
});

const responseSuccessHandler = (response) => {
  return response;
};

const responseErrorHandler = (error) => {
  if (!navigator.onLine) {
    toast.error("It seems there's an issue with your internet connection. Please check your network and try again.");
  }
  const errorObject = getErrorMessageByStatusCode(error);
  //   toast.error(errorObject?.message);

  return Promise.reject(error);
};

RespondioInstance.interceptors.request.use(
  (config) => {
    // const bearerToken = localStorage.getItem('bearerToken');
    const bearerToken = `eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6OTE2MCwic3BhY2VJZCI6MTg0Mjg1LCJvcmdJZCI6MTg0MDYxLCJ0eXBlIjoiYXBpIiwiaWF0IjoxNzI2NTczMTg5fQ.hPkFAMZdhLbkdakzTdSmifsaMaFANEnX6-ZnJcnKkiU`;
    if (bearerToken) {
      config.headers.Authorization = `Bearer ${bearerToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

RespondioInstance.interceptors.response.use(
  (response) => responseSuccessHandler(response),
  (error) => responseErrorHandler(error)
);

export default RespondioInstance;

// 400 bad request
// 401 Unauthorized is the status code to return when the client provides no credentials or invalid credentials
// 403 Forbidden is the status code to return when a client has valid credentials but not enough privileges to perform an action on a resource.
// 422 Unprocessable Entity response status code indicates that the server understands the content type of the request entity, and the syntax of the request entity is correct, but it was unable to process the contained instructions
// 404 page not found or file not found error message
