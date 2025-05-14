import { createSlice } from '@reduxjs/toolkit';

const DashboardSlice = createSlice({
  name: 'appointment',
  initialState: {
    dashboardObj: [],
  },
  reducers: {},
  extraReducers: {
    ['appointment/GetDashboardOverview/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.dashboardObj = data?.data;
      }
    },
  },
});

export const {} = DashboardSlice.actions;

export default DashboardSlice.reducer;
