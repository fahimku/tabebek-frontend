import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// invoice Apis

export const GetServiceOrderInvData = createAsyncThunk('cashInvoice/GetServiceOrderInvData', async (body) => {
  var url = body?.secType === 'So Return' ? 'so-return-service' : 'so-inv-create';
  let result = await apiInstance
    .get(`/${url}/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateCashInvoice = createAsyncThunk('cashInvoice/CreateCashInvoice', async (body) => {
  let result = await AsyncInstance.post(`/create-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDraftCashInvoice = createAsyncThunk('cashInvoice/UpdateDraftCashInvoice', async (body) => {
  let result = await AsyncInstance.post(`/rephrase-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveDraftCashInvoice = createAsyncThunk('cashInvoice/ApproveDraftCashInvoice', async (body) => {
  let result = await AsyncInstance.post(`/approve-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AppearDraftInv = createAsyncThunk('cashInvoice/AppearDraftInv', async (id) => {
  let result = await AsyncInstance.get(`appear-cash-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewInvoice = createAsyncThunk('cashInvoice/ViewInvoice', async (id) => {
  let result = await AsyncInstance.get(`view-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveInvPdf = createAsyncThunk('billing/ApproveInvPdf', async (id) => {
  let result = await AsyncInstance.get(`print-branch-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCIAdvancePayments = createAsyncThunk('cashInvoice/GetCIAdvancePayments', async (body) => {
  let result = await AsyncInstance.post(`unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvDeliveryNotesItems = createAsyncThunk('cashInvoice/InvDeliveryNotesItems', async (body) => {
  let result = await apiInstance
    .post(`appt-inv-create`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaymentConnections = createAsyncThunk('cashInvoice/GetPaymentConnections', async (id) => {
  let result = await apiInstance
    .get(`inv-payment-connection/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvAdvanceUnlink = createAsyncThunk('cashInvoice/InvAdvanceUnlink', async (body) => {
  let result = await apiInstance
    .post(`inv-advance-unlink`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvPaymentUnlink = createAsyncThunk('cashInvoice/InvPaymentUnlink', async (body) => {
  let result = await apiInstance
    .post(`inv-payment-unlink`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvConnections = createAsyncThunk('cashInvoice/GetInvConnections', async (id) => {
  let result = await apiInstance
    .get(`invoice-connection/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CancelInvoice = createAsyncThunk('cashInvoice/CancelInvoice', async (body) => {
  let result = await apiInstance
    .post(`cancel-invoice/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const downloadZatcaFile = createAsyncThunk('cashInvoice/downloadZatcaFile', async (id) => {
  let result = await apiInstance
    .post(`zatca-xml-download`, {
      icv_id: id,
    })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveCreditNotePdf = createAsyncThunk('billing/ApproveCreditNotePdf', async (id) => {
  let result = await AsyncInstance.get(`print-branch-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvBranchWarehouse = createAsyncThunk('cashInvoice/GetInvBranchWarehouse', async (id) => {
  let result = await AsyncInstance.get(`branch-warehouse/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetProductValutionMethod = createAsyncThunk('cashInvoice/GetProductValutionMethod', async (body) => {
  let result = await AsyncInstance.post(`product-valuation-method`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// invoice prints apis
export const InvoiceDraftPrint = createAsyncThunk('cashInvoice/InvoiceDraftPrint', async (body) => {
  let result = await apiInstance
    .post(`billling-draft-inv-print`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvoiceApprovedPrint = createAsyncThunk('cashInvoice/InvoiceDraftPrint', async (body) => {
  let result = await apiInstance
    .post(`billling-approve-inv-print`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
