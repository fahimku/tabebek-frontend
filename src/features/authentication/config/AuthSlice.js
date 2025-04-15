import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const AuthSlice = createSlice({
  name: 'auth',
  initialState: {
    isEmail: true,
    userData: [],
    roleHasPermissionList: [],
    fireBaseData: null,
    deviceKey: null,
    isPasswordPromptOpen: false,
  },
  reducers: {
    SignOut: (state, action) => {
      state.userData = null;
      state.roleHasPermissionList = [];
      // sessionStorage.setItem("bearerToken", "");
      // action.payload.navigate("/auth/sign-in");
      // window.location.reload();
      // persistStore.flush();
    },
    handleFireBaseData: (state, { payload }) => {
      state.fireBaseData = payload?.notification;
    },
    handleFireBaseDeviceKey: (state, { payload }) => {
      state.deviceKey = payload;
    },
    handleOpenPasswordPrompt: (state, { payload }) => {
      state.isPasswordPromptOpen = payload;
    },
    handleProfileData: (state, { payload }) => {
      state.userData = payload;
    },
    handleProfileRoles: (state, { payload }) => {
      state.roleHasPermissionList = payload;
    },
  },
  extraReducers: {
    ['auth/SendEmailCode/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['auth/VerifyEmail/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.isEmail = true;
        toast.success(data.message);
      }
    },
    ['auth/UserRegister/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.isEmail = false;
        toast.success(data?.data?.message);
      }
    },
    ['auth/UserSignIn/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.isEmail = false;
        state.userData = data?.data;
        // sessionStorage.setItem('bearerToken', data?.data?.accessToken);
        localStorage.setItem('bearerToken', data?.data?.accessToken);
        data?.message && toast.success(data?.message);
      }
    },
    ['auth/UserSessionSign/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.isEmail = false;
        state.userData = data?.data;
        // sessionStorage.setItem('bearerToken', data?.data?.accessToken);
        localStorage.setItem('bearerToken', data?.data?.accessToken);
        toast.success(data?.message);
      }
    },
    ['auth/ForgotPasswordApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['auth/ResetPasswordApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['auth/RoleHasPermission/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.roleHasPermissionList = data?.data;
      }
    },
    ['auth/Verify2FA/fulfilled']: (state, { payload: Pstatus, data }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['auth/ResendOTP2FA/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['auth/LogoutUser/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  SignOut,
  handleFireBaseData,
  handleFireBaseDeviceKey,
  handleOpenPasswordPrompt,
  handleProfileData,
  handleProfileRoles,
} = AuthSlice.actions;

export default AuthSlice.reducer;
