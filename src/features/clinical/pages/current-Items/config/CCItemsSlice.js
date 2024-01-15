import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CCItemsSlice = createSlice({
  name: 'clinicalcurrentitems',
  initialState: {},
  reducers: {},
  extraReducers: {
    ['clinicalcurrentitems/GetClinicalCurrItems/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {} = CCItemsSlice.actions;

export default CCItemsSlice.reducer;
