import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../config/AsyncAxiosInstance';
import apiInstance from '../../../config/AxiosInstance';

// create performa Apis
export const PerformaCustomers = createAsyncThunk('billing/PerformaCustomers', async () => {
  let result = await AsyncInstance.get(`search-insuarnce-creditor-company`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const creditCompaniesInPerforma = createAsyncThunk('billing/creditCompaniesInPerforma', async (type) => {
  let result = await AsyncInstance.get(`search-insuarnce-company/Creditor`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetCreatePerformaTable = createAsyncThunk('billing/GetCreatePerformaTable', async (body) => {
  let result = await AsyncInstance.post(`insurance-company-performa-list`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const creditNoteExport = createAsyncThunk('billing/creditNoteExport', async (body) => {
  let result = await AsyncInstance.post(`credit-note-export`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const receiptExport = createAsyncThunk('billing/receiptExport', async (body) => {
  let result = await AsyncInstance.post(`receipt-export`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPerformaInvoice = createAsyncThunk('billing/AddPerformaInvoice', async (body) => {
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

// service orders Apis

export const GetServiceOrders = createAsyncThunk('billing/GetServiceOrders', async (body) => {
  let result = await AsyncInstance.post(`service-orders`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleBillingAppointment = createAsyncThunk('billing/GetSingleBillingAppointment', async (body) => {
  let result = await AsyncInstance.post(`appointment-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SinglePackageData = createAsyncThunk('billing/SinglePackageData', async (body) => {
  let result = await apiInstance
    .post(`appointment-package-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteServiceOrder = createAsyncThunk('billing/DeleteServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`delete-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateInvoiceInOrder = createAsyncThunk('billing/CreateInvoiceInOrder', async (body) => {
  let result = await apiInstance
    .post(`create-invoice`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// invoice Apis

export const GetSearchInvoicePatient = createAsyncThunk('billing/GetSearchInvoicePatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvoices = createAsyncThunk('billing/GetInvoices', async (body) => {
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

export const GetNewInvoices = createAsyncThunk('billing/GetNewInvoices', async (body) => {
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

export const GetInvoiceServicesList = createAsyncThunk('billing/GetInvoiceServicesList', async (body) => {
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

export const ApproveInvoice = createAsyncThunk('billing/ApproveInvoice', async (body) => {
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

export const CreateSOInvoice = createAsyncThunk('billing/CreateSOInvoice', async (id) => {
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

export const EditInvoiceInDraft = createAsyncThunk('billing/EditInvoiceInDraft', async (body) => {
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

export const SingleInvoiceView = createAsyncThunk('billing/SingleInvoiceView', async (id) => {
  let result = await AsyncInstance.get(`appear-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftPDF = createAsyncThunk('billing/DraftPDF', async (id) => {
  let result = await AsyncInstance.get(`appear-cash-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GenerateInvoicePdf = createAsyncThunk('billing/GenerateInvoicePdf', async (body) => {
  let result = await AsyncInstance.get(`${body?.apiType}/${body?.invoiceid}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GenerateInvoiceWhatsappPdf = createAsyncThunk('billing/GenerateInvoiceWhatsappPdf', async (hashKey) => {
  let result = await AsyncInstance.get(`inv-print?hashkey=${hashKey}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// receipts Apis

export const GetReceipts = createAsyncThunk('billing/GetReceipts', async (body) => {
  let result = await AsyncInstance.post(`receipts`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteReceipt = createAsyncThunk('billing/DeleteReceipt', async (body) => {
  let result = await AsyncInstance.post(`delete-receipt/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateReceiptFromInvoice = createAsyncThunk('billing/CreateReceiptFromInvoice', async (id) => {
  let result = await AsyncInstance.get(`invoice-receipt-create/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// New & Advance Receipts Apis

export const CreateDraftReceipt = createAsyncThunk('billing/CreateDraftReceipt', async (body) => {
  let result = await apiInstance
    .post(`draft-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSearchPatients = createAsyncThunk('billing/GetSearchPatients', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PendingInvoiceBills = createAsyncThunk('billing/PendingInvoiceBills', async (body) => {
  let result = await AsyncInstance.post(`pending-invoice-bill`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AdvanceReceiptSinglePackage = createAsyncThunk('billing/AdvanceReceiptSinglePackage', async (body) => {
  let result = await apiInstance
    .post(`appointment-package-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientBillInsurance = createAsyncThunk('billing/PatientBillInsurance', async (body) => {
  let result = await apiInstance
    .post(`patinet-insuarnce-policy/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// performa invoice

export const GetPerformaInvoices = createAsyncThunk('billing/GetPerformaInvoices', async (body) => {
  let result = await AsyncInstance.post(`performa-invoices`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetDoctorStaff = createAsyncThunk('billing/GetDoctorStaff', async (body) => {
  let result = await AsyncInstance.post(`performa-invoices`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchPractitioners = createAsyncThunk('billing/GetBranchPractitioners', async () => {
  let result = await AsyncInstance.post(`business-unit-staff`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPerformaInvoicesOrServices = createAsyncThunk('billing/GetPerformaInvoicesOrServices', async (body) => {
  let result = await AsyncInstance.post(`performa-invoice-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreatePerformaTaxInvoice = createAsyncThunk('billing/CreatePerformaTaxInvoice', async (body) => {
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

export const ViewPerformaTaxInvoice = createAsyncThunk('billing/ViewPerformaTaxInvoice', async (id) => {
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

export const FindPatient = createAsyncThunk('billing/FindPatient', async (body) => {
  let result = await AsyncInstance.get(`find-patient?search=${body?.search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PerformaCalcApi = createAsyncThunk('billing/PerformaCalcApi', async (body) => {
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

export const PatientCreditNotes = createAsyncThunk('billing/PatientCreditNotes', async (body) => {
  let result = await AsyncInstance.post(`credit-notes`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientCreditNoteInvoices = createAsyncThunk('billing/PatientCreditNoteInvoices', async (id) => {
  let result = await AsyncInstance.get(`patient-credit-note-invoice/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreditNoteFromInvoice = createAsyncThunk('billing/CreditNoteFromInvoice', async (id) => {
  let result = await apiInstance
    .get(`invoice-credit-create/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreditNoteInvoices = createAsyncThunk('billing/CreditNoteInvoices', async (id) => {
  let result = await AsyncInstance.get(`patient-credit-note-invoice-info/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateCreditNote = createAsyncThunk('billing/CreateCreditNote', async (body) => {
  let result = await apiInstance
    .post(`draft-credit-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApproveCreditNote = createAsyncThunk('billing/ApproveCreditNote', async (body) => {
  let result = await apiInstance
    .post(`approbate-credit-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const EditCreditNote = createAsyncThunk('billing/EditCreditNote', async (body) => {
  let result = await apiInstance
    .post(`rephrase-credit-note/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleCreditNote = createAsyncThunk('billing/SingleCreditNote', async (id) => {
  let result = await apiInstance
    .get(`appear-credit-notes/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PrintCreditNote = createAsyncThunk('billing/PrintCreditNote', async (id) => {
  let result = await AsyncInstance.get(`pdf-credit-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteCreditNote = createAsyncThunk('billing/DeleteCreditNote', async (body) => {
  let result = await apiInstance
    .post(`delete-draft-credit-note/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const InvoicePayByCredit = createAsyncThunk('billing/InvoicePayByCredit', async (body) => {
  let result = await apiInstance
    .get(`invoice-bill-pay-credit/${body?.invoice_id}/${body?.credit_company_id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaidByCreditCompany = createAsyncThunk('billing/GetPaidByCreditCompany', async () => {
  let result = await AsyncInstance.get(`get-paid-by-creidt-company`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleReceipt = createAsyncThunk('billing/SingleReceipt', async (id) => {
  let result = await AsyncInstance.get(`appear-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PrintReceipt = createAsyncThunk('billing/PrintReceipt', async (id) => {
  let result = await AsyncInstance.get(`view-receipt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const SoRecPrint = createAsyncThunk('billing/SoRecPrint', async (id) => {
  let result = await AsyncInstance.get(`so-rec-print?hashkey=${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const RecPrint = createAsyncThunk('billing/RecPrint', async (id) => {
  let result = await AsyncInstance.get(`rec-print?hashkey=${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ReceiptDraft = createAsyncThunk('billing/ReceiptDraft', async (body) => {
  let result = await apiInstance
    .post(`rephrase-receipt/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ReceiptApprove = createAsyncThunk('billing/ReceiptApprove', async (body) => {
  let result = await apiInstance
    .post(`approbate-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DraftInvoiceDelete = createAsyncThunk('billing/DraftInvoiceDelete', async (body) => {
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

export const ReceiptCustomers = createAsyncThunk('billing/ReceiptCustomers', async () => {
  let result = await AsyncInstance.get(`invoice-paid-company`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCreateBy = createAsyncThunk('billing/GetCreateBy', async (body) => {
  let result = await AsyncInstance.post(`created-approved-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApprovedBy = createAsyncThunk('billing/GetApprovedBy', async (body) => {
  let result = await AsyncInstance.post(`created-approved-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInsPolicy = createAsyncThunk('billing/GetInsPolicy', async (id) => {
  let result = await apiInstance
    .get(`insuarnce-policy/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
