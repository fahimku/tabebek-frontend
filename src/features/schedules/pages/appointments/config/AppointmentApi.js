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
export const printPatientAppointment = createAsyncThunk('appointment/printPatientAppointment', async (body) => {
  let result = await apiInstance
    .post(`print-patient-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const EditPatientNote = createAsyncThunk('appointment/EditPatientNote', async (body) => {
  let result = await apiInstance
    .post(`update-appointment-note/${body?.note_id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const CreatePatientNote = createAsyncThunk('appointment/CreatePatientNote', async (body) => {
  let result = await apiInstance
    .post(`create-appointment-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePatientNote = createAsyncThunk('appointment/DeletePatientNote', async (body) => {
  let result = await apiInstance
    .get(`delete-appointment-note/${body?.note_id}/${body?.appointment_id}`)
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

export const AptSpFromFilter = createAsyncThunk('appointment/AptSpFromFilter', async (date) => {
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
  let result = await apiInstance
    .post(`appointment-practitioner-filter`, body)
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
export const ViewSingleAppointmentPrint = createAsyncThunk('appointment/ViewSingleAppointmentPrint', async (id) => {
  let result = await apiInstance
    .get(`print-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const AppointmentServiceOrder = createAsyncThunk('appointment/AppointmentServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`appointment-service-order`, body)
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

export const CancelAppointment = createAsyncThunk('appointment/CancelAppointment', async (body) => {
  let result = await apiInstance
    .post(`cancel-appointment`, body)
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

export const AppointmentConsCharges = createAsyncThunk('appointment/AppointmentConsCharges', async (id) => {
  let result = await apiInstance
    .get(`appointment-consultation-charges/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptServices = createAsyncThunk('appointment/ApptServices', async (body) => {
  let result = await apiInstance
    .post(`branch-services/${body?.buId}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptPackages = createAsyncThunk('appointment/ApptPackages', async (body) => {
  let result = await apiInstance
    .post(`branch-packages/${body?.buId}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewApptReferral = createAsyncThunk('appointment/ViewApptReferral', async (id) => {
  let result = await apiInstance
    .get(`view-appointment-referral/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const PatientApptSearch = createAsyncThunk('appointment/PatientApptSearch', async (body) => {
  let result = await apiInstance
    .post(`patient-appt-search`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const CalendarReferralPatient = createAsyncThunk('appointments/CalendarReferralPatient', async (body) => {
  let result = await AsyncInstance.get(`find-patient?search=${body?.text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ApptAssignedServices = createAsyncThunk('appointment/ApptAssignedServices', async (body) => {
  let result = await apiInstance
    .post(`practitioner-assign-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptAssignedPackages = createAsyncThunk('appointment/ApptAssignedPackages', async (body) => {
  let result = await apiInstance
    .post(`practitioner-assign-packages`, body)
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
      .post(`branch-package-services`, body)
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
  let result = await AsyncInstance.post(`appointments`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const loadingAppts = createAsyncThunk('appointment/loadingAppts', async (body) => {
  let result = await AsyncInstance.post(`appointments`, body)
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

export const MultiApptStatus = createAsyncThunk('appointment/MultiApptStatus', async (body) => {
  return await apiInstance
    .post(`multi-appointment-status`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const GetBulkAptsServices = createAsyncThunk('appointment/GetBulkAptsServices', async (body) => {
  let result = await AsyncInstance.post(`pending-bulk`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// referrals
export const AppointmentReferral = createAsyncThunk('appointment/AppointmentReferral', async (body) => {
  let result = await AsyncInstance.post(`appointment-referral`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// appt staff price
export const ApptStaffPrice = createAsyncThunk('appointment/ApptStaffPrice', async (body) => {
  let result = await AsyncInstance.post(`appointment-staff-price`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientApptCheck = createAsyncThunk('appointment/PatientApptCheck', async (body) => {
  let result = await apiInstance
    .post(`patient-appt-availability`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBillingAppt = createAsyncThunk('appointment/GetBillingAppt', async (body) => {
  let result = await AsyncInstance.post(`appointment-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchPatientServiceOrder = createAsyncThunk('appointment/SearchPatientServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`seach-patient-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const FutureClassAppointment = createAsyncThunk('appointment/FutureClassAppointment', async (body) => {
  let result = await apiInstance
    .post(`future-class-recurring-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignPatientClassRecurring = createAsyncThunk('appointment/AssignPatientClassRecurring', async (body) => {
  let result = await apiInstance
    .post(`assign-patient-class-recurring`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
