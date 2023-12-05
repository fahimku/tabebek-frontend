import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const CompanyProfileSlice = createSlice({
  name: "companyProfile",
  initialState: {
    companyProfileData: [],
    timeZoneList: [],
    countryCodeList: [],
    taxAppliedList: [],
    currencyList: [],
    accountTypeList: [],
    paymentTermsList: [],
    deliveryMethodList: [],
    templateTypeList: [],
    reminderProfileList: [],
  },
  reducers: {},
  extraReducers: {
    ["companyProfile/GetCompanyProfile/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.companyProfileData = data;
      }
    },
    ["companyProfile/GetTimeZoneList/fulfilled"]: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.timeZoneList = data;
      }
    },
    ["companyProfile/GetCountryCode/fulfilled"]: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.countryCodeList = data;
      }
    },
    ["companyProfile/GetCurrencyList/fulfilled"]: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.currencyList = data;
      }
    },
    ["companyProfile/GetTaxApplied/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.taxAppliedList = data;
      }
    },
    ["companyProfile/AddTaxApplied/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/UpdateTaxApplied/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/DeleteTaxApplied/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/UpdateCompanyProfile/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/GetAccountType/fulfilled"]: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.accountTypeList = data;
      }
    },
    ["companyProfile/GetPaymentTerms/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.paymentTermsList = data;
      }
    },
    ["companyProfile/AddPaymentTerms/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/UpdatePaymentTerms/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/DeletePaymentTerms/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/GetDeliveryMethod/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.deliveryMethodList = data;
      }
    },
    ["companyProfile/GetTemplateType/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.templateTypeList = data;
      }
    },
    ["companyProfile/GetReminderProfile/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.reminderProfileList = data;
      }
    },
    ["companyProfile/AddReminderProfile/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/UpdateReminderProfile/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["companyProfile/DeleteReminderProfile/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {} = CompanyProfileSlice.actions;

export default CompanyProfileSlice.reducer;
