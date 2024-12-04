import { createSlice } from '@reduxjs/toolkit';

const SalesOrderSlice = createSlice({
  name: 'salesServiceOrder',
  initialState: {
    ssoStaffSpList: [],
    ssoStaffList: [],
    singleServiceOrderObj: null,
    selectedItemsList: [],
    salesOrderList: [],
    footerTotalObj: null,
    ssoPatient: {
      patient_id: null,
      sso_type: 'Single',
    },
    ssoFilterObj: {
      start_point: 0,
      limit: 10,
      search: '',
      bill_type: '',
      patient_id: '',
      start_date: null,
      end_date: null,
      created_by_id: '',
      staff_id: '',
      code: '',
      approved_by_id: '',
      draft_number: '',
      order_number: '',
      status: '',
      appointment_number: '',
      business_unit_id: '',
      customer_id: '',
    },
  },
  reducers: {
    handleSSOFilters: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.ssoFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.ssoFilterObj = payload?.value;
      }
    },
    handleSSOReset: (state, _) => {
      state.ssoStaffSpList = [];
      state.ssoStaffList = [];
      state.singleServiceOrderObj = null;
      state.selectedItemsList = [];
      state.footerTotalObj = null;
      state.ssoPatient = {
        patient_id: null,
        sso_type: 'Single',
      };
    },
  },
  extraReducers: {
    ['salesorder/GetSalesOrder/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.salesOrderList = data;
      }
    },
    ['salesorder/OpeningSalesBalanceApi/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleSSOReset, handleSSOFilters } = SalesOrderSlice.actions;
export default SalesOrderSlice.reducer;
