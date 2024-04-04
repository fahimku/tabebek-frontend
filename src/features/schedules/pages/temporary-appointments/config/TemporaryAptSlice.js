import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const TemporaryAptSlice = createSlice({
  name: 'tempappt',
  initialState: {
    webAptRequestsList: [],
    tempMrnCode: null,
  },
  reducers: {
    handleOnlineRequestList: (state, { payload }) => {
      const prevArr = [...state.webAptRequestsList?.data];
      console.log(prevArr);
      if (payload?.type === 'update') {
        // console.log(payload?.aptId);
        const indexCheck = prevArr.findIndex((item) => item?.id === payload?.id);
        prevArr[indexCheck].status = payload?.status;
        prevArr[indexCheck].appointment_id = payload?.aptId;
        state.webAptRequestsList.data = prevArr;
      } else {
        const newList = prevArr.filter((item) => item?.id !== payload?.id);
        state.webAptRequestsList.data = newList;
      }
    },
    handleTempMrnCode: (state, _) => {
      state.tempMrnCode = null;
    },
  },
  extraReducers: {
    ['tempappt/WebAptRequests/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.webAptRequestsList = data;
      }
    },
    ['tempappt/WebAptRequestsStatus/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['tempappt/WebAptRequestsDelete/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['tempappt/CreateAptForTempPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.webAptRequestsList = data;
        toast.success(data?.message);
      }
    },
    ['tempappt/TempRandomMrn/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tempMrnCode = data?.data;
      }
    },
  },
});

export const { handleOnlineRequestList, handleTempMrnCode } = TemporaryAptSlice.actions;

export default TemporaryAptSlice.reducer;
