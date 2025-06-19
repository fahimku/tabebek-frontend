import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const TabebekUserSettingSlice = createSlice({
  name: 'userSettingSlice',
  initialState: {
    userSettingData: "",
  },
  reducers: {
   
  },
  extraReducers: {
    ['users/GetUserSettings/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.userSettingData = data?.data;
      }
    },
    ['users/UpdateUserSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});


export default TabebekUserSettingSlice.reducer;
