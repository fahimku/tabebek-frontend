import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const SpecialitySlice = createSlice({
  name: 'speciality',
  initialState: {
    isServiceClone: null,
  },
  reducers: {
    handleServiceClone: (state, action) => {
      state.isServiceClone = action.payload;
    },
  },
  extraReducers: {
    ['speciality/ServiceType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.servicetypeList = data?.data;
      }
    },
  },
});

export const { handleServiceClone } = SpecialitySlice.actions;

export default SpecialitySlice.reducer;
