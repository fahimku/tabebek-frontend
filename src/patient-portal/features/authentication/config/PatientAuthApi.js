import { createAsyncThunk } from '@reduxjs/toolkit';

import patientApiInstance from 'src/config/PatientAxiosInstance';
import patientAsyncInstance from 'src/config/PatientAsyncAxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const SendEmailCode = createAsyncThunk('patientAuth/SendEmailCode', async (params) => {
  const formData = new FormData();
  formData.append('email', params);

  let result = await patientApiInstance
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

  let result = await patientApiInstance
    .post(`verify-otp`, formData)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientPasswordApi = createAsyncThunk('patientAuth/PatientPasswordApi', async (body) => {
  // const formData = new FormData();
  // formData.append('email', params.email);
  // formData.append('password', params.password);

  let result = await AsyncInstance
    .post(`new-password`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetNewPasswordEmail = createAsyncThunk('patientAuth/GetNewPasswordEmail', async (encId) => {
  let result = await AsyncInstance
    .get(`new-password/${encId}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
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

  let result = await patientApiInstance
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

  let result = await patientApiInstance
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
  let result = await patientApiInstance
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
  let result = await patientApiInstance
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
  let result = await patientAsyncInstance
    .get(`role-has-permission`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const LogoutPatient = createAsyncThunk('patientAuth/LogoutPatient', async (body = {}) => {
  let result = await patientApiInstance
    .post(`logout`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

//  patient apis starts here --->

export const GetHospitalList = createAsyncThunk('patientAuth/GetHospitalList', async () => {
  let result = await patientAsyncInstance
    .get(`branch-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientNewFileRequest = createAsyncThunk('patientAuth/PatientNewFileRequest', async (body) => {
  let result = await patientApiInstance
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

  let result = await patientApiInstance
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
  let result = await patientApiInstance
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
  let result = await patientApiInstance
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
    let result = await patientApiInstance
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
  let result = await patientApiInstance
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
  let result = await patientAsyncInstance
    .get(`login`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientForgotPassword = createAsyncThunk('patientAuth/PatientForgotPassword', async (body) => {
  let result = await patientApiInstance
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
  let result = await patientApiInstance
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
  let result = await patientApiInstance
    .post(`reset-forgot-password`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
