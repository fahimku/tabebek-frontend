import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ApptFormsSlice = createSlice({
  name: 'apptforms',
  initialState: {
    attendanceFormsList: [],
    selectedAttendanceForm: [],
  },
  reducers: {
    handleApptAttendanceForm: (state, { payload }) => {
      if (payload?.check === 'ADD') {
        state.selectedAttendanceForm = [...state.selectedAttendanceForm, payload?.newValue];
      } else if (payload?.check === 'DELETE') {
        state.selectedAttendanceForm = [];
      }
    },
  },
  extraReducers: {
    ['apptforms/ApptFormsSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.attendanceFormsList = data?.data;
      }
    },
    ['apptforms/AssignAttendanceToAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptforms/ViewAssignedAtts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedAttendanceForm = data?.data;
      }
    },
    ['apptforms/DeleteAttForm/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptAttendanceForm } = ApptFormsSlice.actions;

export default ApptFormsSlice.reducer;
