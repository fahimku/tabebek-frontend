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
      patient_type: 'Cash',
      visit_type: 'Standard',
      appointment_type: 'New Appt',
      appointment_status: 'Scheduled',
      staff_id: '',
      start_time: '',
      duration: '15',
      end_time: '',
      resource: '',
      service_type: '',
      consent_form: '',
      reminder_profile: '',
      comment: '',
    },
    singleApptData: null,
    apptPatientSearchList: [],
    apptStaffList: [],
    apptSpList: [],
  },
  reducers: {
    handleApptType: (state, { payload }) => {
      state.singlebillApptLockList = [];
      state.singlebillApptUsedList = [];
      state.deletedBulkItems = [];
    },
    handleApptStaff: (state, { payload }) => {
      if (payload?.check === 'list') {
        state.apptStaffList = payload?.dList;
        state.apptSpList = payload?.sList;
      }
    },
    handleCalSlot: (state, { payload }) => {
      if (payload?.check === 'time') {
        const slotArr = payload?.sObj?.slots;
        const t1 = slotArr[0];
        const t2 = slotArr[slotArr?.length - 1];

        const sTime = moment(t1).format('LT');
        const eTime = moment(t2).format('LT');
        const diff = moment(t2).diff(moment(t1), 'minute');

        state.apptModalDetails.start_time = sTime;
        state.apptModalDetails.duration = diff;
        state.apptModalDetails.end_time = eTime;
      }
    },
    handleApptData: (state, { payload }) => {
      if (payload?.check === 'fillData') {
        state.apptModalDetails = payload?.newData;
      }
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
    ['apptAddUpdate/GetApptStaff/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptStaffList = data?.data;
      }
    },
    ['apptAddUpdate/GetStaffRoster/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        console.log(data?.data);
        // state.apptStaffList = data?.data;
      }
    },
  },
});

export const { handleApptType, handleApptStaff, handleCalSlot, handleApptData } = AddUpdateApptSlice.actions;

export default AddUpdateApptSlice.reducer;
