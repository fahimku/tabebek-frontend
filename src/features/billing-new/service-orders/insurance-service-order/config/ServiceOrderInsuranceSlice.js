import { createSlice } from '@reduxjs/toolkit';

const ServiceOrderInsuranceSlice = createSlice({
  name: 'SOInsurance',
  initialState: {
    insSOCustomer: [],
    insSelectedItems: [],
    soInsuranceServices: [],
  },
  reducers: {
    handleInsSOSelectedItems: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.insSelectedItems];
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
        state.insSelectedItems = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.insSelectedItems];
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.insSelectedItems = newArr;
      } else {
        console.log('something went wrong.');
      }
    },
  },

  extraReducers: {
    ['SOInsurance/GetSOInsuranceCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insSOCustomer = data?.data;
      }
    },
    ['SOInsurance/GetSOInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.soInsuranceServices = data;
      }
    },
  },
});

export const { handleInsSOSelectedItems } = ServiceOrderInsuranceSlice.actions;

export default ServiceOrderInsuranceSlice.reducer;
