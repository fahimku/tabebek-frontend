import { createSlice } from '@reduxjs/toolkit';

const DoctorDashboardSlice = createSlice({
  name: 'doctorDashboard',
  initialState: {
    doctorDashboardViewList: [],
    doctorDashboardAppt: [],
  },
  reducers: {},
  extraReducers: {
    ['doctorDashboard/GetDoctorDashboardOverview/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.doctorDashboardViewList = data?.data;
      }
    },
    ['doctorDashboard/GetDoctorDashboardAppt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.doctorDashboardAppt = data?.data;
      }
    },
  },
});

export const {} = DoctorDashboardSlice.actions;

export default DoctorDashboardSlice.reducer;
