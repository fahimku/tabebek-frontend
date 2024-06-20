import { createSlice } from '@reduxjs/toolkit';

const CreditServiceOrderSlice = createSlice({
  name: 'CreditServiceOrder',
  initialState: {
    insSOCustomer: [],
    creditSelectedItems: [],
    soCreditServices: [],
  },
  reducers: {
    handleCreditSOSelectedItems: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.creditSelectedItems];
        const sIndex = arr.findIndex((item) => item?.code === payload?.item?.code && item?.type === 'Service');
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            appt_qty: 0,
            type: 'Service',
          });
        }
        state.creditSelectedItems = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.creditSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.creditSelectedItems = newArr;
      } else {
        console.log('something went wrong.');
      }
    },
  },

  extraReducers: {
    ['CreditServiceOrder/GetSOInsuranceCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOCustomer = data?.data;
      }
    },
    ['CreditServiceOrder/GetSOCreditServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soCreditServices = data;
      }
    },
  },
});

export const { handleCreditSOSelectedItems } = CreditServiceOrderSlice.actions;

export default CreditServiceOrderSlice.reducer;
