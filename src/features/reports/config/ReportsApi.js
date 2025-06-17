import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../config/AsyncAxiosInstance';
import { baseUrl } from '../../../config/baseUrl';
import apiInstance from 'src/config/AxiosInstance';

const downloadFile = (blob, name) => {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `${name}.xlsx`);
  document.body.appendChild(link);
  link.click();
  link.parentNode.removeChild(link);
};

const config = {
  Accept: 'application/json, text/plain, */*',
  'Content-Type': 'application/json',
  Authorization: 'Bearer ' + localStorage.getItem('bearerToken'),
};

// approval summary
export const GetApprovalSummary = createAsyncThunk(
  'reports/GetApprovalSummary',
  async (body) =>
    await AsyncInstance.post(`approval-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// Daily Cash Summary
export const GetDailyCashSummary = createAsyncThunk('reports/GetDailyCashSummary', async (body) => {
  let result = await apiInstance
    .post(`cash-collection-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Package Summary
export const GetPackageSummary = createAsyncThunk('reports/GetPackageSummary', async (body) => {
  let result = await apiInstance
    .post(`so-package-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// package-assignment
export const GetPackageAssignment = createAsyncThunk(
  'reports/GetPackageAssignment',
  async (body) =>
    await AsyncInstance.post(`package-assignment`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// package-assignment
export const GetPackageRefundSummary = createAsyncThunk(
  'reports/GetPackageRefundSummary',
  async (body) =>
    await AsyncInstance.post(`refund-package-assignment`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ExportPackageAssignment = createAsyncThunk(
  'reports/ExportPackageAssignment',
  async (body) =>
    await apiInstance
      .post(`package-assignment`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// credit company summary
export const GetCreditCompanySummary = createAsyncThunk(
  'reports/GetCreditCompanySummary',
  async (body) =>
    await AsyncInstance.post(`credit-company-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// scheduled booked sumamry report
export const GetScheduledBookedSummary = createAsyncThunk(
  'reports/GetScheduledBookedSummary',
  async (body) =>
    await AsyncInstance.post(`scheduled-booked-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// appointment sumamry report
export const GetAppointmentSummary = createAsyncThunk(
  'reports/GetAppointmentSummary',
  async (body) =>
    await AsyncInstance.post(`appointment-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// daily-appointment report
export const AppointmentCancellationData = createAsyncThunk('reports/AppointmentCancellationData', async (body) => {
  let result = await apiInstance
    .post(`daily-appointment-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// myo-appointment report
export const AllAppointmentsData = createAsyncThunk('reports/AllAppointmentsData', async (body) => {
  let result = await apiInstance
    .post(`all-appointment-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AppointmentAnalyticsReportData = createAsyncThunk('reports/AppointmentAnalyticsReport', async (body) => {
  let result = await apiInstance
    .post(`appointment-analytics-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// patients analysis sumamry report
export const GetPatientAnalysisSummary = createAsyncThunk(
  'reports/GetPatientAnalysisSummary',
  async (body) =>
    await AsyncInstance.post(`patients-analysis-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetPatientReferrals = createAsyncThunk(
  'reports/GetPatientReferrals',
  async () =>
    await AsyncInstance.get('filter-referral-setting')
      .then((response) => response)
      .catch((error) => error.response)
);

// Insurance company reports
// Tawniya insurance company

export const GetTawniyaSummary = createAsyncThunk('reports/GetTawniyaSummary', async (body) => {
  let result = await apiInstance
    .post(`tawuniya-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const GetExternalReferral = createAsyncThunk('reports/GetExternalReferral', async (body) => {
  let result = await apiInstance
    .post(`referral-setting-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetReceiptPaymentSummary = createAsyncThunk('reports/GetReceiptPaymentSummary', async (body) => {
  let result = await apiInstance
    .post(`payment-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const GetInvoiceSummary = createAsyncThunk('reports/GetInvoiceSummary', async (body) => {
  let result = await apiInstance
    .post(`so-invoice-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Bupa insurance company
export const GetBupaSummary = createAsyncThunk('reports/GetBupaSummary', async (body) => {
  let result = await apiInstance
    .post(`bupa-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Al Etihad insurance company
export const GetAlEtihadSummary = createAsyncThunk('reports/GetAlEtihadSummary', async (body) => {
  let result = await apiInstance
    .post(`al-etihad-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Medgulf insurance company
export const GetMedgulfSummary = createAsyncThunk('reports/GetMedgulfSummary', async (body) => {
  let result = await apiInstance
    .post(`medgulf-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Malath insurance company
export const GetMalathSummary = createAsyncThunk('reports/GetMalathSummary', async (body) => {
  let result = await apiInstance
    .post(`malath-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// TCS insurance sumamry report
export const GetTcsSummary = createAsyncThunk('reports/GetTcsSummary', async (body) => {
  let result = await AsyncInstance.post(`tcs-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
// Next care health sumamry report
export const GetNextCareHealthSummary = createAsyncThunk('reports/GetNextCareHealthSummary', async (body) => {
  let result = await apiInstance
    .post(`nextcare-health-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// AXA insurance sumamry report
export const GetAxaSummary = createAsyncThunk('reports/GetAxaSummary', async (body) => {
  let result = await apiInstance
    .post(`axa-insurance-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Daily cash summary
// daily sale sumamry report
export const GetDailySaleCashSummary = createAsyncThunk(
  'reports/GetDailySaleCashSummary',
  async (body) =>
    await AsyncInstance.post(`daily-sale-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// aging sumamry
export const GetAgingSummary = createAsyncThunk('reports/GetAgingSummary', async (body) => {
  let result = await apiInstance
    .post(`ageign-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// Insurance Report
export const GetInsuranceReport = createAsyncThunk('reports/GetInsuranceReport', async (body) => {
  let result = await apiInstance
    .post(`insurance-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// invoice service sale sumamry
export const GetInvoiceServiceSaleSummary = createAsyncThunk('reports/GetInvoiceServiceSaleSummary', async (body) => {
  let result = await apiInstance
    .post(`invoice-service-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchUsedServices = createAsyncThunk(
  'reports/SearchUsedServices',
  async (body) =>
    await AsyncInstance.post(`search-used-service`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetPatientDataBySearch = createAsyncThunk('reports/GetPatientDataBySearch', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// aging sumamry
export const GetInvoiceSaleSummary = createAsyncThunk(
  'reports/GetInvoiceSaleSummary',
  async (body) =>
    await AsyncInstance.post(`invoice-sale-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// daily insurance sumamry report
export const GetDailySaleInsuranceSummary = createAsyncThunk(
  'reports/GetDailySaleInsuranceSummary',
  async (body) =>
    await AsyncInstance.post(`daily-insurance-sale-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// report incentive
export const GetIncentiveReport = createAsyncThunk(
  'reports/GetIncentiveReport',
  async (body) =>
    await AsyncInstance.post(`doctor-scheduled-incentive-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// report invoice discount
export const GetDiscountReport = createAsyncThunk('reports/GetDiscountReport', async (body) => {
  let result = await apiInstance
    .post(`invoice-discount-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// report common sales
export const GetSalesReport = createAsyncThunk(
  'reports/GetSalesReport',
  async (body) =>
    await AsyncInstance.post(`common-sale-sumamry-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetExcelSalesReport = createAsyncThunk('reports/GetExcelSalesReport', async (body) => {
  let result = await apiInstance
    .post(`common-sale-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// report monthly sales
export const GetMonthlySalesReport = createAsyncThunk('reports/GetMonthlySalesReport', async (body) => {
  let result = await apiInstance
    .post(`monthly-sale-sumamry-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// report practioner sale
export const GetPractionerSaleReport = createAsyncThunk(
  'reports/GetPractionerSaleReport',
  async (body) =>
    await AsyncInstance.post(`practitioner-sale-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// report patient cilnic note
export const GetPatientClinicReport = createAsyncThunk(
  'reports/GetPatientClinicReport',
  async (body) =>
    await AsyncInstance.post(`patient-clinical-note-report`, body)
      // await AsyncInstance.post(`clinical-note-created`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetPatientClinicalExcel = createAsyncThunk(
  'reports/GetPatientClinicalExcel',
  async (body) =>
    await AsyncInstance.post(`patient-clinical-note-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetReportStaff = createAsyncThunk('reports/GetReportStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetReportStaffSp = createAsyncThunk('reports/GetReportStaffSp', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// report approval sale
export const GetApprovalSaleReport = createAsyncThunk(
  'reports/GetApprovalSaleReport',
  async (body) =>
    await AsyncInstance.post(`approval-sale-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// business unit speciality sub speciality staff
export const GetBuSpSubSpAndStaff = createAsyncThunk(
  'reports/GetBuSpSubSpAndStaff',
  async (id) =>
    await AsyncInstance.get(`business-unit-speciality-sub-speciality-staff/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

// report business unit
export const GetReportBUApi = createAsyncThunk(
  'reports/GetReportBUApi',
  async (id) =>
    await AsyncInstance.get(`user-business-unit/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetDoctorsBUApi = createAsyncThunk(
  'reports/GetDoctorsBUApi',
  async (id) =>
    await AsyncInstance.get(`business-unit-practitioner/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetPaymentsBUApi = createAsyncThunk(
  'reports/GetPaymentsBUApi',
  async (id) =>
    await AsyncInstance.get(`branch-payment-mode/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

// business unit insuarnce credit companies
export const GetReportBUInsurance = createAsyncThunk(
  'reports/GetReportBUInsurance',
  async (id) =>
    await AsyncInstance.get(`business-unit-insuarnce-credit-company/${id}/Insurance`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetReportBUCredit = createAsyncThunk(
  'reports/GetReportBUCredit',
  async (id) =>
    await AsyncInstance.get(`business-unit-insuarnce-credit-company/${id}/Creditor`)
      .then((response) => response)
      .catch((error) => error.response)
);

// multi insuarnce policy
export const GetReportMultiInsurancePolicy = createAsyncThunk(
  'reports/GetReportMultiInsurancePolicy',
  async (body) =>
    await AsyncInstance.post(`multi-insuarnce-policy`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// patient referral
export const GetPatientReferralsRpt = createAsyncThunk('reports/GetPatientReferralsRpt', async (body) => {
  let result = await apiInstance
    .post(`appt-referral-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const patientRegistrationFileReport = createAsyncThunk(
  'reports/patientRegistrationFileReport',
  async (body) =>
    await AsyncInstance.post(`patient-registration-file-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetPatientBalanceReport = createAsyncThunk('reports/GetPatientBalanceReport', async (body) => {
  let result = await apiInstance
    .post(`patient-balance-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetPatientDCBalance2Report = createAsyncThunk('reports/GetPatientDCBalance2Report', async (body) => {
  let result = await apiInstance
    .post(`patient-creidt-debit-balance-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetPatientPendingInvReport = createAsyncThunk(
  'reports/GetPatientPendingInvReport',
  async (body) =>
    await AsyncInstance.post(`patient-pending-inv-report`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const getPatientRegistrationFileExport = createAsyncThunk(
  'reports/getPatientRegistrationFileExport',
  async (body) => {
    let result = await AsyncInstance.post(`patient-registration-file-export`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const getPatientsStatusReport = createAsyncThunk('reports/getPatientsStatusReport', async (body) => {
  let result = await apiInstance
    .post(`patients-status-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const getCreatedApprovedList = createAsyncThunk(
  'reports/getCreatedApprovedList',
  async (body) =>
    await AsyncInstance.post(`created-approved-list`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const getPatientRegisterUser = createAsyncThunk('reports/getPatientRegisterUser', async (id) => {
  let result = await AsyncInstance.get(`patient-register-user`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
// receptionist users
export const GetReportReceptionistUsers = createAsyncThunk(
  'reports/GetReportReceptionistUsers',
  async (id) =>
    await AsyncInstance.get(`receptionist-users/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

// exports pdf / excel

export const ExportApprovalSummary = createAsyncThunk('reports/ExportApprovalSummary', async (body) => {
  fetch(`${baseUrl}export-approval-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'approvalSummary');
    });
});

export const ExportCashCollectionSummary = createAsyncThunk('reports/ExportCashCollectionSummary', async (body) => {
  fetch(`${baseUrl}cash-collection-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'CashCollectionSummary');
    });
});

export const ExportPackageSummary = createAsyncThunk('reports/ExportPackageSummary', async (body) => {
  fetch(`${baseUrl}export-package-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'PackageSummary');
    });
});

export const ExportCreditCompanySummary = createAsyncThunk('reports/ExportCreditCompanySummary', async (body) => {
  fetch(`${baseUrl}credit-company-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'CreditCompanySummary');
    });
});

export const ExportScheduledBookedSummary = createAsyncThunk('reports/ExportScheduledBookedSummary', async (body) => {
  fetch(`${baseUrl}scheduled-booked-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'ScheduledBookedSummary');
    });
});

export const ExportAppointmentSummary = createAsyncThunk('reports/ExportAppointmentSummary', async (body) => {
  fetch(`${baseUrl}appointment-sumamry-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'AppointmentSummary');
    });
});

export const ExportPatientAnalysisSummary = createAsyncThunk('reports/ExportPatientAnalysisSummary', async (body) => {
  fetch(`${baseUrl}patient-analysis-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'PatientAnalysisSummary');
    });
});

export const ExportInsuranceSummary = createAsyncThunk('reports/ExportInsuranceSummary', async (body) => {
  fetch(`${baseUrl}insurance-company-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      console.log(blob);
      downloadFile(blob, 'InsuranceSummary');
    });
});

export const ExportdailySaleSummary = createAsyncThunk('reports/ExportdailySaleSummary', async (body) => {
  fetch(`${baseUrl}daily-sale-report-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'dailySaleSummary');
    });
});

export const ExportAgingSummary = createAsyncThunk('reports/ExportAgingSummary', async (body) => {
  fetch(`${baseUrl}ageign-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'AgingSummary');
    });
});

export const ExportInvoiceServiceSaleSummary = createAsyncThunk(
  'reports/ExportInvoiceServiceSaleSummary',
  async (body) => {
    fetch(`${baseUrl}invoice-service-file`, {
      method: 'POST',
      headers: config,
      body: JSON.stringify(body),
    })
      .then((response) => response.blob())
      .then((blob) => {
        downloadFile(blob, 'InvoiceServiceSaleSummary');
      });
  }
);

export const ExportInvoiceSaleSummary = createAsyncThunk('reports/ExportInvoiceSaleSummary', async (body) => {
  fetch(`${baseUrl}invoice-sale-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'InvoiceSaleSummary');
    });
});

export const ExportincentiveSummary = createAsyncThunk('reports/ExportincentiveSummary', async (body) => {
  fetch(`${baseUrl}doctor-scheduled-incentive-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'incentiveSummary');
    });
});

export const ExportDiscountSummary = createAsyncThunk('reports/ExportDiscountSummary', async (body) => {
  fetch(`${baseUrl}invoice-discount-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'DiscountSummary');
    });
});

export const ExportSalesSummary = createAsyncThunk('reports/ExportSalesSummary', async (body) => {
  fetch(`${baseUrl}common-sale-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'SalesSummary');
    });
});

export const ExportPractitionerSaleSummary = createAsyncThunk('reports/ExportPractitionerSaleSummary', async (body) => {
  fetch(`${baseUrl}practitioner-sale-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'PractitionerSaleSummary');
    });
});

export const ExportPatientClinicNoteSummary = createAsyncThunk(
  'reports/ExportPatientClinicNoteSummary',
  async (body) => {
    fetch(`${baseUrl}patient-clinic-note-file`, {
      method: 'POST',
      headers: config,
      body: JSON.stringify(body),
    })
      .then((response) => response.blob())
      .then((blob) => {
        downloadFile(blob, 'PatientClinicNoteSummary');
      });
  }
);

export const ExportApprovalSaleSummary = createAsyncThunk('reports/ExportApprovalSaleSummary', async (body) => {
  fetch(`${baseUrl}approval-sale-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'ApprovalSaleSummary');
    });
});

export const ExportMonthlySalesSummary = createAsyncThunk('reports/ExportMonthlySalesSummary', async (body) => {
  fetch(`${baseUrl}monthly-sale-file`, {
    method: 'POST',
    headers: config,
    body: JSON.stringify(body),
  })
    .then((response) => response.blob())
    .then((blob) => {
      downloadFile(blob, 'MonthlySalesSummary');
    });
});

// Practitioner Appointment Clinic Summary
export const GetDoctorApptClinicReport = createAsyncThunk('reports/GetDoctorApptClinicReport', async (body) => {
  let result = await apiInstance
    .post(`doctor-clinic-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// Booked And White Hours Report
export const GetDoctorScheduledReport = createAsyncThunk('reports/GetDoctorScheduledReport', async (body) => {
  let result = await apiInstance
    .post(`doctor-scheduled-report`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetDoctorScheduledDrillDownReport = createAsyncThunk(
  'reports/GetDoctorScheduledDrillDownReport',
  async (body) => {
    let result = await apiInstance
      .post(`doctor-scheduled-drill-down-report`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);
