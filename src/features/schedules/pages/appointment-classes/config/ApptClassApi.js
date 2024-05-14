import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetApptClasses = createAsyncThunk(
  'apptClass/GetApptClasses',
  async (body) =>
    await AsyncInstance.post(`appointment-class`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClassSpeciality = createAsyncThunk(
  'apptClass/GetClassSpeciality',
  async (body) =>
    await AsyncInstance.post(`user-speciality-subSpeciality`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClassDocs = createAsyncThunk(
  'apptClass/GetClassDocs',
  async (body) =>
    await AsyncInstance.post(`appointment-practitioner-filter`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ApptClassServiceSearch = createAsyncThunk(
  'apptClass/ApptClassServiceSearch',
  async (body) =>
    await AsyncInstance.post(`class-services`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AddApptClass = createAsyncThunk(
  'apptClass/AddApptClass',
  async (body) =>
    await apiInstance
      .post(`add-appointment-class`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateApptClass = createAsyncThunk(
  'apptClass/UpdateApptClass',
  async (body) =>
    await apiInstance
      .post(`update-appointment-class/${body?.id}`, body?.obj)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewApptClass = createAsyncThunk(
  'apptClass/ViewApptClass',
  async (id) =>
    await apiInstance
      .get(`view-appointment-class/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteApptClass = createAsyncThunk(
  'apptClass/DeleteApptClass',
  async (id) =>
    await apiInstance
      .get(`delete-appointment-class/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetClassApptSpSubSp = createAsyncThunk('apptClass/GetClassApptSpSubSp', async (id) => {
  let result = await AsyncInstance.get(`bulk-speciality-doctor-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ClassAssignedServices = createAsyncThunk('apptClass/ClassAssignedServices', async (body) => {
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

export const ClassApptServices = createAsyncThunk('apptClass/ClassApptServices', async (body) => {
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

export const ClassPatientConfirmed = createAsyncThunk('apptClass/ClassPatientConfirmed', async (body) => {
  let result = await apiInstance
    .post(`appt-patient-confirmed`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassPractitioners = createAsyncThunk('apptClass/GetClassPractitioners', async () => {
  let result = await AsyncInstance.get(`calendar-practitioner`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassStaffSp = createAsyncThunk('apptClass/GetClassStaffSp', async (body) => {
  let result = await AsyncInstance.post(`calendar-practitioner-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassRecurring = createAsyncThunk('apptClass/GetClassRecurring', async (body) => {
  let result = await apiInstance
    .post(`class-availability`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
