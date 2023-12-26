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
  },
  extraReducers: {
    ['classification/GetClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classificationsList = data?.data;
      }
    },
    // ['classification/SingleClassification/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //     state.singleClassificationObj = data?.data;
    //   }
    // },
    ['classification/AddClassification/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['classification/UpdateClassifications/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['classification/DeleteClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { handleServiceClone } = ClassificationSlice.actions;

export default ClassificationSlice.reducer;
