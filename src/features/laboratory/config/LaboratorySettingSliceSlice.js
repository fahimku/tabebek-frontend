import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent } from 'src/constants/helper';

const LaboratorySettingSlice = createSlice({
  name: 'laboratorySetting',
  initialState: {
    labTestList: [],
    singleLabTestObj: null,
    labTestFilters: {
      customer_id: '',
      search: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    sampleTypeList: [],
    singleSampleTypeObj: null,
    sampleTypeFilters: {
      search: '',
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    unitTypeList: [],
    unitTypeObj: null,
    unitTypeFilters: {
      search: '',
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    loincCodeList: [],
    loincCodeObj: null,
    loincCodeFilters: {
      search: '',
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    specimenList: [],
    specimenObj: null,
    specimenFilters: {
      search: '',
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    specimenStorageList: [],
    specimenStorageObj: null,
    specimenStorageFilters: {
      search: '',
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
    investigationList: [],
    investigationSearchList: [],
    investigationSingleObj: null,
  },
  reducers: {
    handleSpecimenStorageFilters: (state, action) => {
      state.specimenStorageFilters[action.payload.check] = action.payload.value;
    },
    handleResetSpecimenStorageFilters: (state) => {
      state.specimenStorageFilters = {
        search: '',
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleSpecimenFilters: (state, action) => {
      state.specimenFilters[action.payload.check] = action.payload.value;
    },
    handleResetSpecimenFilters: (state) => {
      state.specimenFilters = {
        search: '',
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleLoincCodeFilters: (state, action) => {
      state.loincCodeFilters[action.payload.check] = action.payload.value;
    },
    handleResetLoincCodeFilters: (state) => {
      state.loincCodeFilters = {
        search: '',
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleSampleTypeFilters: (state, action) => {
      state.sampleTypeFilters[action.payload.check] = action.payload.value;
    },
    handleResetSampleTypeFilters: (state) => {
      state.sampleTypeFilters = {
        search: '',
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleUnitTypeFilters: (state, action) => {
      state.unitTypeFilters[action.payload.check] = action.payload.value;
    },
    handleResetUnitTypeFilters: (state) => {
      state.unitTypeFilters = {
        search: '',
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
    handleLabTestFilters: (state, action) => {
      state.labTestFilters[action.payload.check] = action.payload.value;
    },
    handleResetLabTestFilters: (state) => {
      state.labTestFilters = {
        customer_id: '',
        tpa_id: '',
        search: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
  },
  extraReducers: {
    ['laboratorySetting/AddUpdateInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/AssignCreditCreditorPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/GetLabSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.labTestList = data;
      }
    },
    ['laboratorySetting/AddLabSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/DeleteLabSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/ViewLabSettings/fulfilled']: (state,{payload: {data: { data },status,}}) => {
      if (status === 200) {
        state.singleLabTestObj = data;
      }
    },
    ['laboratorySetting/UpdateLabSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/GetInvestigationList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.investigationList = data;
      }
    },
    ['laboratorySetting/GetInvestigationSearchList/fulfilled']: (state,{ payload: { data, status } }) => {
      if (status === 200) {
        state.investigationSearchList = data;
      }
    },
    ['laboratorySetting/AddInvestigation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['laboratorySetting/UpdateInvestigation/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['laboratorySetting/DeleteInvestigation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/ViewInvestigation/fulfilled']: (state,{payload: {data: { data },status,}}) => {
      if (status === 200) {
        state.investigationSingleObj = data;
      }
    },
  },
});

export const {
  handleResetLabTestFilters,
  handleLabTestFilters,
  handleResetSampleTypeFilters,
  handleSampleTypeFilters,
  handleResetUnitTypeFilters,
  handleUnitTypeFilters,
  handleLoincCodeFilters,
  handleResetLoincCodeFilters,
  handleResetSpecimenFilters,
  handleSpecimenFilters,
  handleResetSpecimenStorageFilters,
  handleSpecimenStorageFilters,
} = LaboratorySettingSlice.actions;

export default LaboratorySettingSlice.reducer;
