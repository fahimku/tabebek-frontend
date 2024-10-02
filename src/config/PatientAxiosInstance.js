import axios from 'axios';
import { toast } from 'react-toastify';
import store from '../services/store';
import { patientPortalBaseUrl } from './baseUrl';
import { getErrorMessageByStatusCode } from 'src/utils/getErrorMessageByStatusCode';

export const patientApiInstance = axios.create({
  baseURL: patientPortalBaseUrl,
  // timeout: 10000,
  headers: {
    Accept: 'application/json',
    // "Content-Type": "multipart/form-data",
  },
});

const responseSuccessHandler = (response) => {
  document.getElementById('overlay').style.display = 'none';
  return response;
};

const responseErrorHandler = (error) => {
  document.getElementById('overlay').style.display = 'none';

  if (!navigator.onLine) {
    toast.error("It seems there's an issue with your internet connection. Please check your network and try again.");
  }
  console.log(error);
  const errorObject = getErrorMessageByStatusCode(error);
  if (error?.response?.status === 404) {
    toast.warn(errorObject?.message);
  } else if (error?.response?.status === 401) {
    toast.warn(errorObject?.message);
    sessionStorage.clear();
    localStorage.clear();
    window.location.reload();
    navigate('/patient-auth/sign-in');
  } else {
    toast.error(errorObject?.message);
  }

  return Promise.reject(error);
};

patientApiInstance.interceptors.request.use(
  (config) => {
    document.getElementById('overlay').style.display = 'flex';

    const bearerToken = store?.getState()?.PatientAuthSlice?.patientData?.accessToken;
    if (bearerToken) {
      config.headers.Authorization = `Bearer ${bearerToken}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

patientApiInstance.interceptors.response.use(
  (response) => responseSuccessHandler(response),
  (error) => responseErrorHandler(error)
);

export default patientApiInstance;

// 400 bad request
// 401 Unauthorized is the status code to return when the client provides no credentials or invalid credentials
// 403 Forbidden is the status code to return when a client has valid credentials but not enough privileges to perform an action on a resource.
// 422 Unprocessable Entity response status code indicates that the server understands the content type of the request entity, and the syntax of the request entity is correct, but it was unable to process the contained instructions
// 404 page not found or file not found error message
