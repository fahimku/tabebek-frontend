import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const GetNewInvoices = createAsyncThunk('salesInvoice/GetNewInvoices', async (body) => {
  // invoice-list
  let result = await apiInstance
    .post(`invoices`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const invoiceExport = createAsyncThunk('salesInvoice/invoiceExport', async (body) => {
  let result = await apiInstance
    .post(`invoice-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetMultipleInvoices = createAsyncThunk('salesInvoice/GetMultipleInvoices', async (body) => {
  let result = await apiInstance
    .post(`print-multi-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBuUsers = createAsyncThunk('salesInvoice/GetBuUsers', async (id) => {
  let result = await apiInstance
    .get(`business-unit-customer/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetProformaInvoices = createAsyncThunk('salesInvoice/GetProformaInvoices', async (body) => {
  let result = await apiInstance
    .post(`pending-performa-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftTaxInvoice = createAsyncThunk('salesInvoice/DraftTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`draft-tax-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewTaxInvoice = createAsyncThunk('salesInvoice/ViewTaxInvoice', async (id) => {
  let result = await apiInstance
    .get(`view-draft-tax-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateTaxInvoice = createAsyncThunk('salesInvoice/UpdateTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`update-tax-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveTaxInvoice = createAsyncThunk('salesInvoice/ApproveTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`approve-tax-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewApprovedTaxInvoice = createAsyncThunk('salesInvoice/ViewApprovedTaxInvoice', async (id) => {
  let result = await apiInstance
    .get(`view-invoice/${id}`) //view-approve-tax-invoice
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteTaxInvoice = createAsyncThunk('salesInvoice/DeleteTaxInvoice', async (body) => {
  let result = await apiInstance
    .post(`delete-tax-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SalesGlobalServices = createAsyncThunk('salesInvoice/SalesGlobalServices', async (body) => {
  let result = await apiInstance
    .post(`global-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSalesBranchWarehouse = createAsyncThunk('salesInvoice/GetSalesBranchWarehouse', async (id) => {
  let result = await AsyncInstance.get(`branch-warehouse/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
