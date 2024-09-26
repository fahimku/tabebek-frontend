import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const SendEmailCode = createAsyncThunk('patientAuth/SendEmailCode', async (params) => {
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

export const VerifyEmail = createAsyncThunk('patientAuth/VerifyEmail', async (params) => {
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

export const UserRegister = createAsyncThunk('patientAuth/UserRegister', async (params, { dispatch }) => {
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

export const UserSignIn = createAsyncThunk('patientAuth/UserSignIn', async (params) => {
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

export const ForgotPasswordApi = createAsyncThunk('patientAuth/ForgotPasswordApi', async (params) => {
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

export const ResetPasswordApi = createAsyncThunk('patientAuth/ResetPasswordApi', async (params) => {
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

export const RoleHasPermission = createAsyncThunk('patientAuth/RoleHasPermission', async () => {
  let result = await AsyncInstance.get(`role-has-permission`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const LogoutUser = createAsyncThunk(
  'patientAuth/LogoutUser',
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

//  patient apis starts here --->

export const GetHospitalList = createAsyncThunk('patientAuth/GetHospitalList', async () => {
  let result = await AsyncInstance.get(`branch-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientNewFileRequest = createAsyncThunk('patientAuth/PatientNewFileRequest', async (body) => {
  let result = await apiInstance
    .post(`new-file-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const PatientLoginApi = createAsyncThunk('patientAuth/PatientLoginApi', async (body) => {
  const formData = new FormData();
  formData.append('user_id', body.user_id);
  formData.append('password', body.password);
  formData.append('login_type', body.login_type);
  formData.append('device_key', body.device_key);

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
export const patientVerifyLoginOtp = createAsyncThunk('patientAuth/patientVerifyLoginOtp', async (body) => {
  let result = await apiInstance
    .post(`verify-login-otp`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const VerifyFileRequest = createAsyncThunk('patientAuth/VerifyFileRequest', async (body) => {
  let result = await apiInstance
    .post(`verify-file-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const patientVerifyForgotPasswordOtp = createAsyncThunk(
  'patientAuth/patientVerifyForgotPasswordOtp',
  async (body) => {
    let result = await apiInstance
      .post(`verify-forgot-password-otp`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const patientResendLoginOtp = createAsyncThunk('patientAuth/patientResendLoginOtp', async () => {
  let result = await apiInstance
    .get(`resend-login-otp`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const patientLogin = createAsyncThunk('patientAuth/patientLogin', async () => {
  let result = await AsyncInstance.get(`login`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientForgotPassword = createAsyncThunk('patientAuth/PatientForgotPassword', async (body) => {
  let result = await apiInstance
    .post(`forgot-password`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const VerifyForgotPasswordOtp = createAsyncThunk('patientAuth/VerifyForgotPasswordOtp', async (body) => {
  let result = await apiInstance
    .post(`verify-forgot-password-otp`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ResetForgotPassword = createAsyncThunk('patientAuth/ResetForgotPassword', async (body) => {
  let result = await apiInstance
    .post(`reset-forgot-password`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
