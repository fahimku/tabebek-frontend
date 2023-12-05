import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const SharedSlice = createSlice({
  name: "shared",
  initialState: {
    documentsList: [],
    languagesList: [],
    patientSourceList: [],
    patientCategoriesList: [],
    buSpecialitiesList: [],
    buUserList: [],
    searchedICDCodeList: [],
    randomCode: "",
  },
  reducers: {},
  extraReducers: {
    ["shared/GetDocuments/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.documentsList = data;
      }
    },
    ["shared/AddDocument/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["shared/UpdateDocument/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["shared/DeleteDocument/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["shared/DownloadDocument/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ["shared/GetLanguages/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.languagesList = data?.data;
      }
    },
    ["shared/GetPatientSource/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.patientSourceList = data?.data;
      }
    },
    ["shared/GetPatientCategories/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        // state.patientCategoriesList = data?.data;
      }
    },
    ["shared/GetBUSpecialities/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.buSpecialitiesList = data?.data;
      }
    },
    ["shared/GetBUUsers/fulfilled"]: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buUserList = data?.data;
      }
    },
    ["shared/RandomGeneratedCode/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.randomCode = data?.data?.code;
      }
    },
    ["shared/SearchICDCode/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.searchedICDCodeList = data?.data;
      }
    },
    ["shared/ExportFile/fulfilled"]: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["shared/ImportFile/fulfilled"]: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {} = SharedSlice.actions;

export default SharedSlice.reducer;
