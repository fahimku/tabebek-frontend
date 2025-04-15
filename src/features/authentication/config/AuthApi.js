import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const SendEmailCode = createAsyncThunk('auth/SendEmailCode', async (params) => {
  const formData = new FormData();
  formData.append('email', params);

  let result = await apiInstance
    .post(`verify-email`, formData)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const VerifyEmail = createAsyncThunk('auth/VerifyEmail', async (params) => {
  const formData = new FormData();
  formData.append('email', params.email);
  formData.append('otp', params.otp);

  let result = await apiInstance
    .post(`verify-otp`, formData)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const UserRegister = createAsyncThunk('auth/UserRegister', async (params, { dispatch }) => {
  const { name, company_name, country_id, phone, email, password } = params;
  const formData = new FormData();
  formData.append('name', name);
  formData.append('company_name', company_name);
  formData.append('country_id', country_id.value);
  formData.append('phone', phone);
  formData.append('email', email);
  formData.append('password', password);

  let result = await apiInstance
    .post(`register`, formData)
    .then((response) => {
      dispatch(SendEmailCode(email));
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UserSignIn = createAsyncThunk('auth/UserSignIn', async (params) => {
  const { email, password, login_type, device_key } = params;
  const formData = new FormData();
  formData.append('email', email);
  formData.append('password', password);
  formData.append('login_type', login_type);
  formData.append('device_key', device_key);

  let result = await apiInstance
    .post(`login`, formData)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UserSessionSign = createAsyncThunk('auth/UserSessionSign', async (params) => {
  const { email, password, login_type, device_key } = params;
  const formData = new FormData();
  formData.append('email', email);
  formData.append('password', password);
  formData.append('login_type', login_type);
  formData.append('device_key', device_key);

  let result = await apiInstance
    .post(`login-ok`, formData)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ForgotPasswordApi = createAsyncThunk('auth/ForgotPasswordApi', async (params) => {
  let result = await apiInstance
    .post(`forgot-password`, params)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ResetPasswordApi = createAsyncThunk('auth/ResetPasswordApi', async (params) => {
  let result = await apiInstance
    .post(`reset-password`, params)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RoleHasPermission = createAsyncThunk('auth/RoleHasPermission', async () => {
  let result = await AsyncInstance.get(`role-has-permission`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const Verify2FA = createAsyncThunk('auth/Verify2FA', async (body) => {
  let result = await apiInstance
    .post(`verify-two-factor`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ResendOTP2FA = createAsyncThunk('auth/ResendOTP2FA', async () => {
  let result = await apiInstance
    .get(`resend-two-factor`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const LogoutUser = createAsyncThunk(
  'auth/LogoutUser',
  async () => {
    let result = await apiInstance
      .get(`logout`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }

  // async (params, { dispatch, getState }) => {
  // try {
  //     let result = await axios({
  //         baseURL: baseURL,
  //         timeout: 10000,
  //         method: 'post',
  //         url: '/api/logout',
  //         headers: {
  //             'Accept': 'Application/json',
  //             'Access-Control-Max-Age': 0,
  //             'Authorization': `Bearer ${getState().userData?.userData?.token}`
  //         }
  //     }).then(function (response) {
  //         return response
  //     }).catch(function (error) {
  //         return error.response
  //     })
  //     const { data, status } = result
  //     return { data, status }
  // } catch (error) {
  //     console.error("ERROR")
  //     console.error(error)
  // }
  // }
);
