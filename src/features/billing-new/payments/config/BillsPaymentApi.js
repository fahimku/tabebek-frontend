import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetSingeSOPayment = createAsyncThunk('billspayment/GetSingeSOPayment', async (id) => {
  let result = await apiInstance
    .get(`create-so-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetDraftSOPayment = createAsyncThunk('billspayment/GetDraftSOPayment', async (id) => {
  let result = await AsyncInstance.get(`view-draft-so-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentDraft = createAsyncThunk('billspayment/ServiceOrderPaymentDraft', async (body) => {
  let result = await AsyncInstance.post(`draft-so-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentView = createAsyncThunk('billspayment/ServiceOrderPaymentView', async (id) => {
  let result = await apiInstance
    .get(`view-approve-so-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderDirectPayment = createAsyncThunk('billspayment/ServiceOrderDirectPayment', async (body) => {
  let result = await AsyncInstance.post(`create-so-advance-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentUpdateDraft = createAsyncThunk(
  'billspayment/ServiceOrderPaymentUpdateDraft',
  async (body) => {
    let result = await AsyncInstance.post(`update-so-receipt/${body?.id}`, body?.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const ServiceOrderPaymentApprove = createAsyncThunk('billspayment/ServiceOrderPaymentApprove', async (body) => {
  let result = await AsyncInstance.post(`approve-so-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentCancel = createAsyncThunk('billspayment/ServiceOrderPaymentCancel', async (body) => {
  let result = await apiInstance
    .post(`cancel-service-order-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ServiceOrderPaymentDelete = createAsyncThunk('billspayment/ServiceOrderPaymentDelete', async (body) => {
  let result = await apiInstance
    .post(`delete-so-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchPaymentModes = createAsyncThunk('billspayment/BranchPaymentModes', async (id) => {
  let result = await AsyncInstance.get(`branch-payment-mode/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaymentChartAccounts = createAsyncThunk('billspayment/GetPaymentChartAccounts', async () => {
  let result = await AsyncInstance.get(`payent-child-chart-account`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaymentChildChartAccounts = createAsyncThunk('billspayment/GetPaymentChildChartAccounts', async () => {
  let result = await AsyncInstance.get(`accounts-receivable-child-chart-account`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const PaymentTypePayCancel = createAsyncThunk('billspayment/PaymentTypePayCancel', async (body) => {
  let result = await AsyncInstance.post(`cancel-pay-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetServiceOrderPaymentHistory = createAsyncThunk(
  'billspayment/GetServiceOrderPaymentHistory',
  async (id) => {
    let result = await apiInstance
      .get(`service-order-payment-history/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const PaymentCustomers = createAsyncThunk('billspayment/PaymentCustomers', async () => {
  let result = await AsyncInstance.get(`search-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PaymentPatients = createAsyncThunk('billspayment/PaymentPatients', async (query) => {
  let result = await AsyncInstance.get(`find-patient?search=${query}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PaymentPendingInvoices = createAsyncThunk('billspayment/PaymentPendingInvoices', async (body) => {
  let result = await AsyncInstance.post(`pending-invoice-bill`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftSimplePayment = createAsyncThunk('billspayment/DraftSimplePayment', async (body) => {
  let result = await AsyncInstance.post(`draft-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleSimplePayment = createAsyncThunk('billspayment/GetSingleSimplePayment', async (id) => {
  let result = await AsyncInstance.get(`appear-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateSimpleDraftPayment = createAsyncThunk('billspayment/UpdateSimpleDraftPayment', async (body) => {
  let result = await AsyncInstance.post(`rephrase-receipt/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveSimpleDraftPayment = createAsyncThunk('billspayment/ApproveSimpleDraftPayment', async (body) => {
  let result = await AsyncInstance.post(`approve-receipt/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAdvancePayments = createAsyncThunk('billspayment/GetAdvancePayments', async (body) => {
  let result = await AsyncInstance.post(`unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetRefundPayments = createAsyncThunk('billspayment/GetRefundPayments', async (id) => {
  let result = await AsyncInstance.get(`patient-advance-entry/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RefundDraftPayment = createAsyncThunk('billspayment/RefundDraftPayment', async (body) => {
  let result = await apiInstance
    .post(`draft-pay-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetDraftRefundPayment = createAsyncThunk('billspayment/GetDraftRefundPayment', async (id) => {
  let result = await AsyncInstance.get(`appear-pay-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RefundDraftUpdatePayment = createAsyncThunk('billspayment/RefundDraftUpdatePayment', async (body) => {
  let result = await apiInstance
    .post(`update-pay-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RefundDraftApprovePayment = createAsyncThunk('billspayment/RefundDraftApprovePayment', async (body) => {
  let result = await apiInstance
    .post(`approve-pay-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientAdvancePayments = createAsyncThunk('billspayment/GetPatientAdvancePayments', async (body) => {
  let result = await AsyncInstance.post(`so-unallocate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PaymentDateTime = createAsyncThunk('billspayment/PaymentDateTime', async (body) => {
  let result = await AsyncInstance.post(`rec-date-time/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewPayment = createAsyncThunk('billspayment/ViewPayment', async (id) => {
  let result = await apiInstance
    .get(`view-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewApprovePayReceipt = createAsyncThunk('billspayment/ViewApprovePayReceipt', async (id) => {
  let result = await apiInstance
    .get(`view-approve-pay-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PaymentDataFromInvSection = createAsyncThunk('billspayment/PaymentDataFromInvSection', async (id) => {
  let result = await apiInstance
    .get(`create-inv-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateDraftInvPayment = createAsyncThunk('billspayment/CreateDraftInvPayment', async (body) => {
  let result = await AsyncInstance.post(`draft-inv-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewDraftInvPayment = createAsyncThunk('billspayment/ViewDraftInvPayment', async (id) => {
  let result = await AsyncInstance.get(`view-draft-inv-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDraftInvPayment = createAsyncThunk('billspayment/UpdateDraftInvPayment', async (body) => {
  let result = await AsyncInstance.post(`update-draft-inv-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveDraftInvPayment = createAsyncThunk('billspayment/ApproveDraftInvPayment', async (body) => {
  let result = await AsyncInstance.post(`approve-draft-inv-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CancelReceipt = createAsyncThunk('billspayment/CancelReceipt', async (body) => {
  let result = await apiInstance
    .post(`cancel-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateInvAdvanceReceipt = createAsyncThunk('billspayment/CreateInvAdvanceReceipt', async (body) => {
  let result = await apiInstance
    .post(`create-inv-advance-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AmendReceipt = createAsyncThunk('billspayment/AmendReceipt', async (body) => {
  let result = await apiInstance
    .post(`amend-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetpaymentAccs = createAsyncThunk('billspayment/GetpaymentAccs', async (search = '') => {
  let result = await AsyncInstance.get(`search-chart-account?search=${search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePayReceipt = createAsyncThunk('billspayment/DeletePayReceipt', async (body) => {
  let result = await AsyncInstance.post(`delete-pay-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
