import { createSlice } from '@reduxjs/toolkit';

const DashboardSlice = createSlice({
  name: 'appointment',
  initialState: {
    dashboardOverviewList: [],
  },
  reducers: {},
  extraReducers: {
    ['appointment/GetDashboardOverview/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.dashboardOverviewList = data?.data;
      }
    },
  },
});

export const {} = DashboardSlice.actions;

export default DashboardSlice.reducer;
