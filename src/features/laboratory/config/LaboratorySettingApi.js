import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';
import { baseUrl } from 'src/config/baseUrl';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const AssignInsuranceCreditorServices = createAsyncThunk(
  'credit/AssignInsuranceCreditorServices',
  async (body) => {
    let result = await apiInstance
      .post(`assign-insurance-creditor-services`, body)
      .then((response) => response)
      .catch((error) => error.response);

    return result;
  }
);
export const GetInsuranceArchivedServices = createAsyncThunk('credit/GetInsuranceArchivedServices', async (body) => {
  let result = await apiInstance
    .post(`get-insuarnce-company-services`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const AddUpdateInsuranceServices = createAsyncThunk('credit/AddUpdateInsuranceServices', async (body) => {
  let result = await apiInstance
    .post(`add-update-insuarnce-company-services`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const ExportInsuranceCreditorServices = createAsyncThunk(
  'shared/ExportInsuranceCreditorServices',
  async (id) => {
    fetch(`${baseUrl}export-insurance-creditor-service-file/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer ' + localStorage.getItem('bearerToken'),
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
  }
);

export const InsuranceDashboardApi = createAsyncThunk('credit/InsuranceDashboardApi', async () => {
  let result = await apiInstance
    .get(`insurance-creditor-dashboard`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});
export const InsuranceCreditorPackages = createAsyncThunk('credit/InsuranceCreditorPackages', async (id) => {
  let result = await apiInstance
    .get(`insurance-creditor-packages/${id}`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const AssignCreditCreditorPackages = createAsyncThunk('credit/AssignCreditCreditorPackages', async (body) => {
  let result = await apiInstance
    .post(`assign-insurance-creditor-packages`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetLabSettings = createAsyncThunk('laboratorySetting/GetLabSettings', async (body) => {
  let result = await apiInstance
    .post(`lab-settings`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddLabSettings = createAsyncThunk('laboratorySetting/AddLabSettings', async (body) => {
  let result = await apiInstance
    .post(`add-lab-setting`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteLabSettings = createAsyncThunk('laboratorySetting/DeleteLabSettings', async (data) => {  
  let result = await apiInstance
    .get(`delete-lab-setting/${data.id}/${data.type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewLabSettings = createAsyncThunk('laboratorySetting/ViewLabSettings', async (id) => {
  let result = await apiInstance
    .get(`view-lab-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateLabSettings = createAsyncThunk('laboratorySetting/UpdateLabSettings', async (body) => {  
  let result = await apiInstance
    .post(`update-lab-setting/${body.id}`, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInvestigationSettings = createAsyncThunk('laboratorySetting/GetInvestigationList', async (body) =>
    await apiInstance
      .post(`lab-investigations`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetInvestigationSearchList = createAsyncThunk('laboratorySetting/GetInvestigationSearchList',async (data) =>
    await AsyncInstance.get(`lab-setting-serach/${data}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const AddInvestigation = createAsyncThunk('laboratorySetting/AddInvestigation',async (body) =>
    await apiInstance
      .post(`add-lab-investigation`, body)
      .then((response) => response)
      .catch((error) => error.response)
);

export const UpdateInvestigation = createAsyncThunk('laboratorySetting/UpdateInvestigation', async (body) =>
  await apiInstance
      .post(`update-lab-investigation/${body.id}`, body.data)
      .then((response) => response)
      .catch((error) => error.response)
);

export const DeleteInvestigation = createAsyncThunk('laboratorySetting/DeleteInvestigation', async (data) => {  
  let result = await apiInstance
    .get(`delete-lab-investigation/${data.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewInvestigation = createAsyncThunk('laboratorySetting/ViewInvestigation', async (id) => {
  let result = await apiInstance
    .get(`view-lab-investigation/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});