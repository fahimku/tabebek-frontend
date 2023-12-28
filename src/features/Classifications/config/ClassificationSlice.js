import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ClassificationSlice = createSlice({
  name: 'classification',
  initialState: {
    classificationsList: [],
    singleClassificationObj: null,
  },
  reducers: {
    handleServiceClone: (state, action) => {
      state.isServiceClone = action.payload;
    },
    handleEditData: (state, action) => {
      state.singleClassificationObj = action.payload;
    },
  },
  extraReducers: {
    ['classification/GetClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classificationsList = data?.data;
      }
    },
    ['classification/ImportInventoryClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['classification/AddClassification/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['classification/UpdateClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
        state.singleClassificationObj = null;
      }
    },
    ['classification/DeleteClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleServiceClone, handleEditData } = ClassificationSlice.actions;

export default ClassificationSlice.reducer;
