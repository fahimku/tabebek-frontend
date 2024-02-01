import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../config/AsyncAxiosInstance';
import apiInstance from '../../config/AxiosInstance';
import { baseUrl } from '../../config/baseUrl';
import { DownloadImageLink } from '../../constants/helper';
import store from '../store';

// const bearerToken = store.getState().AuthSlice.userData.accessToken;

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

// const fetchParams = {
//   method: "GET",
//   headers: {
//     "Content-Type": "application/json",
//     Authorization: "Bearer " + bearerToken,
//   },
// };

export const GetDocuments = createAsyncThunk('shared/GetDocuments', async (body) => {
  let result = await AsyncInstance.post(`get-document/${body.type}/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddDocument = createAsyncThunk('shared/AddDocument', async (body) => {
  // console.log(body);
  const formData = new FormData();
  formData.append('document', body.document);
  formData.append('title', body.title);
  formData.append('issue_date', body.issue_date);
  formData.append('expiry_date', body.expiry_date);
  formData.append('type', body.type);
  formData.append('id', body?.id);

  let result = await apiInstance
    .post(`uplode-document`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateDocument = createAsyncThunk('shared/UpdateDocument', async (body) => {
  // console.log(body);
  const formData = new FormData();
  formData.append('document', body.docObj.document || null);
  formData.append('title', body.docObj.title || null);
  formData.append('issue_date', body.docObj.issue_date || null);
  formData.append('expiry_date', body.docObj.expiry_date || null);
  formData.append('type', body.docObj.type || null);
  formData.append('id', body.docObj?.id || null);

  let result = await apiInstance
    .post(`update-document/${body.docMode}`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteDocument = createAsyncThunk('shared/DeleteDocument', async (id) => {
  let result = await apiInstance
    .get(`delete-document/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DownloadDocument = createAsyncThunk('shared/DownloadDocument', async (body) => {
  apiInstance
    .get(`download-document/${body.id}`, {
      responseType: 'blob',
    })
    .then((response) => {
      console.log('response', response);
      return DownloadImageLink(response.data, body.document);
    });
});

export const GetLanguages = createAsyncThunk('shared/GetLanguages', async () => {
  let result = await AsyncInstance.get(`general-common-setting/languages`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientSource = createAsyncThunk('shared/GetPatientSource', async () => {
  let result = await AsyncInstance.get(`general-common-setting/patient_source`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPatientCategories = createAsyncThunk('shared/GetPatientCategories', async () => {
  let result = await AsyncInstance.get(`general-common-setting/patient_category`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUSpecialities = createAsyncThunk('shared/GetBUSpecialities', async () => {
  let result = await AsyncInstance.get(`business_unit_specialities`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUSubSpecialities = createAsyncThunk('shared/GetBUSubSpecialities', async (id) => {
  let result = await apiInstance
    .get(`sub-specialities/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUUsers = createAsyncThunk('shared/GetBUUsers', async () => {
  let result = await AsyncInstance.get(`business-unit-user`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const RandomGeneratedCode = createAsyncThunk('shared/RandomGeneratedCode', async (type) => {
  let result = await AsyncInstance.get(`code-generate/${type}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SearchICDCode = createAsyncThunk('shared/SearchICDCode', async (text) => {
  let result = await AsyncInstance.get(`search-icd-code/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const PatientSearchApi = createAsyncThunk('shared/PatientSearchApi', async (body) => {
  let result = await AsyncInstance.post(`search-patient`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ExportFile = createAsyncThunk('shared/ExportFile', async (type) => {
  fetch(`${baseUrl}export-file/${type}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + sessionStorage.getItem('bearerToken'),
    },
  })
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'file.xlsx');
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    });
});

export const ImportFile = createAsyncThunk('shared/ImportFile', async (body) => {
  const formData = new FormData();
  formData.append('type', body.type);
  formData.append('file', body.file);
  formData.append('insurance_company_id', body?.insurance_company_id ? body?.insurance_company_id : '');
  // console.log(body);

  let result = await apiInstance
    .post(`import-file`, formData, config)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ExcelFormat = createAsyncThunk('shared/ExcelFormat', async (body) => {
  fetch(`${baseUrl}download-excel-format/${body?.type}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      Authorization: 'Bearer ' + sessionStorage.getItem('bearerToken'),
    },
  })
    .then((response) => response.blob())
    .then((blob) => {
      const url = window.URL.createObjectURL(new Blob([blob]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${body.name}.xlsx`);
      document.body.appendChild(link);
      link.click();
      link.parentNode.removeChild(link);
    });
});
