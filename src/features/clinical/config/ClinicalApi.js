import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const CreateAptClinicNote = createAsyncThunk(
  'clinical/CreateAptClinicNote',
  async (body) =>
    await apiInstance
      .post(`create-appointment-clinic-note`, body)
      .then((response) => response)
      .catch((error) => error.response)
);
export const PreviousSoapHistory = createAsyncThunk(
  'clinical/PreviousSoapHistory',
  async (body) =>
    await apiInstance
      .post(`previous-soap-history`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetCaseSummary = createAsyncThunk(
  'clinical/GetCaseSummary',
  async (body) =>
    // await AsyncInstance.post(`appointment-case-summary-clinic-note`, body)
    await AsyncInstance.post(`medical-record-summary`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetAptClinic = createAsyncThunk(
  'clinical/GetAptClinic',
  async (body) =>
    await apiInstance
      .post(`appointment-clinic-list`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetBUStaff = createAsyncThunk(
  'clinical/GetBUStaff',
  async () =>
    await apiInstance
      .post(`business-unit-staff`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const SingleAptClinicView = createAsyncThunk(
  'clinical/SingleAptClinicView',
  async (id) =>
    await apiInstance
      .get(`view-appointment-clinic/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const SingleAptClinicVitalSigns = createAsyncThunk(
  'clinical/SingleAptClinicVitalSigns',
  async (id) =>
    await AsyncInstance.get(`appointment-vital-sign/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const SingleAptClinicVitalSignsViewPrint = createAsyncThunk(
  'clinical/SingleAptClinicVitalSignsViewPrint',
  async (id) =>
    await AsyncInstance.get(`appointment-vital-sign/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClinicalAllergies = createAsyncThunk(
  'clinical/GetClinicalAllergies',
  async (id) =>
    await AsyncInstance.get(`appointment-allergies-immunization/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetClinicalAllergiesViewPrint = createAsyncThunk(
  'clinical/GetClinicalAllergiesViewPrint',
  async (id) =>
    await AsyncInstance.get(`appointment-allergies-immunization/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClinicalMedicalhistory = createAsyncThunk(
  'clinical/GetClinicalMedicalhistory',
  async (id) =>
    await AsyncInstance.get(`appointment-medical-history/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetClinicalMedicalhistoryViewPrint = createAsyncThunk(
  'clinical/GetClinicalMedicalhistoryViewPrint',
  async (id) =>
    await AsyncInstance.get(`appointment-medical-history/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClinicalSoapNoteHistoryPrintView = createAsyncThunk(
  'clinical/GetClinicalSoapNoteHistoryPrintView',
  async (id) =>
    await AsyncInstance.get(`appointment-soap-history/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetClinicalSoapNoteHistory = createAsyncThunk(
  'clinical/GetClinicalSoapNoteHistory',
  async (id) =>
    await AsyncInstance.get(`appointment-soap-history/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetMdRptSoapNoteHistory = createAsyncThunk(
  'clinical/GetMdRptSoapNoteHistory',
  async (id) =>
    await AsyncInstance.get(`appointment-soap-history/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClinicalAppointmentNotes = createAsyncThunk(
  'clinical/GetClinicalAppointmentNotes',
  async (id) =>
    await AsyncInstance.get(`appointment-clinic-comment/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetClinicalAppointmentNotesViewPrint = createAsyncThunk(
  'clinical/GetClinicalAppointmentNotesViewPrint',
  async (id) =>
    await AsyncInstance.get(`appointment-clinic-comment/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetViewClinicalAppointmentNotes = createAsyncThunk(
  'clinical/GetViewClinicalAppointmentNotes',
  async (id) =>
    await AsyncInstance.get(`appointment-clinic-comment/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClinicalPresentComplaint = createAsyncThunk(
  'clinical/GetClinicalPresentComplaint',
  async (id) =>
    await AsyncInstance.get(`appointment-presenting-complaint/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetClinicalPresentComplaintPrintView = createAsyncThunk(
  'clinical/GetClinicalPresentComplaintPrintView',
  async (id) =>
    await AsyncInstance.get(`appointment-presenting-complaint/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const getPrintClinicalNote = createAsyncThunk('clinical/GetPrintClinicalNote', async (id) => {
  let result = await apiInstance
    .get(`print-clincal-note/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetClinicalFinalDiagosis = createAsyncThunk(
  'clinical/GetClinicalFinalDiagosis',
  async (id) =>
    await AsyncInstance.get(`appointment-final-diagnosis/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
export const GetClinicalFinalDiagosisViewPrint = createAsyncThunk(
  'clinical/GetClinicalFinalDiagosisViewPrint',
  async (id) =>
    await AsyncInstance.get(`appointment-final-diagnosis/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const CreateAptNotes = createAsyncThunk(
  'clinical/CreateAptNotes',
  async (body) =>
    await apiInstance
      .post(`create-appointment-clinic-note`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetAptNursingNotes = createAsyncThunk(
  'clinical/GetAptNursingNotes',
  async (id) =>
    await apiInstance
      .get(`appointment-nursing-clinic-note/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetCchpi = createAsyncThunk(
  'clinical/GetCchpi',
  async (id) =>
    await apiInstance
      .get(`appointment-cchpi-clinic-note/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetDiseasesClinicNotes = createAsyncThunk(
  'clinical/GetDiseasesClinicNotes',
  async (id) =>
    await apiInstance
      .get(`appointment-diseases-clinic-note/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetServicesClinicNotes = createAsyncThunk(
  'clinical/GetServicesClinicNotes',
  async (id) =>
    await AsyncInstance.get(`appointment-services-clinic-note/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetSingleServiceOrderAppointment = createAsyncThunk(
  'clinical/GetSingleServiceOrderAppointment',
  async (body) => {
    let result = await AsyncInstance.post(`service-orders-investigation`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const GetSingleServiceOrderAppointmentViewPrint = createAsyncThunk(
  'clinical/GetSingleServiceOrderAppointmentViewPrint',
  async (body) => {
    let result = await AsyncInstance.post(`service-orders-investigation`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const GetRecordSingleServiceOrderAppointment = createAsyncThunk(
  'clinical/GetRecordSingleServiceOrderAppointment',
  async (body) => {
    let result = await apiInstance
      .post(`service-orders-investigation`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetServiceOrderForPrintAppointment = createAsyncThunk(
  'clinical/GetServiceOrderForPrintAppointment',
  async (body) => {
    let result = await AsyncInstance.post(`service-orders-investigation`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetPhysicalExamNotes = createAsyncThunk(
  'clinical/GetPhysicalExamNotes',
  async (id) =>
    await apiInstance
      .get(`appointment-physical_examination-clinic-note/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetServicesPackages = createAsyncThunk('clinical/GetServicesPackages', async (body) => {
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

export const TemplateNoteSearch = createAsyncThunk('clinical/TemplateNoteSearch', async (body) => {
  let result = await AsyncInstance.post(`template-note-search`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SinglePatientApt = createAsyncThunk('clinical/SinglePatientApt', async (body) => {
  let result = await AsyncInstance.post(`patient-appt-search`, {
    patient_id: body.patient_id,
    search: body.text,
    staff_id: body?.staff_id || '',
  })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleTreatmentNote = createAsyncThunk('clinical/GetSingleTreatmentNote', async (text) => {
  let result = await AsyncInstance.get(`template-note-view/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteClinicalTreatmentNote = createAsyncThunk('clinical/DeleteClinicalTreatmentNote', async (id) => {
  let result = await apiInstance
    .get(`delete-patient-template-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteTreatmentNote = createAsyncThunk('clinical/DeleteTreatmentNote', async (id) => {
  let result = await apiInstance
    .get(`delete-appointment-template-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const getSingleAppointmentTemplateNote = createAsyncThunk(
  'clinical/getSingleAppointmentTemplateNote',
  async (id) => {
    let result = await apiInstance
      .get(`appointment-template-note/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const viewAppointmentTemplateNote = createAsyncThunk('clinical/viewAppointmentTemplateNote', async (id) => {
  let result = await apiInstance
    .get(`view-appointment-template-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const getRecordSingleAppointmentTemplateNote = createAsyncThunk(
  'clinical/getRecordSingleAppointmentTemplateNote',
  async (id) => {
    let result = await apiInstance
      .get(`appointment-template-note/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetTreatmentNotes = createAsyncThunk('clinical/GetTreatmentNotes', async (id) => {
  let result = await apiInstance
    .get(`appointment-template-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPrevTreatmentNote = createAsyncThunk('clinical/GetPrevTreatmentNote', async (body) => {
  let result = await AsyncInstance.post(`patient-previous-template-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// israil gulzar added

export const GetAllPackages = createAsyncThunk('clinical/GetAllPackages', async (body) => {
  console.log('body', `branch-packages/${body?.buId}`);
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
export const GetAllServices = createAsyncThunk('clinical/GetAllServices', async (body) => {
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
export const GetAssignedServices = createAsyncThunk('clinical/GetAssignedServices', async (body) => {
  let result = await apiInstance
    .post('practitioner-assign-services', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAssignedPackages = createAsyncThunk('clinical/GetAssignedPackages', async (body) => {
  let result = await apiInstance
    .post('practitioner-assign-packages', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetServicesOfPackage = createAsyncThunk('clinical/GetServicesOfPackage', async (body) => {
  let result = await apiInstance
    .post('branch-package-services', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ChangeStatusAppointmentDeliveryNote = createAsyncThunk(
  'clinical/ChangeStatusAppointmentDeliveryNote',
  async (body) => {
    // .post('appointment-delivery-note', body) // before using this api
    let result = await apiInstance
      .post('investigation-delivery-note', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
// template note new apis are here
export const storeAppointmentTemplateNote = createAsyncThunk('clinical/storeAppointmentTemplateNote', async (body) => {
  let result = await apiInstance
    .post('store-appointment-template-note', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateAppointmentTemplateNote = createAsyncThunk(
  'clinical/UpdateAppointmentTemplateNote',
  async ({ urlId, ...body }) => {
    let result = await apiInstance
      .post(`update-appointment-template-note/${urlId}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const UploadClinicDocument = createAsyncThunk('clinical/UploadClinicDocument', async (body) => {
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
  formData.append('activity_logs', body?.activity_logs);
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

export const EditClinicalDocument = createAsyncThunk('clinical/EditClinicalDocument', async ({ id, ...body }) => {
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
  formData.append('id', body.id);
  formData.append('title', body.title);
  formData.append('document', typeof body.document === 'string' ? null : body.document);
  formData.append('staff_id', body.staff_id);
  formData.append('patient_id', body.patient_id);
  formData.append('clinic_note_id', body.clinic_note_id);
  formData.append('appointment_id', body?.appointment_id);
  formData.append('status', body?.status);
  formData.append('activity_logs', body?.activity_logs);
  formData.append('type', body?.type);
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

export const GetClinicDocument = createAsyncThunk('clinical/GetClinicDocument', async (body) => {
  let result = await AsyncInstance.post(`patient-document`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetClinicDocumentView = createAsyncThunk('clinical/GetClinicDocumentView', async (body) => {
  let result = await AsyncInstance.post(`clinic-document`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteClinicDocument = createAsyncThunk('clinical/DeleteClinicDocument', async (id) => {
  let result = await AsyncInstance.post(`delete-patient-document/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// apt rfl

export const SendAppointmentReferral = createAsyncThunk('clinical/SendAppointmentReferral', async (body) => {
  let result = await apiInstance
    .post(`send-appointment-referral`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ReferralList = createAsyncThunk('clinical/ReferralList', async (id) => {
  let result = await AsyncInstance.get(`referral-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ReferralListPrintView = createAsyncThunk('clinical/ReferralListPrintView', async (id) => {
  let result = await AsyncInstance.get(`referral-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteReferral = createAsyncThunk('clinical/DeleteReferral', async (id) => {
  let result = await AsyncInstance.get(`delete-referral/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewAppointmentReferral = createAsyncThunk('clinical/ViewAppointmentReferral', async (id) => {
  let result = await AsyncInstance.get(`view-appointment-referral/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateAppointmentReferral = createAsyncThunk(
  'clinical/UpdateAppointmentReferral',
  async ({ id, ...body }) => {
    let result = await apiInstance
      .post(`update-appointment-referral/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const clinicChartDelete = createAsyncThunk('clinical/clinicChartDelete', async (id) => {
  let result = await apiInstance
    .get(`delete-appt-template-body-chart/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchSpeciality = createAsyncThunk('clinical/BranchSpeciality', async (id) => {
  let result = await AsyncInstance.get(`branch-speciality/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchSpecialityUser = createAsyncThunk('clinical/BranchSpecialityUser', async (body) => {
  let result = await AsyncInstance.post(`branch-speciality-user`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchSpecialityAllUser = createAsyncThunk('clinical/BranchSpecialityAllUser', async (body) => {
  let result = await AsyncInstance.post(`branch-speciality-all-user`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const getDoctorClinicComment = createAsyncThunk('clinical/getDoctorClinicComment', async (id) => {
  let result = await apiInstance
    .get(`doctor-clinic-comment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const getDoctorClinicCommentPrint = createAsyncThunk('clinical/getDoctorClinicCommentPrint', async (id) => {
  let result = await apiInstance
    .get(`doctor-clinic-comment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const deleteDoctorClinicComment = createAsyncThunk('clinical/deleteDoctorClinicComment', async (id) => {
  let result = await apiInstance
    .get(`delete-doctor-clinic-comment/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const addDoctorClinicComment = createAsyncThunk('clinical/addDoctorClinicComment', async (body) => {
  let result = await apiInstance
    .post(`add-doctor-clinic-comment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const updateDoctorClinicComment = createAsyncThunk(
  'clinical/updateDoctorClinicComment',
  async ({ id, ...body }) => {
    let result = await apiInstance
      .post(`update-doctor-clinic-comment/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const SearchClinicalPatient = createAsyncThunk('clinical/SearchClinicalPatient', async (body) => {
  let result = await AsyncInstance.post(`clincal-patient-filter`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const handlePinAppr = createAsyncThunk('clinical/handlePinAppr', async (body) => {
  let result = await AsyncInstance.post(`pin-appointment`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const getPrintMedicalRecord = createAsyncThunk('clinical/GetPrintMedicalRecord', async (id) => {
  let result = await apiInstance
    .get(`print-medical-record/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPreviousAllSoapNotes = createAsyncThunk('clinical/GetPreviousAllSoapNotes', async (body) => {
  let result = await apiInstance
    .post(`previous-all-soap-history`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllVitalSign = createAsyncThunk('clinical/GetPreviousAllVitalSign', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-vital-sign`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllAllergies = createAsyncThunk('clinical/GetPreviousAllAllergies', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-allergies`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllMedicalHistory = createAsyncThunk('clinical/GetPreviousAllMedicalHistory', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-medical-history`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPreviousAllMedicalHistory = createAsyncThunk('clinical/AddPreviousAllMedicalHistory', async (body) => {
  let result = await apiInstance
    .post(`previous-all-medical-history`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllDocument = createAsyncThunk('clinical/GetPreviousAllDocument', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-document`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllComment = createAsyncThunk('clinical/GetPreviousAllComment', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-comment`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllOtherNote = createAsyncThunk('clinical/GetPreviousAllOtherNote', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-other-note`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PreviousMedicalHistory = createAsyncThunk('clinical/PreviousMedicalHistory', async (body) =>
    await apiInstance
      .post(`previous-medical-history`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const PreviousOtherNote = createAsyncThunk('clinical/PreviousOtherNote', async (body) =>
  await apiInstance
    .post(`previous-other-note`, body)
    .then((response) => response)
    .catch((error) => error.response)
);

export const AddPreviousAllOtherNotes = createAsyncThunk('clinical/AddPreviousAllOtherNotes', async (body) => {
  let result = await apiInstance
    .post(`previous-all-other-note`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllDiagnosis = createAsyncThunk('clinical/GetPreviousAllDiagnosis', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-final-diagnosis`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPreviousAllTemplate = createAsyncThunk('clinical/GetPreviousAllTemplate', async (body) => {
  let result = await apiInstance
    .post(`all-clinic-template`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});