import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const WaitingAppointmentSlice = createSlice({
  name: 'WaitingAppointment',
  initialState: {
    WaitingAppointmentsList: [],
    activityLogs: [],
    WaitingAppointmentFilters: {
      start_date: '',
      end_date: '',
      patient_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
      priority: '',
      type: '',
      class_recurring_id: '',
    },
  },
  reducers: {
    handleWaitingAppointmentsFilters: (state, { payload }) => {
      state.WaitingAppointmentFilters[payload.check] = payload.value;
    },
    handleResetWaitingAppointmentsFilters: (state, _) => {
      state.WaitingAppointmentFilters = {
        start_date: new Date(),
        end_date: new Date(),
        patient_id: '',
        speciality_id: '',
        sub_speciality_id: '',
        staff_id: '',
        priority: '',
        type: '',
        class_recurring_id: '',
      };
    },
    handleWaitingListApptActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
  },
  extraReducers: {
    ['waitingAppointments/addApptWaiting/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['waitingAppointments/apptWaitingList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.WaitingAppointmentsList = data.data;
      }
    },
    ['waitingAppointments/updateApptWaiting/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        toast.success(action.payload.data?.message);
      }
    },
    ['waitingAppointments/apptWaitingList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.WaitingAppointmentsList = data?.data;
      }
    },
    ['waitingAppointments/deleteApptWaiting/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleWaitingAppointmentsFilters,
  handleResetWaitingAppointmentsFilters,
  handleWaitingListApptActivityLogs,
} = WaitingAppointmentSlice.actions;

export default WaitingAppointmentSlice.reducer;
