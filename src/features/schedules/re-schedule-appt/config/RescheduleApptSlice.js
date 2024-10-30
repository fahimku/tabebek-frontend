import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const RescheduleApptSlice = createSlice({
  name: 'rescheduleappt',
  initialState: {
    isReschModal: false,
    WaitingAppointmentFilters: {
      start_date: '',
      reschedleApptData: null,
      reschdlApptStaffList: [],
      staffReschdlSpList: [],
      staffReschdlRosterObj: null,
    },
  },
  reducers: {
    handleIsReschModal: (state, { payload }) => {
      state.isReschModal = payload;
    },
    handleReschdlStaffRosterInfo: (state, { payload }) => {
      state.staffReschdlRosterObj = payload;
    },
    handleReschdlApptData: (state, { payload }) => {
      state.reschedleApptData = payload;
    },
  },
  extraReducers: {
    ['rescheduleappt/ViewApptInReSchdle/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reschedleApptData = data?.data;
      }
    },
    ['rescheduleappt/GetReScheduleApptStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.reschdlApptStaffList = data?.data;
      }
    },
    ['rescheduleappt/GetReScheduleApptStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.staffReschdlSpList = data?.data;
        state.staffReschdlRosterObj = data?.roster_info;
      }
    },
    ['rescheduleappt/AddRescheduleAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message || '');
      }
    },
  },
});

export const { handleIsReschModal, handleReschdlStaffRosterInfo, handleReschdlApptData } = RescheduleApptSlice.actions;

export default RescheduleApptSlice.reducer;
