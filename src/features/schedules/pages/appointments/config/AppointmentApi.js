import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../../../config/AsyncAxiosInstance';
import apiInstance from '../../../../../config/AxiosInstance';

export const GetBusinessUnitStaff = createAsyncThunk('appointment/GetBusinessUnitStaff', async (body) => {
  let result = await AsyncInstance.post(`business-unit-staff`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPractitioner = createAsyncThunk('appointment/GetPractitioner', async (body) => {
  let result = await apiInstance
    .post(`appointment-practitioner-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AptSpecialities = createAsyncThunk('appointment/AptSpecialities', async (date) => {
  let result = await AsyncInstance.get(`appointment-common-api/${date}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetAptPractitioners = createAsyncThunk('appointment/GetAptPractitioners', async (body) => {
  let result = await AsyncInstance.post(`appointment-practitioner-filter`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetCreateAptStaff = createAsyncThunk('appointment/GetCreateAptStaff', async (body) => {
  let result = await AsyncInstance.post(`appointment-practitioner-filter`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetAppointmentType = createAsyncThunk('appointment/GetAppointmentType', async () => {
  let result = await apiInstance
    .get(`general-common-setting/appointment_type`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetStaffTimeSlot = createAsyncThunk('appointment/GetStaffTimeSlot', async (body) => {
  let result = await AsyncInstance.post(`staff-time-slot`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchPatient = createAsyncThunk('appointment/SearchPatient', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateAppointment = createAsyncThunk('appointment/CreateAppointment', async (body) => {
  let result = await apiInstance
    .post(`create-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateAppointment = createAsyncThunk('appointment/UpdateAppointment', async (body) => {
  let result = await apiInstance
    .post(`update-appointment/${body.id}`, body.appointmentObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleAppointment = createAsyncThunk('appointment/ViewSingleAppointment', async (id) => {
  let result = await apiInstance
    .get(`view-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteAppointment = createAsyncThunk('appointment/DeleteAppointment', async (body) => {
  let result = await apiInstance
    .post(`delete-appointment/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AppointmentStatus = createAsyncThunk('appointment/AppointmentStatus', async (body) => {
  const { id, appointment_status } = body;
  const aptStatus = {
    appointment_status: appointment_status,
  };
  let result = await apiInstance
    .post(`appointment-status-change/${id}`, aptStatus)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const AppointmentDeleteReason = createAsyncThunk('appointment/AppointmentDeleteReason', async (body) => {
  let result = await apiInstance
    .get(`general-common-setting/appointment_delete_reason`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AppointmentConsCharges = createAsyncThunk('appointment/AppointmentConsCharges', async (body) => {
  let result = await apiInstance
    .post(`appointment-consultation-charges`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BillServicePackages = createAsyncThunk('appointment/BillServicePackages', async (body) => {
  let result = await apiInstance
    .post(`appointment-package-service-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BillAssignedServicePackages = createAsyncThunk('appointment/BillAssignedServicePackages', async (body) => {
  let result = await apiInstance
    .post(`assigend-service-package-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleBillingPackageServices = createAsyncThunk(
  'appointment/SingleBillingPackageServices',
  async (body) => {
    let result = await apiInstance
      .post(`appointment-package-services`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetICDCode = createAsyncThunk('appointment/GetICDCode', async (text) => {
  let result = await AsyncInstance.get(`search-icd-code/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientInsurancePolicy = createAsyncThunk('appointment/PatientInsurancePolicy', async (body) => {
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

export const GetCodeAndComplaints = createAsyncThunk('appointment/GetCodeAndComplaints', async (id) => {
  let result = await AsyncInstance.get(`appointment-chief-complaint-and-diagnos/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPaidByCreditCompany = createAsyncThunk('appointment/GetPaidByCreditCompany', async () => {
  let result = await AsyncInstance.get(`get-paid-by-creidt-company`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAptInvoices = createAsyncThunk('appointment/GetAptInvoices', async (body) => {
  let result = await AsyncInstance.post(`patient-invoice-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAptBills = createAsyncThunk('appointment/GetAptBills', async (body) => {
  let result = await AsyncInstance.post(`patient-receipt`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientUsedServices = createAsyncThunk('appointment/GetPatientUsedServices', async (id) => {
  let result = await apiInstance
    .get(`appointment-service-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AptInfo = createAsyncThunk('appointment/AptInfo', async (body) => {
  let result = await AsyncInstance.post(`appointment-information`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const WaseelInsurance = createAsyncThunk('appointment/WaseelInsurance', async () => {
  let result = await AsyncInstance.get(`waseel-insurance`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DepartmentList = createAsyncThunk('appointment/DepartmentList', async (body) => {
  let result = await AsyncInstance.post(`department-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CheckEligibility = createAsyncThunk('appointment/CheckEligibility', async (body) => {
  let result = await apiInstance
    .post(`eligibility-check`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchAppointment = createAsyncThunk('appointment/SearchAppointment', async (body) => {
  let result = await AsyncInstance.post(`search-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AptDoctors = createAsyncThunk(
  'appointment/AptDoctors',
  async () =>
    await AsyncInstance.post(`business-unit-staff`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AptPatients = createAsyncThunk(
  'appointment/AptPatients',
  async (body) =>
    await AsyncInstance.post(`search-patient`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

// appt consent forms
export const AptconsentForms = createAsyncThunk(
  'appointment/AptconsentForms',
  async (body) =>
    await AsyncInstance.post(`service-consent-form`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const SingleAptConsentForms = createAsyncThunk('appointment/SingleAptConsentForms', async (hash_id) => {
  return await AsyncInstance.get(`view-hash-consent-form?key=${hash_id}`)
    .then((response) => response)
    .catch((error) => error.response);
});

export const SaveSignatureConsent = createAsyncThunk('appointment/SaveSignatureConsent', async (body) => {
  return await apiInstance
    .post(`save-patient-consent-form`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const SendConsentMailSms = createAsyncThunk('appointment/SendConsentMailSms', async (body) => {
  return await apiInstance
    .post(`send-consent-form`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const GetDocBreakTime = createAsyncThunk('appointment/GetDocBreakTime', async (body) => {
  return await apiInstance
    .post(`user-temp-break`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const AddDocBreakTime = createAsyncThunk('appointment/AddDocBreakTime', async (body) => {
  return await apiInstance
    .post(`add-user-temp-break`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const UpdateBreakTime = createAsyncThunk('appointment/UpdateBreakTime', async (body) => {
  return await apiInstance
    .post(`update-user-temp-break/${body?.id}`, body?.obj)
    .then((response) => response)
    .catch((error) => error.response);
});

export const DeleteDocBreakTime = createAsyncThunk('appointment/DeleteDocBreakTime', async (id) => {
  return await apiInstance
    .get(`delete-user-temp-break/${id}`)
    .then((response) => response)
    .catch((error) => error.response);
});
