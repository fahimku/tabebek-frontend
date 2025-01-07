import { createSlice } from '@reduxjs/toolkit';

const SalesInvoiceSlice = createSlice({
  name: 'salesInvoice',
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
      business_unit_id: '',
    },
    invoiceList: [],
    buUserList: [],
  },
  reducers: {
    handleInvFilters: (state, { payload }) => {
      if (payload?.check === 'CHANGE_VALUE') {
        state.invFilterObj[payload?.name] = payload?.value;
      } else if (payload?.check === 'REPLACE_OBJ') {
        state.invFilterObj = payload?.value;
      }
    },
    handleInvPatientObj: (state, { payload }) => {
      if (payload.check === 'obj') {
        state.invoicePatientObj = payload;
      } else if (payload.check === 'reset') {
        state.invoicePatientObj = payload;
      } else {
        console.log('something went wrong.');
      }
    },
    handleInvActivityLogs: (state, { payload }) => {
      const arr = [...state.invActivityLogArr];
      if (payload.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.invActivityLogArr = addOrReplace(arr, payload);
      } else {
        state.invActivityLogArr = [];
      }
    },
    handleInvoiceStatus: (state, { payload }) => {
      state.changeStatus = payload;
    },
    handleAllCheckBox: (state, { payload }) => {
      var arr = [...state.pendingInvoiceList];
      arr?.map((item) => {
        item.checkbox_status = payload.value;
      });
      state.pendingInvoiceList = arr;
    },
  },
  extraReducers: {
    ['salesInvoice/GetNewInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.invoiceList = data;
      }
    },
    ['salesInvoice/GetBuUsers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buUserList = data?.data;
      }
    },
  },
});

export const {
  handleInvFilters,
  handleInvPatientObj,
  handleInvActivityLogs,
  handleInvoiceStatus,
  handleAllCheckBox,
  handleNoteInvoiceList,
  handleInvoiceTable,
} = SalesInvoiceSlice.actions;

export default SalesInvoiceSlice.reducer;
