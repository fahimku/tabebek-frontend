import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import RespondioInstance from 'src/config/RespondioInstance';

export const GetPatients = createAsyncThunk('patient/GetPatients', async (body) => {
  let result = await AsyncInstance.post(`get-patient`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPatient = createAsyncThunk('patient/AddPatient', async (body) => {
  let result = await apiInstance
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
  let result = await apiInstance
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
  let result = await apiInstance
    .post(`update-temp-patient/${body.id}`, body.patientObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientLogs = createAsyncThunk('patient/PatientLogs', async (id) => {
  let result = await apiInstance
    .get(`patient-logs/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const DeletePatient = createAsyncThunk('patient/DeletePatient', async (id) => {
  let result = await apiInstance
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
  let result = await AsyncInstance.get(`view-patient/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientInsurances = createAsyncThunk('patient/GetPatientInsurances', async (id) => {
  let result = await AsyncInstance.get(`find-insuarnce/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientCreditors = createAsyncThunk('patient/GetPatientCreditors', async (id) => {
  let result = await AsyncInstance.get(`search-insuarnce-company/Creditor`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PolicyWithInsuranceId = createAsyncThunk('patient/PolicyWithInsuranceId', async (id) => {
  let result = await AsyncInstance.get(`insuarnce-policy/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SinglePatientInsurance = createAsyncThunk('patient/SinglePatientInsurance', async (id) => {
  let result = await AsyncInstance.get(`patient-insurance/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientInformationSummary = createAsyncThunk('patient/GetPatientInformationSummary', async () => {
  let result = await AsyncInstance.get('patient-count-summary')
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PatientCredit = createAsyncThunk('patient/PatientCredit', async (id) => {
  let result = await AsyncInstance.get(`patient-credit/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddUpdatePatientCredit = createAsyncThunk('patient/AddUpdatePatientCredit', async (body) => {
  let result = await apiInstance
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
  let result = await apiInstance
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
  let result = await apiInstance
    .get(`patinet-credit-company/${body?.patientId}/${body?.crId}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetAllMedicalHistory = createAsyncThunk('patient/GetAllMedicalHistory', async (id) => {
  let result = await AsyncInstance.get(`get-assign-medical-history/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddAllMedicalHistory = createAsyncThunk('patient/AddAllMedicalHistory', async (body) => {
  let result = await AsyncInstance.post(`assign-medical-history`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetGlobalSpes = createAsyncThunk('patient/GetGlobalSpes', async () => {
  let result = await AsyncInstance.get(`global-speciality`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientDetailApi = createAsyncThunk('patient/PatientDetailApi', async (id) => {
  let result = await apiInstance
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
  let result = await apiInstance
    .post(`patient-financial-statement`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const PatientPackagesApi = createAsyncThunk('patient/PatientPackagesApi', async (body) => {
  let result = await AsyncInstance.post(`package-assignment`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const PatientOpeningBalance = createAsyncThunk('patient/PatientOpeningBalance', async (body) => {
  let result = await apiInstance
    .post(`patient-opening-balance`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const GetPatientTemplateNotes = createAsyncThunk('patient/GetPatientTemplateNotes', async (body) => {
  let result = await AsyncInstance.post(`get-patient-template-note/${body?.id}`, body?.filterObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientSingleTreatmentNote = createAsyncThunk('patient/GetPatientSingleTreatmentNote', async (text) => {
  let result = await AsyncInstance.get(`template-note-view/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreatePatientTreatmentNote = createAsyncThunk('patient/CreatePatientTreatmentNote', async (body) => {
  let result = await apiInstance
    .post(`patient-template-note-create`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const UpdatePatientTreatmentNote = createAsyncThunk('patient/UpdatePatientTreatmentNote', async (body) => {
  let result = await apiInstance
    .post(`patient-template-note-update/${body.id}`, body.obj)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

// patient appointmens

export const GetPatientAppointments = createAsyncThunk('patient/GetPatientAppointments', async (body) => {
  let result = await AsyncInstance.post(`search-patient-appointment`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetCreditCompanies = createAsyncThunk('patient/GetCreditCompanies', async () => {
  let result = await AsyncInstance.get(`get-paid-by-creidt-company`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBUInPatient = createAsyncThunk('patient/GetBUInPatient', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientAptLogs = createAsyncThunk('patient/GetPatientAptLogs', async (id) => {
  let result = await AsyncInstance.get(`appointment-log/${id}`)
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
  let result = await AsyncInstance.get(`patient-consent-form/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PrintPatientConsent = createAsyncThunk('patient/PrintPatientConsent', async (id) => {
  let result = await AsyncInstance.get(`print-patient-consent-form/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientOtpBalanceTransfer = createAsyncThunk('patient/PatientOtpBalanceTransfer', async (body) => {
  let result = await AsyncInstance.post(`send-otp-transfer-balance`, body)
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
    let result = await AsyncInstance.post(`verify-otp-transfer-balance`, body)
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
  let result = await AsyncInstance.get(`patient-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePatientSettings = createAsyncThunk('patient/UpdatePatientSettings', async (body) => {
  let result = await apiInstance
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
  let result = await AsyncInstance.post(`patient-comment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPatientComment = createAsyncThunk('patient/AddPatientComment', async (body) => {
  let result = await apiInstance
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
  let result = await apiInstance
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
  let result = await AsyncInstance.get(`delete-patient-comment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPCommentCreators = createAsyncThunk('patient/GetPCommentCreators', async (id) => {
  let result = await AsyncInstance.get(`patient-comment-users/${id}/created`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetNphiesGiveLists = createAsyncThunk('patient/GetNphiesGiveLists', async (type) => {
  let result = await AsyncInstance.post(`nphies-standard-code`, {
    type,
  })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientFileRequest = createAsyncThunk('patient/GetPatientFileRequest', async (body) => {
  let result = await AsyncInstance.post(`patient-file-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UploadPatientDocument = createAsyncThunk('patient/UploadPatientDocument', async (body) => {
  const config = {
    headers: {
      'content-type': 'multipart/form-data',
    },
  };
  if (typeof body.document === 'string') {
    let result = await apiInstance
      .post(`add-patient-document`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
  const formData = new FormData();
  formData.append('id', body.id);
  formData.append('title', body.title);
  formData.append('document', typeof body.document === 'string' ? null : body.document);
  formData.append('staff_id', body.staff_id);
  formData.append('patient_id', body.patient_id);
  formData.append('clinic_note_id', body.clinic_note_id);
  formData.append('appointment_id', body?.appointment_id);
  formData.append('status', body?.status);
  formData.append('activity_logs', body?.activity_logs || '');
  formData.append('type', body?.type);

  let result = await apiInstance
    .post(`add-patient-document`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const EditPatientDocument = createAsyncThunk('patient/EditPatientDocument', async ({ id, ...body }) => {
  const config = {
    headers: {
      'content-type': 'multipart/form-data',
    },
  };
  if (typeof body.document === 'string') {
    let result = await apiInstance
      .post(`update-patient-document/${id}`, body, config)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
  const formData = new FormData();
  formData.append('id', body?.id || '');
  formData.append('title', body.title || '');
  formData.append('document', typeof body.document === 'string' ? null : body.document);
  formData.append('staff_id', body.staff_id || '');
  formData.append('patient_id', body.patient_id || '');
  formData.append('clinic_note_id', body.clinic_note_id || '');
  formData.append('appointment_id', body?.appointment_id || '');
  formData.append('status', body?.status || '');
  formData.append('activity_logs', body?.activity_logs || '');
  formData.append('type', body?.type || '');

  let result = await apiInstance
    .post(`update-patient-document/${id}`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientDocument = createAsyncThunk('patient/GetPatientDocument', async (body) => {
  let result = await AsyncInstance.post(`patient-document`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePatientDocument = createAsyncThunk('patient/DeletePatientDocument', async (id) => {
  let result = await AsyncInstance.post(`delete-patient-document/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddCredentialPatient = createAsyncThunk('patient/AddCredentialPatient', async (body) => {
  let result = await AsyncInstance.post('add-patient-credential', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCredentialPatient = createAsyncThunk('patient/GetCredentialPatient', async (body) => {
  let result = await apiInstance
    .post('patient-credential', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const UpdateCredentialPatient = createAsyncThunk('patient/UpdateCredentialPatient', async ({ id, ...body }) => {
  let result = await apiInstance
    .post(`update-patient-credential/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteCredentialPatient = createAsyncThunk('patient/DeleteCredentialPatient', async ({ id, ...body }) => {
  let result = await apiInstance
    .get(`delete-patient-credential/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientFileAccess = createAsyncThunk('patient/PatientFileAccess', async (body) => {
  let result = await apiInstance
    .post(`get-patient-file-access`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateRespondioContact = createAsyncThunk('patient/CreateRespondioContact', async (body) => {
  let result = await RespondioInstance.post(`contact/phone:${body?.phone}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CheckFileAccess = createAsyncThunk('patient/CheckFileAccess', async (id) => {
  let result = await apiInstance
    .get(`check-patient-file-access/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const MergePatientFile = createAsyncThunk('patient/MergePatientFile', async (body) => {
  let result = await apiInstance
    .post(`merge-patient-file`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientAdvance = createAsyncThunk('patient/GetPatientAdvance', async (body) => {
  let result = await AsyncInstance.post(`patient-advance-receipt`, body) //unallocate-receipt -> changed acc. to bagicha sir for patient transfer balance
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPatientExport = createAsyncThunk('patient/GetPatientExport', async (body) => {
  let result = await AsyncInstance.post(`patient-export`, body) //unallocate-receipt -> changed acc. to bagicha sir for patient transfer balance
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
