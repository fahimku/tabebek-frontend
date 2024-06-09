import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

export const GetPolicies = createAsyncThunk('policy/GetPolicies', async (body) => {
  let result = await apiInstance
    .post(`get-insuarnce-policy`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetInsuranceCompanies = createAsyncThunk('policy/GetInsuranceCompanies', async () => {
  let result = await AsyncInstance.get(`search-insuarnce-company/Insurance`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetCreditorCompanies = createAsyncThunk('policy/GetCreditorCompanies', async () => {
  let result = await AsyncInstance.get(`search-insuarnce-company/Creditor`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const FindInsurance = createAsyncThunk('policy/FindInsurance', async (id) => {
  let result = await AsyncInstance.get(`find-insuarnce/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const GetInsuranceClasses = createAsyncThunk('policy/GetInsuranceClasses', async (id) => {
  let result = await apiInstance
    .get(`search-insuarnce-company-classes/${id}/policy`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPolicy = createAsyncThunk('policy/AddPolicy', async (body) => {
  let result = await apiInstance
    .post(`add-insuarnce-policy`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });
  console.log(result);

  return result;
});

export const UpdatePolicy = createAsyncThunk('policy/UpdatePolicy', async (body) => {
  let result = await apiInstance
    .post(`update-insuarnce-policy/${body.id}`, body.policyObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewSinglePolicy = createAsyncThunk('policy/ViewSinglePolicy', async (id) => {
  let result = await apiInstance
    .get(`view-insuarnce-policy/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeletePolicy = createAsyncThunk('policy/DeletePolicy', async (body) => {
  let result = await apiInstance
    .get(`delete-insuarnce-policy/${body.id}/${body.type}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PolicyAllServices = createAsyncThunk('policy/PolicyAllServices', async (body) => {
  console.log(body);
  let result = await apiInstance
    .post(`search-insuarnce-company-services/${body?.id}/policy`, body.obj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const PolicyAllServicesSelect = createAsyncThunk(
  'policy/PolicyAllServicesSelect',
  async (id) =>
    await apiInstance
      .get(`insurance-services/${id}`)
      .then(function (response) {
        return response;
      })
      .catch(function (error) {
        return error.response;
      })
);

export const PolicyAllPackages = createAsyncThunk('policy/PolicyAllPackages', async (body) => {
  let result = await apiInstance
    .post(`search-insuarnce-company-packages/${body.id}/policy`, body.obj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AddPolicyClass = createAsyncThunk('policy/AddPolicyClass', async (body) => {
  let result = await apiInstance
    .post(`add-insuarnce-policy-classes`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const UpdatePolicyClass = createAsyncThunk('policy/UpdatePolicyClass', async (body) => {
  let result = await apiInstance
    .post(`update-insuarnce-policy-classes/${body.id}`, body.classObj)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const RestorePolicy = createAsyncThunk('policy/RestorePolicy', async (id) => {
  let result = await apiInstance
    .get(`restore-insuarnce-policy/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const GetPolicyclasses = createAsyncThunk('policy/GetPolicyclasses', async (body) => {
  let result = await apiInstance
    .post(`get-insuarnce-policy-classes`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeletePolicyClass = createAsyncThunk('policy/DeletePolicyClass', async (id) => {
  let result = await apiInstance
    .get(`delete-insuarnce-policy-classes/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const ViewPolicyClass = createAsyncThunk('policy/ViewPolicyClass', async (id) => {
  let result = await apiInstance
    .get(`view-insuarnce-policy-classes/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});
export const GetInsurancePackages = createAsyncThunk('policy/GetInsurancePackages', async (id) => {
  let result = await apiInstance
    .get(`insurance-packages/${id}`)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});


