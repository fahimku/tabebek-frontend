import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const CreateConsentForm = createAsyncThunk(
  'consentforms/CreateConsentForm',
  async (body) =>
    await apiInstance
      .post(`add-consent-form`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetActiveConsentForms = createAsyncThunk(
  'consentforms/GetActiveConsentForms',
  async (body) =>
    await apiInstance
      .post(`consent-form`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetArchivedConsentForms = createAsyncThunk(
  'consentforms/GetArchivedConsentForms',
  async (body) =>
    await apiInstance
      .post(`consent-form`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteConsentForm = createAsyncThunk(
  'consentforms/DeleteConsentForm',
  async (body) =>
    await apiInstance
      .get(`delete-consent-form/${body.id}/${body.type}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const RestoreConsentForm = createAsyncThunk(
  'consentforms/RestoreConsentForm',
  async (id) =>
    await apiInstance
      .get(`restore-consent-form/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const SingleConsentForm = createAsyncThunk(
  'consentforms/SingleConsentForm',
  async (id) =>
    await apiInstance
      .get(`view-consent-form/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateConsentForm = createAsyncThunk(
  'consentforms/UpdateConsentForm',
  async (body) =>
    await apiInstance
      .post(`update-consent-form/${body.id}`, body.obj)
      .then((response) => response)
      .catch((error) => error.response)
);

export const BranchServices = createAsyncThunk(
  'consentforms/BranchServices',
  async (body) =>
    await AsyncInstance.post(`business-unit-service`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AddUpdateConsentServices = createAsyncThunk(
  'consentforms/AddUpdateConsentServices',
  async (body) =>
    await apiInstance
      .post(`assign-consent-form-service`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const ViewConsentServices = createAsyncThunk(
  'consentforms/ViewConsentServices',
  async (id) =>
    await AsyncInstance.get(`get-consent-form-service/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);
