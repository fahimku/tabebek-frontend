import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ClassificationSlice = createSlice({
  name: 'classification',
  initialState: {
    specialitiesList: [],
    singleSpecialityObj: null,
  },
  reducers: {
    handleServiceClone: (state, action) => {
      state.isServiceClone = action.payload;
    },
    handleEditData: (state, action) => {
      state.singleSpecialityObj = action.payload;
    },
  },
  extraReducers: {
    ['specialities/ImportInventorySpeciality/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['specialities/getSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.specialitiesList = data?.data;
      }
    },
    ['specialities/addSpeciality/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['specialities/UpdateSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
        state.singleSpecialityObj = null;
      }
    },
    ['specialities/DeleteSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleServiceClone, handleEditData } = ClassificationSlice.actions;

export default ClassificationSlice.reducer;
