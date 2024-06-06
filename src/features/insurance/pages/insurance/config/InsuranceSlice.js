import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const InsuranceSlice = createSlice({
  name: 'insurance',
  initialState: {
    insuranceCompaniesList: [],
    searchCustomerList: [],
    tpaList: [],
    businessUnitList: [],
    buPaymentTermsList: [],
    viewSingleInsuranceCompany: {},
    viewSingleCustomer: {},
    insuranceClassesList: [],
    viewSingleInsuranceClass: {},
    insuranceActiveServicesList: [],
    insuranceArchivedServicesList: [],
    insuranceActivePackagesList: [],
    insuranceArchivedPackagesList: [],
    insuranceDashboardObj: {},

    payersFilters: {
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    singlePayerObject: null,
  },
  reducers: {
    handlePayersFilters: (state, action) => {
      state.payersFilters[action.payload.check] = action.payload.value;
    },
    handleResetFilters: (state) => {
      state.payersFilters = {
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleSinglePayerObject: (state, action) => {
      state.singlePayerObject = action.payload;
    },
    GetSingleCustomer: (state, action) => {
      state.viewSingleCustomer = action.payload;
    },
    handleViewSingleInsurance: (state, { payload }) => {
      state.viewSingleInsuranceCompany = payload;
    },
    HandleInsuranceActivePackagesList: (state, { payload }) => {
      let active = [...state.insuranceActivePackagesList];
      if (payload.check === 'add') {
        const index = active.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          active.push(payload.item);
        } else {
          active[index].quantity++;
        }
        state.insuranceActivePackagesList = active;
      } else if (payload.check === 'delete') {
        let filteredList = active?.filter((item) => item.id !== payload.actionId);
        active?.map((item) => {
          if (item.id === payload.actionId) {
            state.insuranceArchivedPackagesList.push(item);
          }
        });
        state.insuranceActivePackagesList = filteredList;
      } else {
        active[payload.index][payload.check] = payload.newValue;
        state.insuranceActivePackagesList = active;
      }
    },
    HandleInsuranceActiveServicesList: (state, { payload }) => {
      let active = [...state.insuranceActiveServicesList];
      if (payload.check === 'add') {
        const index = active.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          active.push(payload.item);
        } else {
          active[index].quantity++;
        }
        state.insuranceActiveServicesList = active;
      } else if (payload.check === 'other_code') {
        active[payload.index].other_code = payload.newValue;
      } else if (payload.check === 'price') {
        active[payload.index].price = payload.newValue;
      } else if (payload.check === 'discount') {
        active[payload.index].discount = payload.newValue;
      } else if (payload.check === 'total') {
        active[payload.index].net_amount = payload.newValue;
      } else if (payload.check === 'discount_amount') {
        active[payload.index].discount_amount = payload.newValue;
      } else if (payload.check === 'delete') {
        let filteredList = active?.filter((item) => item.id !== payload.actionId);
        active?.map((item) => {
          if (item.id === payload.actionId) {
            state.insuranceArchivedServicesList.push(item);
          }
        });
        state.insuranceActiveServicesList = filteredList;
      }
    },
    HandleInsuranceArchivedServicesList: (state, { payload }) => {
      if (payload.check === 'restore') {
        state.insuranceActiveServicesList = [...state.insuranceActiveServicesList, payload.selectedItem];
        let newArchived = state.insuranceArchivedServicesList.filter((item) => item.id !== payload.selectedItem.id);
        state.insuranceArchivedServicesList = newArchived;
      }
    },
  },
  extraReducers: {
    // israil gulzar added

    ['insurance/GetInsuranceCompany/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    // --------------
    ['insurance/AssignInsuranceCreditorServices/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['insurance/GetInsuranceCompanies/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceCompaniesList = data;
      }
    },
    ['insurance/GetSearchCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchCustomerList = data?.data;
      }
    },
    ['insurance/GetTpa/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.tpaList = data?.data;
      }
    },
    ['insurance/AddPayersCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.viewSingleInsuranceCompany = data;
        toast.success(data?.message);
      }
    },
    ['insurance/UpdateInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['insurance/DeleteInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['insurance/RestoreInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitList = data;
      }
    },
    ['insurance/GetBUPaymentTerms/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buPaymentTermsList = data?.data;
      }
    },
    ['insurance/ViewInsuranceCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.viewSingleInsuranceCompany = data;
      }
    },
    // insurance classe slice

    ['insurance/GetInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceClassesList = data;
      }
    },
    ['insurance/AddInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/UpdateInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/DeleteInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/ViewSingleInsuranceClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.viewSingleInsuranceClass = data;
      }
    },
    // insurance company services slices

    ['insurance/GetInsuranceActiveServices/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.insuranceActiveServicesList = data;
      }
    },
    ['insurance/GetInsuranceArchivedServices/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.insuranceArchivedServicesList = data;
      }
    },
    ['insurance/AddUpdateInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['insurance/InsuranceDashboardApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceDashboardObj = data?.data;
      }
    },
  },
});

export const {
  GetSingleCustomer,
  HandleInsuranceActiveServicesList,
  HandleInsuranceArchivedServicesList,
  handleViewSingleInsurance,
  handlePayersFilters,
  handleResetFilters,
  HandleInsuranceActivePackagesList,
  handleSinglePayerObject,
} = InsuranceSlice.actions;

export default InsuranceSlice.reducer;
