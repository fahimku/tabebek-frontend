import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// create performa Apis
export const PerformaCustomers = createAsyncThunk('proformainvoices/PerformaCustomers', async () => {
  let result = await AsyncInstance.get(`search-insuarnce-creditor-company`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const creditCompanyInPerforma = createAsyncThunk('proformainvoices/creditCompanyInPerforma', async (type) => {
  let result = await AsyncInstance.get(`search-insuarnce-company/Creditor`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const insCompanyInPerforma = createAsyncThunk('proformainvoices/insCompanyInPerforma', async (buId) => {
  let result = await AsyncInstance.get(`find-insuarnce/${buId}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetCreatePerformaTable = createAsyncThunk('proformainvoices/GetCreatePerformaTable', async (body) => {
  let result = await AsyncInstance.post(`insurance-company-performa-list`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const creditNoteExport = createAsyncThunk('proformainvoices/creditNoteExport', async (body) => {
  let result = await AsyncInstance.post(`credit-note-export`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const receiptExport = createAsyncThunk('proformainvoices/receiptExport', async (body) => {
  let result = await AsyncInstance.post(`receipt-export`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPerformaInvoice = createAsyncThunk('proformainvoices/AddPerformaInvoice', async (body) => {
  let result = await apiInstance
    .post(`create-performa-invoice`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

// performa invoice

export const GetPerformaInvoices = createAsyncThunk('proformainvoices/GetPerformaInvoices', async (body) => {
  let result = await apiInstance
    .post(`performa-invoices`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetDoctorStaff = createAsyncThunk('proformainvoices/GetDoctorStaff', async (body) => {
  let result = await AsyncInstance.post(`performa-invoices`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchPractitioners = createAsyncThunk('proformainvoices/GetBranchPractitioners', async () => {
  let result = await AsyncInstance.post(`business-unit-staff`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPerformaInvoicesOrServices = createAsyncThunk(
  'proformainvoices/GetPerformaInvoicesOrServices',
  async (body) => {
    let result = await AsyncInstance.post(`performa-invoice-list`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const CreatePerformaTaxInvoice = createAsyncThunk('proformainvoices/CreatePerformaTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`create-tax-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewPerformaTaxInvoice = createAsyncThunk('proformainvoices/ViewPerformaTaxInvoice', async (id) => {
  let result = await apiInstance
    .get(`appear-insurance-credit-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const FindPatient = createAsyncThunk('proformainvoices/FindPatient', async (body) => {
  let result = await AsyncInstance.get(`find-patient?search=${body?.search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PerformaCalcApi = createAsyncThunk('proformainvoices/PerformaCalcApi', async (body) => {
  let result = await apiInstance
    .post(`performa-invoice-calculation`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PerformaExport = createAsyncThunk('proformainvoices/PerformaExport', async (body) => {
  let result = await apiInstance
    .post(`performa-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
