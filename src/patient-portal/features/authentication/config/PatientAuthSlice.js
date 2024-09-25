import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PatientAuthSlice = createSlice({
  name: 'patientAuth',
  initialState: {
    patientIsEmail: true,
    patientData: [],
    patientRoleHasPermissionList: [],
    patientFireBaseData: null,
    patientHospitalList: [],
  },
  reducers: {
    patientSignOut: (state, action) => {
      state.patientData = [];
      state.patientRoleHasPermissionList = [];
      // sessionStorage.setItem("bearerToken", "");
      // action.payload.navigate("/patientAuth/sign-in");
      // window.location.reload();
      // persistStore.flush();
    },
    handlePatientFireBaseData: (state, { payload }) => {
      console.log(payload?.notification);
      state.patientFireBaseData = payload?.notification;
    },
  },
  extraReducers: {
    ['patientAuth/SendEmailCode/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/VerifyEmail/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientIsEmail = true;
        toast.success(data.message);
      }
    },
    ['patientAuth/UserRegister/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientIsEmail = false;
        toast.success(data?.data?.message);
      }
    },
    ['patientAuth/UserSignIn/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientIsEmail = false;
        state.patientData = data?.data;
        // sessionStorage.setItem('bearerToken', data?.data?.accessToken);
        localStorage.setItem('bearerToken', data?.data?.accessToken);
        toast.success(data?.message);
      }
    },
    ['patientAuth/ForgotPasswordApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/ResetPasswordApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/RoleHasPermission/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientRoleHasPermissionList = data?.data;
      }
    },
    ['patientAuth/LogoutUser/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    //  patient api redux start from here
    ['patientAuth/PatientNewFileRequest/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/PatientLoginApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/patientVerifyForgotPasswordOtp/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/patientVerifyLoginOtp/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/patientResendLoginOtp/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/VerifyFileRequest/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/PatientForgotPassword/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/VerifyForgotPasswordOtp/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/ResetForgotPassword/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/GetHospitalList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log('GetHospitalList', data?.data, status);
        state.patientHospitalList = data?.data;
      }
    },
  },
});

export const { patientSignOut, handlePatientFireBaseData } = PatientAuthSlice.actions;

export default PatientAuthSlice.reducer;
