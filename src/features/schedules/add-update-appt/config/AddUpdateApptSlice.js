import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';

const AddUpdateApptSlice = createSlice({
  name: 'apptAddUpdate',
  initialState: {
    apptModalDetails: {
      appt_id: '',
      date: moment(new Date()),
      speciality_id: '',
      sub_speciality_id: '',
      patient_id: '',
      patient_name: '',
      patient_mrn: '',
      patient_type: '',
      visit_type: '',
      staff_id: '',
      appointment_type: '',
      appointment_status: '',
      start_time: '',
      duration: '',
      end_time: '',
      resource: '',
      service_type: '',
      consent_form: '',
      reminder_profile: '',
      comment: '',
    },
    singleApptData: null,
    apptPatientSearchList: [],
  },
  reducers: {
    handleApptType: (state, { payload }) => {
      state.singlebillApptLockList = [];
      state.singlebillApptUsedList = [];
      state.deletedBulkItems = [];
    },
  },
  extraReducers: {
    ['apptAddUpdate/SearchApptPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptPatientSearchList = data?.data;
      }
    },
    ['apptAddUpdate/CreateAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleApptType } = AddUpdateApptSlice.actions;

export default AddUpdateApptSlice.reducer;
