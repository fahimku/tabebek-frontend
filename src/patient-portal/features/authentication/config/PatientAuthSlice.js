import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const initialState = {
  patientIsEmail: true,
  isOtpMatched: false,
  patientData: null,
  patientRoleHasPermissionList: [],
  patientFireBaseData: null,
  patientHospitalList: [],
};
const PatientAuthSlice = createSlice({
  name: 'patientAuth',
  initialState,
  reducers: {
    patientSignOut: (state, action) => {
      state.patientData = null;
      state.patientRoleHasPermissionList = [];
      // sessionStorage.setItem("bearerToken", "");
      // action.payload.navigate("/patientAuth/sign-in");
      // window.location.reload();
      // persistStore.flush();
    },
    handlePatientFireBaseData: (state, { payload }) => {
      state.patientFireBaseData = payload?.notification;
    },
    handleOtpMatched: (state) => {
      state.isOtpMatched = true;
    },
  },
  extraReducers: {
    ['patientAuth/SendEmailCode/fulfilled']: (_, { payload: { data, status } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/VerifyEmail/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        state.patientIsEmail = true;
        toast.success(data.message);
      }
    },
    ['patientAuth/UserRegister/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        state.patientIsEmail = false;
        toast.success(data?.data?.message);
      }
    },
    ['patientAuth/UserSignIn/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        state.patientIsEmail = false;
        state.patientData = data?.data;
        // sessionStorage.setItem('bearerToken', data?.data?.accessToken);
        localStorage.setItem('bearerToken', data?.data?.accessToken);
        toast.success(data?.message);
      }
    },
    ['patientAuth/ForgotPasswordApi/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/ResetPasswordApi/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['patientAuth/RoleHasPermission/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.patientRoleHasPermissionList = data?.data;
      }
    },
    ['patientAuth/LogoutPatient/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
        return initialState;
      }
    },
    //  patient api redux start from here
    ['patientAuth/PatientNewFileRequest/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/PatientLoginApi/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.patientData = data.data;
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/patientVerifyForgotPasswordOtp/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/patientVerifyLoginOtp/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/patientResendLoginOtp/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/VerifyFileRequest/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/PatientForgotPassword/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/PatientPasswordApi/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/VerifyForgotPasswordOtp/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/ResetForgotPassword/fulfilled']: (_, { payload: { data } }) => {
      if (data.success) {
        toast.success(data?.message);
      } else {
        toast.error(data?.message);
      }
    },
    ['patientAuth/GetHospitalList/fulfilled']: (state, { payload: { data } }) => {
      if (data?.success) {
        console.log(data?.data);
        state.patientHospitalList = data?.data;
      } else {
        toast.error(data?.message);
      }
    },
  },
});

export const { patientSignOut, handlePatientFireBaseData, handleOtpMatched } = PatientAuthSlice.actions;

export default PatientAuthSlice.reducer;
