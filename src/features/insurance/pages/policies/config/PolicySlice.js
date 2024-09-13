import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const PolicySlice = createSlice({
  name: 'policy',
  initialState: {
    policiesList: [],
    insuranceCompaniesList: [],
    creditorCompaniesList: [],
    insuranceClassesList: [],
    allServicesList: [],
    allPackagesList: [],
    selectedPolicyServicesList: [],
    selectedPolicyPackagesList: [],
    policyClassList: [],
    singlePolicyClass: {},
    policyFilters: {
      status: '',
      search: '',
      code: '',
      type: '',
      insruance_id: '',
      business_unit_id: '',
      sort_column: 'code', // static
      sort_type: 'asc', // static
    },
  },
  reducers: {
    handlePolicyFilters: (state, { payload }) => {
      state.policyFilters[payload.check] = payload.value;
    },

    resetPolicyFilters: (state, { payload }) => {
      state.policyFilters = {
        status: '',
        search: '',
        code: '',
        type: '',
        insruance_id: '',
        business_unit_id: '',
        sort_column: 'code', // static
        sort_type: 'asc', // static
      };
    },

    HandlePolicyServices: (state, { payload }) => {
      let arr = [...state.selectedPolicyServicesList];
      if (payload.check === 'add') {
        const index = arr.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          arr.push({ ...payload.item });
        }
        state.selectedPolicyServicesList = arr;
      } else if (payload.check === 'delete') {
        let filteredList = arr?.filter((item) => item.id !== payload.actionId);
        state.selectedPolicyServicesList = filteredList;
      } else if (payload.check === 'empty') {
        state.selectedPolicyServicesList = [];
      }
    },
    HandlePolicyPaclages: (state, { payload }) => {
      let arr = [...state.selectedPolicyPackagesList];
      if (payload.check === 'add') {
        const index = arr.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          arr.push(payload.item);
        }
        state.selectedPolicyPackagesList = arr;
      } else if (payload.check === 'delete') {
        let filteredList = arr?.filter((item) => item.id !== payload.actionId);
        state.selectedPolicyPackagesList = filteredList;
      } else if (payload.check === 'empty') {
        state.selectedPolicyPackagesList = [];
      }
    },
  },
  extraReducers: {
    ['policy/GetInsuranceClasses/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.insuranceClassesList = data;
      }
    },
    ['policy/GetPolicies/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.policiesList = data;
      }
    },
    ['policy/GetInsuranceCompanies/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.insuranceCompaniesList = data;
      }
    },
    ['policy/GetCreditorCompanies/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.creditorCompaniesList = data;
      }
    },
    ['policy/AddPolicy/fulfilled']: (state, { payload: { data, status }, meta: { arg } }) => {
      if (status === 200) {
        let resp = data;

        if (!resp.data) {
          resp.data = { insurance_company_id: arg.insurance_id };
        }
        state.singlePolicy = resp;
        toast.success(data.message);
      }
    },
    ['policy/UpdatePolicy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['policy/ViewSinglePolicy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePolicy = data;
      }
    },
    ['policy/DeletePolicy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['policy/PolicyAllServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.allServicesList = data;
      }
    },
    // ['policy/PolicyAllPackages/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //     state.allPackagesList = data;
    //   }
    // },
    ['policy/GetInsurancePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.allPackagesList = data;
      }
    },
    ['policy/AddPolicyClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['policy/UpdatePolicyClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['policy/RestorePolicy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['policy/GetPolicyclasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.policyClassList = data;
      }
    },
    ['policy/DeletePolicyClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['policy/ViewPolicyClass/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singlePolicyClass = data;
        state.selectedPolicyServicesList = data?.services;
        state.selectedPolicyPackagesList = data?.packages;
      }
    },
  },
});

export const { HandlePolicyServices, handlePolicyFilters, resetPolicyFilters, HandlePolicyPaclages } =
  PolicySlice.actions;

export default PolicySlice.reducer;
