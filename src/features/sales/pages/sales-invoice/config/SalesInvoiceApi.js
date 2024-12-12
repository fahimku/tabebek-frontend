import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const GetSearchInvoicePatient = createAsyncThunk('salesInvoice/GetSearchInvoicePatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetSalesBusinessUnit = createAsyncThunk('salesInvoice/GetSalesBusinessUnit', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const invoiceExport = createAsyncThunk('salesInvoice/invoiceExport', async (body) => {
  let result = await AsyncInstance.post(`invoice-export`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvoices = createAsyncThunk('salesInvoice/GetInvoices', async (body) => {
  // invoice-list
  let result = await apiInstance
    .post(`invoice-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetNewInvoices = createAsyncThunk('salesInvoice/GetNewInvoices', async (body) => {
  // invoice-list
  let result = await AsyncInstance.post(`invoices`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvoiceServicesList = createAsyncThunk('salesInvoice/GetInvoiceServicesList', async (body) => {
  // invoice-list
  let result = await AsyncInstance.post(`appointment-package-service-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveInvoice = createAsyncThunk('salesInvoice/ApproveInvoice', async (body) => {
  // invoice-list
  let result = await apiInstance
    .post(`approbate-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateSOInvoice = createAsyncThunk('salesInvoice/CreateSOInvoice', async (id) => {
  let result = await apiInstance
    .get(`create-service-order-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const EditInvoiceInDraft = createAsyncThunk('salesInvoice/EditInvoiceInDraft', async (body) => {
  let result = await apiInstance
    .post(`approve-invoice/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleInvoiceView = createAsyncThunk('salesInvoice/SingleInvoiceView', async (id) => {
  let result = await AsyncInstance.get(`appear-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftPDF = createAsyncThunk('salesInvoice/DraftPDF', async (id) => {
  let result = await AsyncInstance.get(`appear-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GenerateInvoicePdf = createAsyncThunk('salesInvoice/GenerateInvoicePdf', async (body) => {
  let result = await AsyncInstance.get(`${body?.apiType}/${body?.invoiceid}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftInvoiceDelete = createAsyncThunk('salesInvoice/DraftInvoiceDelete', async (body) => {
  let result = await apiInstance
    .post(`delete-draft-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetMultipleInvoices = createAsyncThunk('salesInvoice/GetMultipleInvoices', async (body) => {
  let result = await AsyncInstance.post(`print-multi-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvoiceDateTime = createAsyncThunk('salesInvoice/InvoiceDateTime', async (body) => {
  let result = await apiInstance
    .post(`invoice-time-date`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
