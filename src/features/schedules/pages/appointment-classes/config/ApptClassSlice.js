import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ApptClassSlice = createSlice({
  name: 'apptClass',
  initialState: {
    bulkAppoinmentList: [],
    apptClassSpList: [],
    apptClassSubSpList: [],
    apptClassDoctorList: [],
  },
  reducers: {
    handleSubSpList: (state, { payload }) => {
      state.apptClassSubSpList = payload;
    },
  },
  extraReducers: {
    ['apptClass/GetClassSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassSpList = data?.data;
        // state.apptClassSubSpList = data?.data[0]?.sub_specialities;
      }
    },
    ['apptClass/GetClassDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassDoctorList = data?.data;
      }
    },
  },
});

export const { handleSubSpList } = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
