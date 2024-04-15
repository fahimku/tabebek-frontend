import { createSlice, current } from '@reduxjs/toolkit';

const ApptSlice = createSlice({
  name: 'appt',
  initialState: {
    isCalendarView: false,
    aptSpecialitiesList: [],
  },
  reducers: {
    handleApptView: (state, { payload }) => {
      state.isCalendarView = payload;
    },
  },
  extraReducers: {
    ['appt/AptInfo/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const res1 = data?.data?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        const res2 = data?.class_appointment?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        state.aptList = res1;
        state.classAppts = res2;
      }
    },
  },
});

export const { handleApptView } = ApptSlice.actions;

export default ApptSlice.reducer;
