import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ApptClassSlice = createSlice({
  name: 'apptClass',
  initialState: {
    bulkAppoinmentList: [],
  },
  reducers: {
    handleBulkData: (state, { payload }) => {
    //   if (payload?.check === 'sp') {
    //     state.bulkSubSpecialityList = payload?.data?.sub_specialities;
    //   }
    },
  },
  extraReducers: {
    ['apptClass/GetPendingBulkApts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.bulkAppoinmentList = data;
      }
    },
  },
});

export const { handleBulkData } = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
