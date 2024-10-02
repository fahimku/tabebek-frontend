import { createAsyncThunk } from '@reduxjs/toolkit';
import patientApiInstance from 'src/config/PatientAxiosInstance';
import patientAsyncInstance from 'src/config/PatientAsyncAxiosInstance';

export const GetPatients = createAsyncThunk('patient/GetPatients', async (body) => {
  let result = await patientAsyncInstance
    .post(`get-patient`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ExportPatients = createAsyncThunk('patient/ExportPatients', async (body) => {
  let result = await patientApiInstance
    .post(`get-patient`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPatient = createAsyncThunk('patient/AddPatient', async (body) => {
  let result = await patientApiInstance
    .post(`add-patient`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const UpdatePatient = createAsyncThunk('patient/UpdatePatient', async (body) => {
  let result = await patientApiInstance
    .post(`update-patient/${body.id}`, body.patientObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const UpdateTempPatient = createAsyncThunk('patient/UpdateTempPatient', async (body) => {
  let result = await patientApiInstance
    .post(`update-temp-patient/${body.id}`, body.patientObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeletePatient = createAsyncThunk('patient/DeletePatient', async (id) => {
  let result = await patientApiInstance
    .get(`delete-patient/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewPatient = createAsyncThunk('patient/ViewPatient', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-patient/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientInsurances = createAsyncThunk('patient/GetPatientInsurances', async (id) => {
  let result = await patientAsyncInstance
    .get(`find-insuarnce/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientCreditors = createAsyncThunk('patient/GetPatientCreditors', async (id) => {
  let result = await patientAsyncInstance
    .get(`search-insuarnce-company/Creditor`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PolicyWithInsuranceId = createAsyncThunk('patient/PolicyWithInsuranceId', async (id) => {
  let result = await patientAsyncInstance
    .get(`insuarnce-policy/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SinglePatientInsurance = createAsyncThunk('patient/SinglePatientInsurance', async (id) => {
  let result = await patientAsyncInstance
    .get(`patient-insurance/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientCredit = createAsyncThunk('patient/PatientCredit', async (id) => {
  let result = await patientAsyncInstance
    .get(`patient-credit/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddUpdatePatientCredit = createAsyncThunk('patient/AddUpdatePatientCredit', async (body) => {
  let result = await patientApiInstance
    .post(`manage-patient-credit-company`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddUpdatePatientInsurance = createAsyncThunk('patient/AddUpdatePatientInsurance', async (body) => {
  let result = await patientApiInstance
    .post(`add-update-patient-insurance`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientCreditCompany = createAsyncThunk('patient/PatientCreditCompany', async (body) => {
  let result = await patientApiInstance
    .get(`patinet-credit-company/${body?.patientId}/${body?.crId}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientDetailApi = createAsyncThunk('patient/PatientDetailApi', async (id) => {
  let result = await patientApiInstance
    .get(`patient-file-information/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientFinantialInfo = createAsyncThunk('patient/PatientFinantialInfo', async (body) => {
  let result = await patientAsyncInstance
    .post(`patient-financial-info`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const PatientPackagesApi = createAsyncThunk('patient/PatientPackagesApi', async (body) => {
  let result = await patientAsyncInstance
    .post(`package-assignment`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const PatientOpeningBalance = createAsyncThunk('patient/PatientOpeningBalance', async (body) => {
  let result = await patientApiInstance
    .post(`patient-opening-balance`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const GetPatientTemplateNotes = createAsyncThunk('patient/GetPatientTemplateNotes', async (body) => {
  let result = await patientAsyncInstance
    .post(`get-patient-template-note/${body?.id}`, body?.filterObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientSingleTreatmentNote = createAsyncThunk('patient/GetPatientSingleTreatmentNote', async (text) => {
  let result = await patientAsyncInstance
    .get(`template-note-view/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreatePatientTreatmentNote = createAsyncThunk('patient/CreatePatientTreatmentNote', async (body) => {
  let result = await patientApiInstance
    .post(`patient-template-note-create`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const UpdatePatientTreatmentNote = createAsyncThunk('patient/UpdatePatientTreatmentNote', async (body) => {
  let result = await patientApiInstance
    .post(`patient-template-note-update/${body.id}`, body.obj)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

// patient appointmens

export const GetPatientAppointments = createAsyncThunk('patient/GetPatientAppointments', async (body) => {
  let result = await patientAsyncInstance
    .post(`search-patient-appointment`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetCreditCompanies = createAsyncThunk('patient/GetCreditCompanies', async () => {
  let result = await patientAsyncInstance
    .get(`get-paid-by-creidt-company`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBUInPatient = createAsyncThunk('patient/GetBUInPatient', async (id) => {
  let result = await patientAsyncInstance
    .get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientAptLogs = createAsyncThunk('patient/GetPatientAptLogs', async (id) => {
  let result = await patientAsyncInstance
    .get(`appointment-log/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// patient consents

export const GetPatientConsents = createAsyncThunk('patient/GetPatientConsents', async (id) => {
  let result = await patientAsyncInstance
    .get(`patient-consent-form/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PrintPatientConsent = createAsyncThunk('patient/PrintPatientConsent', async (id) => {
  let result = await patientAsyncInstance
    .get(`print-patient-consent-form/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientOtpBalanceTransfer = createAsyncThunk('patient/PatientOtpBalanceTransfer', async (body) => {
  let result = await patientAsyncInstance
    .post(`send-otp-transfer-balance`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientVerifyOtpBalanceTransfer = createAsyncThunk(
  'patient/PatientVerifyOtpBalanceTransfer',
  async (body) => {
    let result = await patientAsyncInstance
      .post(`verify-otp-transfer-balance`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetPatientSettings = createAsyncThunk('patient/GetPatientSettings', async (id) => {
  let result = await patientAsyncInstance
    .get(`patient-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePatientSettings = createAsyncThunk('patient/UpdatePatientSettings', async (body) => {
  let result = await patientApiInstance
    .post(`update-patient-setting/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientComments = createAsyncThunk('patient/GetPatientComments', async (body) => {
  let result = await patientAsyncInstance
    .post(`patient-comment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPatientComment = createAsyncThunk('patient/AddPatientComment', async (body) => {
  let result = await patientApiInstance
    .post(`add-patient-comment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePatientComment = createAsyncThunk('patient/UpdatePatientComment', async (body) => {
  let result = await patientApiInstance
    .post(`update-patient-comment/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePatientComment = createAsyncThunk('patient/DeletePatientComment', async (id) => {
  let result = await patientAsyncInstance
    .get(`delete-patient-comment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPCommentCreators = createAsyncThunk('patient/GetPCommentCreators', async (id) => {
  let result = await patientAsyncInstance
    .get(`patient-comment-users/${id}/created`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

//  startign defininng over here

export const GetPatientBUApi = createAsyncThunk(
  'PatientApt/GetPatientBUApi',
  async (id) =>
    await patientAsyncInstance
      .get(`user-business-unit/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetPractitionerList = createAsyncThunk(
  'PatientApt/GetPractitionerList',
  async (id) =>
    await patientApiInstance
      .get(`practitioner-list/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetPractitionerSpecialty = createAsyncThunk('PatientApt/GetPractitionerSpecialty', async (body) => {
  let result = await patientApiInstance
    .post(`practitioner-specialty`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAllAppointments = createAsyncThunk('PatientApt/GetAllAppointments', async (body) => {
  let result = await patientApiInstance
    .post(`appointments`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ExportAppointment = createAsyncThunk('PatientApt/ExportAppointment', async (body) => {
  let result = await patientApiInstance
    .post(`export-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const PrintMultiAppointment = createAsyncThunk('PatientApt/PrintMultiAppointment', async (body) => {
  let result = await patientApiInstance
    .post(`print-multi-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const BookAppointment = createAsyncThunk('PatientApt/BookAppointment', async (body) => {
  let result = await patientApiInstance
    .post(`book-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBusinessUnitList = createAsyncThunk('PatientApt/GetBusinessUnitList', async () => {
  let result = await patientAsyncInstance
    .get(`branch-list`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const PrintSingleAppointment = createAsyncThunk('PatientApt/PrintSingleAppointment', async (id) => {
  let result = await patientAsyncInstance
    .get(`print-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetPatientAptStatus = createAsyncThunk('PatientApt/GetPatientAptStatus', async (mode) => {
  const body = {
    section: 'Appointment Status',
    module: mode || '',
  };
  let result = await patientAsyncInstance
    .post(`appointment-dropdown`, body)
    .then((response) => {
      const fList = response?.data?.data?.filter((i) => !i?.is_cancelled);
      if (mode === 'Create Appointment' || mode === 'Update Appointment') {
        return {
          ...response,
          data: {
            data: fList,
          },
        };
      } else {
        return response;
      }
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAptTypes = createAsyncThunk('PatientApt/GetAptTypes', async () => {
  const body = {
    section: 'Appointment Type',
    module: '',
  };
  let result = await patientAsyncInstance
    .post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAptServiceType = createAsyncThunk('PatientApt/GetAptServiceType', async () => {
  const body = {
    section: 'Service Type',
    module: '',
  };
  let result = await patientAsyncInstance
    .post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewAppointment = createAsyncThunk('PatientApt/ViewAppointment', async (id) => {
  let result = await patientAsyncInstance
    .get(`view-appointment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const UpdateAppointment = createAsyncThunk('PatientApt/UpdateAppointment', async ({ id, ...body }) => {
  let result = await patientApiInstance
    .post(`update-appointment/${id}`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const PatientCalendarPractitionerRoster = createAsyncThunk(
  'PatientApt/PatientCalendarPractitionerRoster',
  async (body) => {
    let result = await patientAsyncInstance
      .post(`calendar-practitioner-roster`, body)
      .then(function (response) {
        return response;
      })
      .catch(function (error) {
        return error.response;
      });

    return result;
  }
);
export const CancelAppointment = createAsyncThunk('PatientApt/CancelAppointment', async (body) => {
  let result = await patientAsyncInstance
    .post(`cancel-appointment`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
