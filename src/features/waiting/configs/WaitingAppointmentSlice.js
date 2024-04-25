import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const WaitingAppointmentSlice = createSlice({
  name: 'WaitingAppointment',
  initialState: {
    WaitingAppointmentsList: [],
    WaitingAppointmentFilters: {
      start_date: '',
      end_date: '',
      patient_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: '',
      priority: '', // comes from Rizwan bhai
      type: '', // class and appoint comes from Rizwan bhai
      class_recurring_id: '', // pass it for the itme blank
    },
  },
  reducers: {
    handleWaitingAppointmentsFilters: (state, { payload }) => {
      state.WaitingAppointmentFilters[payload.check] = payload.value;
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
    ['inventory/updateUnitType/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        toast.success(action.payload.data?.message);
        state.WaitingAppointmentsList = state?.WaitingAppointmentsList.map((val) =>
          val.id === action.meta.arg.id ? action.meta.arg : val
        );
      }
    },
    ['waitingAppointments/apptWaitingList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.WaitingAppointmentsList = data?.data;
      }
    },
    ['inventory/deleteUnitType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleWaitingAppointmentsFilters } = WaitingAppointmentSlice.actions;

export default WaitingAppointmentSlice.reducer;
