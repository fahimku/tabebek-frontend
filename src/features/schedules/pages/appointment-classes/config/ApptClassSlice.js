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
    handleBulkData: (state, { payload }) => {
      //   if (payload?.check === 'sp') {
      //     state.bulkSubSpecialityList = payload?.data?.sub_specialities;
      //   }
    },
  },
  extraReducers: {
    ['apptClass/GetClassSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassSpList = data?.data;
        var arr1 = [];
        data?.data?.map((item) => {
          arr1.push(item?.sub_specialities);
        });
        state.apptClassSubSpList = arr1;
      }
    },
    ['apptClass/GetClassDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassDoctorList = data?.data;
      }
    },
  },
});

export const { handleBulkData } = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
