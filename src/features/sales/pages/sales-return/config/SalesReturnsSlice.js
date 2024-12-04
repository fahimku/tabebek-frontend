import { createSlice } from '@reduxjs/toolkit';

const SalesReturnsSlice = createSlice({
  name: 'salesReturns',
  initialState: {
    invFilterObj: {
      start_point: 0,
      limit: 10,
      invoice_number: '',
      search: '',
      bill_type: '',
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      draft_number: '',
      created_by_id: '',
      approved_by_id: '',
      invoice_status: '',
      appointment_number: '',
    },
    salesReturnsList: [],
    salesReturnCustomersList: [],
  },
  reducers: {},
  extraReducers: {
    ['salesReturns/GetSalesReturns/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.salesReturnsList = data;
      }
    },
  },
  ['salesReturns/SalesReturnsCustomers/fulfilled']: (state, { payload: { data, status } }) => {
    if (status === 200) {
      state.salesReturnCustomersList = data?.data;
    }
  },
});

export const {} = SalesReturnsSlice.actions;

export default SalesReturnsSlice.reducer;
