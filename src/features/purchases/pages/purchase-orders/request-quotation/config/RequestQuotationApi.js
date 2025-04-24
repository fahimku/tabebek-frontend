import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from 'src/config/AxiosInstance';

export const GetRequsetQuotation = createAsyncThunk('requestQuotation/GetRequsetQuotation', async (body) => {
  let result = await apiInstance
    .post('quotation-request', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetSupliersRequestQuotation = createAsyncThunk(
  'requestQuotation/GetSupliersRequestQuotation',
  async (body) => {
    let result = await apiInstance
      .post('filter-purchase-vendor', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const GetProductsRequstQuotation = createAsyncThunk(
  'requestQuotation/GetProductsRequstQuotation',
  async (body) => {
    let result = await apiInstance
      .post('find-product', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);



export const GetMaterialRequestRequstQuotation = createAsyncThunk(
  'requestQuotation/GetMaterialRequestRequstQuotation',
  async (body) => {
    let result = await apiInstance
      .post('search-material-request', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddProductItemRequestQuotation = createAsyncThunk(
  'requestQuotation/AddProductItemRequestQuotation',
  async (id) => {
    let result = await apiInstance
      .get(`view-find-product/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);
export const AddProductMaterialRequestQuotation = createAsyncThunk(
  'requestQuotation/AddProductMaterialRequestQuotation',
  async (id) => {
    let result = await apiInstance
      .get(`material-request-item/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);


export const CreateRequestquotation = createAsyncThunk('requestQuotation/CreateRequestquotation', async (body) => {
  let result = await apiInstance
    .post(`draft-quotation-request`,body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ViewSingleDraftRequestQuotation = createAsyncThunk(
  'requestQuotation/ViewSingleDraftRequestQuotation',
  async (id) => {
    let result = await apiInstance
      .get(`view-quotation-request/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);


export const UpdateRequestQuotation = createAsyncThunk('requestQuotation/UpdateRequestQuotation', async (obj) => {
  let result = await apiInstance
    .post(`update-quotation-request/${obj.id}`,obj.body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeleteRequestQoutation = createAsyncThunk('requestQuotation/DeleteRequestQoutation', async (id) => {
  let result = await apiInstance
    .get(`delete-quotation-request/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetSingleMaterialRequest = createAsyncThunk('materialRequest/GetSingleMaterialRequest', async (id) => {
  let result = await apiInstance
    .get(`material-request-item/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
