import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const ApptFormsSearch = createAsyncThunk('apptforms/ApptFormsSearch', async (body) => {
  let result = await AsyncInstance.post(`template-note-search-list`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AssignAttendanceToAppt = createAsyncThunk('apptforms/AssignAttendanceToAppt', async (body) => {
  let result = await apiInstance
    .post(`assign-patient-attendance`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewAssignedAtts = createAsyncThunk('apptforms/ViewAssignedAtts', async (body) => {
  let result = await apiInstance
    .post(`patient-attendances`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeleteAttForm = createAsyncThunk('apptforms/DeleteAttForm', async (id) => {
  let result = await apiInstance
    .get(`delete-patient-attendance/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

// consent forms ....

export const AssignConsentToAppt = createAsyncThunk('apptforms/AssignConsentToAppt', async (body) => {
  let result = await apiInstance
    .post(`assign-patient-consent-form`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewAssignedConsents = createAsyncThunk('apptforms/ViewAssignedConsents', async (body) => {
  let result = await apiInstance
    .post(`patient-consent-forms`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeleteConsentsForm = createAsyncThunk('apptforms/DeleteConsentsForm', async (id) => {
  let result = await apiInstance
    .get(`delete-patient-consent-form/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewPatientTemplate = createAsyncThunk('apptforms/ViewPatientTemplate', async (body) => {
  let result = await apiInstance
    .post(`patient-template`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AssignPatientTemplateToAppt = createAsyncThunk('apptforms/AssignPatientTemplateToAppt', async (body) => {
  let result = await apiInstance
    .post(`assign-patient-template`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeletePatientTemplate = createAsyncThunk('apptforms/DeletePatientTemplate', async (id) => {
  let result = await apiInstance
    .get(`delete-patient-template/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const sharePatientTemplate = createAsyncThunk('apptforms/sharePatientTemplate', async (body) => {
  let result = await apiInstance
    .post(`share-patient-template`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SubmitPatientTemplate= createAsyncThunk('shared/SubmitPatienttemplate', async (body) => {
  return await apiInstance
    .post(`submit-patient-template`, body)
    .then((response) => response)
    .catch((error) => error.response);
});

export const ViewPatientIDTemplate = createAsyncThunk('apptforms/ViewPatientIDTemplate', async (id) => {
  let result = await apiInstance
    .get(`view-patient-template/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const UpdatePatientTemplate = createAsyncThunk('apptforms/UpdatePatientTemplate', async (body) => {
  return await apiInstance
  .post(`update-patient-template/${body.id}`, body.body)
  .then((response) => response)
  .catch((error) => error.response);
});

export const ChildsparkGetAppointmentTemplate = createAsyncThunk('apptforms/ChildsparkGetAppointmentTemplate', async (body) => {
  let result = await apiInstance
    .post(`childspark-get-appointment-template`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SubmitChildsparkGetAppointmentTemplate= createAsyncThunk('shared/SubmitChildsparkGetAppointmentTemplate', async (body) => {
  return await apiInstance
    .post(`submit-childspark-get-appointment-template`, body)
    .then((response) => response)
    .catch((error) => error.response);
});