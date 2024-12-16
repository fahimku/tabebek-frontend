import { createSlice } from '@reduxjs/toolkit';
import React from 'react';
import { toast } from 'react-toastify';

const IntegerationTabebekSlice = createSlice({
  name: 'IntegerationTabebekSlice',
  initialState: {
    IngerationsData: [],
  },
  extraReducers: {
    ['integeration-tabebek/CreateIntegerationZATCA']: (state, { payload: { data, status } }) => {
      state.IngerationsData = [...state.IngerationsData, data?.data];
      console.log(payload);
      if (status === 200) {
        toast.success('Integration ZATCA Created Sucessfully');
      }
    },
  },
});

export default IntegerationTabebekSlice.reducer;
