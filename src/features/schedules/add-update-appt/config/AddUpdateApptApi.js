import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';
import RespondioInstance from 'src/config/RespondioInstance';

export const GetApptId = createAsyncThunk('apptAddUpdate/GetApptId', async () => {
  let result = await AsyncInstance.get(`code-generate/appointment`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SearchApptPatient = createAsyncThunk('apptAddUpdate/SearchApptPatient', async (query) => {
  let result = await AsyncInstance.get(`find-patient?search=${query}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateAppt = createAsyncThunk('apptAddUpdate/CreateAppt', async (body) => {
  let result = await apiInstance
    .post(`book-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateAppt = createAsyncThunk('apptAddUpdate/UpdateAppt', async (body) => {
  let result = await apiInstance
    .post(`edit-appointment/${body.id}`, body.apptObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleAppt = createAsyncThunk('apptAddUpdate/ViewSingleAppt', async (id) => {
  let result = await apiInstance
    .get(`appt-calendar-view/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const WhatsAppPatientTemplate = createAsyncThunk('apptAddUpdate/WhatsAppPatientTemplate', async (body) => {
  let result = await AsyncInstance.post(`whatsapp-patient-template`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptStaff = createAsyncThunk('apptAddUpdate/GetApptStaff', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptStaffSp = createAsyncThunk('apptAddUpdate/GetApptStaffSp', async (body) => {
  const newBody = {
    date: body?.date,
    practitioner_id: body?.practitioner_id,
    allow_multiple_appointments: body?.allow_multiple_appointments,
  };
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, newBody)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return { result, body };
});

export const ApptAssignedServices = createAsyncThunk('apptAddUpdate/ApptAssignedServices', async (body) => {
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

export const ApptAssignedPackages = createAsyncThunk('apptAddUpdate/ApptAssignedPackages', async (body) => {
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

export const ApptServices = createAsyncThunk('apptAddUpdate/ApptServices', async (body) => {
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

export const ApptPackages = createAsyncThunk('apptAddUpdate/ApptPackages', async (body) => {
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

export const SingleServiceFromPackage = createAsyncThunk('apptAddUpdate/SingleServiceFromPackage', async (body) => {
  let result = await apiInstance
    .post(`branch-package-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassifications = createAsyncThunk('businessUnitProfile/GetClassifications', async (id) => {
  let result = await AsyncInstance.get(`get-classification/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBulkAptsServices = createAsyncThunk('apptAddUpdate/GetBulkAptsServices', async (body) => {
  let result = await AsyncInstance.post(`pending-bulk-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptMyServices = createAsyncThunk('apptAddUpdate/GetApptMyServices', async (body) => {
  let result = await AsyncInstance.post(`pt-my-service/${body?.patient_id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptMyPackages = createAsyncThunk('apptAddUpdate/GetApptMyPackages', async (body) => {
  let result = await AsyncInstance.post(`pt-my-packages/${body?.patient_id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// appt staff price
export const ApptStaffPrice = createAsyncThunk('apptAddUpdate/ApptStaffPrice', async (body) => {
  let result = await apiInstance
    .post(`appointment-staff-price`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AppointmentConsCharges = createAsyncThunk('apptAddUpdate/AppointmentConsCharges', async (id) => {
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

export const CancelAppt = createAsyncThunk('apptAddUpdate/CancelAppt', async (body) => {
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

export const PatientApptCheck = createAsyncThunk('apptAddUpdate/PatientApptCheck', async (body) => {
  let result = await AsyncInstance.post(`patient-appt-availability`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBillingAppt = createAsyncThunk('apptAddUpdate/GetBillingAppt', async (body) => {
  let result = await AsyncInstance.post(`appointment-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const StaffRosterBreaks = createAsyncThunk('apptAddUpdate/StaffRosterBreaks', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-roster`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RecurringApptApi = createAsyncThunk('apptAddUpdate/RecurringApptApi', async (body) => {
  let result = await AsyncInstance.post(`class-availability`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptLogs = createAsyncThunk('apptAddUpdate/GetApptLogs', async (id) => {
  let result = await AsyncInstance.get(`appointment-log/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCodeAndComplaints = createAsyncThunk('apptAddUpdate/GetCodeAndComplaints', async (id) => {
  let result = await AsyncInstance.get(`appointment-chief-complaint-and-diagnos/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptICDCode = createAsyncThunk('apptAddUpdate/GetApptICDCode', async (text) => {
  let result = await AsyncInstance.get(`search-icd-code/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptInsServices = createAsyncThunk('apptAddUpdate/ApptInsServices', async (body) => {
  let result = await AsyncInstance.post(`branch-insuarnce-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ApptCreditServices = createAsyncThunk('apptAddUpdate/ApptCreditServices', async (body) => {
  let result = await AsyncInstance.post(`branch-credit-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteApptAttachedItem = createAsyncThunk('apptAddUpdate/DeleteApptAttachedItem', async (id) => {
  let result = await AsyncInstance.get(`bulk-service-delete/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptStatus = createAsyncThunk('apptAddUpdate/GetApptStatus', async (mode) => {
  const body = {
    section: 'Appointment Status',
    module: mode || '',
  };
  let result = await AsyncInstance.post(`appointment-dropdown`, body)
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

export const GetApptType = createAsyncThunk('apptAddUpdate/GetApptType', async () => {
  const body = {
    section: 'Appointment Type',
    module: '',
  };
  let result = await AsyncInstance.post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptServiceType = createAsyncThunk('apptAddUpdate/GetApptServiceType', async () => {
  const body = {
    section: 'Service Type',
    module: '',
  };
  let result = await AsyncInstance.post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApptSubServiceType = createAsyncThunk('apptAddUpdate/GetApptSubServiceType', async () => {
  const body = {
    section: 'Service Sub Type',
    module: '',
  };
  let result = await AsyncInstance.post(`appointment-dropdown`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CancelApptUsedService = createAsyncThunk('apptAddUpdate/CancelApptUsedService', async (body) => {
  let result = await apiInstance
    .post(`appt-inv-ser-delete`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateTempAppt = createAsyncThunk('apptAddUpdate/CreateTempAppt', async (body) => {
  let result = await apiInstance
    .post(`create-temp-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetapptSos = createAsyncThunk('apptAddUpdate/GetapptSos', async (id) => {
  let result = await apiInstance
    .get(`appoitment-so-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignApptMyPkgs = createAsyncThunk('apptAddUpdate/AssignApptMyPkgs', async (body) => {
  let result = await apiInstance
    .post(`assign-my-packages`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAssignedMyPkgs = createAsyncThunk('apptAddUpdate/GetAssignedMyPkgs', async (id) => {
  let result = await apiInstance
    .get(`get-assign-my-packages/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SendRespndioApptMsg = createAsyncThunk('apptAddUpdate/SendRespndioApptMsg', async (body) => {
  let result = await RespondioInstance.post(
    `contact/phone:${body?.phone?.replace(/\s+/g, '')}/message`,
    body?.respioObj
  )
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateApptFromWaiting = createAsyncThunk('apptAddUpdate/CreateApptFromWaiting', async (id) => {
  let result = await apiInstance
    .get(`create-waiting-appt/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SendEmailToPatient = createAsyncThunk('apptAddUpdate/SendEmailToPatient', async (body) => {
  let result = await apiInstance
    .post(`email-patient-template`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
