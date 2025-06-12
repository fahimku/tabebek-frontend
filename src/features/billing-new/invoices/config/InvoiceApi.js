import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const GetSearchInvoicePatient = createAsyncThunk('invoice/GetSearchInvoicePatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const invoiceExport = createAsyncThunk('invoice/invoiceExport', async (body) => {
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

export const GetInvoices = createAsyncThunk('invoice/GetInvoices', async (body) => {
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

export const GetNewInvoices = createAsyncThunk('invoice/GetNewInvoices', async (body) => {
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

export const GetInvoiceServicesList = createAsyncThunk('invoice/GetInvoiceServicesList', async (body) => {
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

export const ApproveInvoice = createAsyncThunk('invoice/ApproveInvoice', async (body) => {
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

export const CreateSOInvoice = createAsyncThunk('invoice/CreateSOInvoice', async (id) => {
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

export const EditInvoiceInDraft = createAsyncThunk('invoice/EditInvoiceInDraft', async (body) => {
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

export const SingleInvoiceView = createAsyncThunk('invoice/SingleInvoiceView', async (id) => {
  let result = await AsyncInstance.get(`appear-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const VerifyInvoice = createAsyncThunk('invoice/VerifyInvoice', async (id) => {
  let result = await apiInstance
    .get(`invoice-verify-status/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftPDF = createAsyncThunk('invoice/DraftPDF', async (id) => {
  let result = await AsyncInstance.get(`appear-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GenerateInvoicePdf = createAsyncThunk('invoice/GenerateInvoicePdf', async (body) => {
  let result = await AsyncInstance.get(`${body?.apiType}/${body?.invoiceid}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftInvoiceDelete = createAsyncThunk('invoice/DraftInvoiceDelete', async (body) => {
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

export const GetMultipleInvoices = createAsyncThunk('invoice/GetMultipleInvoices', async (body) => {
  let result = await AsyncInstance.post(`print-multi-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const MultiInvSubmitToZatca = createAsyncThunk('invoice/MultiInvSubmitToZatca', async (body) => {
  let result = await apiInstance
    .post(`zatca-invoice-multisubmit`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvoiceDateTime = createAsyncThunk('invoice/InvoiceDateTime', async (body) => {
  let result = await apiInstance
    .post(`inv-date-time/${body?.invoice_id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SubmitInvoiceToZatca = createAsyncThunk('invoice/SubmitInvoiceToZatca', async (body) => {
  let result = await apiInstance
    .post(`zatca-invoice-submit`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SubmitCreditNoteToZatca = createAsyncThunk('invoice/SubmitCreditNoteToZatca', async (body) => {
  let result = await apiInstance
    .post(`zatca-credit-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
