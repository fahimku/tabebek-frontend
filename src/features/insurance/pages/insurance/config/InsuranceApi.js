import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import { baseUrl } from '../../../../../config/baseUrl';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

// ISRAIL GULZAR ADDED
export const InsTpaList = createAsyncThunk('insurance/InsTpaList', async () => {
  let result = await AsyncInstance.get(`ins-tpa-list`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const TpaInsurances = createAsyncThunk('insurance/TpaInsurances', async (id) => {
  let result = await AsyncInstance.get(`tpa-insurances/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const GetInsuranceCompany = createAsyncThunk('insurance/GetInsuranceCompany', async (body) => {
  let result = await AsyncInstance.post(`get-insuarnce-company`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPayersCompany = createAsyncThunk('insurance/AddPayersCompany', async (body) => {
  let result = await apiInstance
    .post(`add-insuarnce-company`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
// ---------
export const GetInsuranceCompanies = createAsyncThunk('insurance/GetInsuranceCompanies', async (body) => {
  let result = await AsyncInstance.post(`get-insuarnce-company`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetClassificationList = createAsyncThunk('insurance/GetClassificationList', async (id) => {
  let result = await apiInstance
    .get(`get-classification/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const GetSearchCustomer = createAsyncThunk('insurance/GetSearchCustomer', async () => {
  let result = await apiInstance
    .get(`search-customer`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetTpa = createAsyncThunk('insurance/GetTpa', async () => {
  let result = await apiInstance
    .get(`search-tpa`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const SharedServiceTableBU = createAsyncThunk('insurance/SharedServiceTableBU', async ({ id, ...body }) => {
  let result = await apiInstance
    .post(`branch-services/${id}`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const UpdateInsuranceCompany = createAsyncThunk('insurance/UpdateInsuranceCompany', async (body) => {
  let result = await apiInstance
    .post(`update-insuarnce-company/${body.id}`, body.insuranceObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeleteInsuranceCompany = createAsyncThunk('insurance/DeleteInsuranceCompany', async (body) => {
  let result = await apiInstance
    .get(`delete-insuarnce-company/${body?.id}/${body?.type}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const RestoreInsuranceCompany = createAsyncThunk('insurance/RestoreInsuranceCompany', async (id) => {
  let result = await apiInstance
    .get(`restore-insuarnce-company/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetBUPaymentTerms = createAsyncThunk('insurance/GetBUPaymentTerms', async () => {
  let result = await AsyncInstance.get(`get-business-unit-payment-terms`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewInsuranceCompany = createAsyncThunk('insurance/ViewInsuranceCompany', async (id) => {
  let result = await apiInstance
    .get(`view-insuarnce-company/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

// classes Apis

export const GetInsuranceClasses = createAsyncThunk('insurance/GetInsuranceClasses', async (body) => {
  console.log('body', body);
  let result = await apiInstance
    .get(`get-insuarnce-company-classes/${body.insurance_company_id}`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const AddInsuranceClasses = createAsyncThunk('insurance/AddInsuranceClasses', async (body) => {
  let result = await apiInstance
    .post(`add-insuarnce-company-class`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const UpdateInsuranceClasses = createAsyncThunk('insurance/UpdateInsuranceClasses', async (body) => {
  let result = await apiInstance
    .post(`update-insuarnce-company-class/${body.id}`, body.classObj)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const DeleteInsuranceClasses = createAsyncThunk('insurance/DeleteInsuranceClasses', async (id) => {
  let result = await apiInstance
    .get(`delete-insuarnce-company-class/${id}`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const ViewSingleInsuranceClasses = createAsyncThunk('insurance/ViewSingleInsuranceClasses', async (id) => {
  let result = await apiInstance
    .get(`view-insuarnce-company-class/${id}`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

// insurance company services APis

export const GetInsuranceActiveServices = createAsyncThunk('insurance/GetInsuranceActiveServices', async (id) => {
  let result = await apiInstance
    .get(`insurance-creditor-services/${id}`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const AssignInsuranceCreditorServices = createAsyncThunk(
  'insurance/AssignInsuranceCreditorServices',
  async (body) => {
    let result = await apiInstance
      .post(`assign-insurance-creditor-services`, body)
      .then((response) => response)
      .catch((error) => error.response);

    return result;
  }
);
export const GetInsuranceArchivedServices = createAsyncThunk('insurance/GetInsuranceArchivedServices', async (body) => {
  let result = await apiInstance
    .post(`get-insuarnce-company-services`, body)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const AddUpdateInsuranceServices = createAsyncThunk('insurance/AddUpdateInsuranceServices', async (body) => {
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

export const InsuranceDashboardApi = createAsyncThunk('insurance/InsuranceDashboardApi', async () => {
  let result = await apiInstance
    .get(`insurance-creditor-dashboard`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});
export const InsuranceCreditorPackages = createAsyncThunk('insurance/InsuranceCreditorPackages', async (id) => {
  let result = await apiInstance
    .get(`insurance-creditor-packages/${id}`)
    .then((response) => response)
    .catch((error) => error.response);

  return result;
});

export const AssignInsuranceCreditorPackages = createAsyncThunk(
  'insurance/AssignInsuranceCreditorPackages',
  async (body) => {
    let result = await apiInstance
      .post(`assign-insurance-creditor-packages`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
