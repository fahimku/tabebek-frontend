import { createAsyncThunk } from '@reduxjs/toolkit';

import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// services Main

export const GetMaterialRequests = createAsyncThunk('materialRequest/GetMaterialRequests', async (body) => {
  let result = await apiInstance
    .post(`material-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchWarehouse = createAsyncThunk('materialRequest/BranchWarehouse', async (id) => {
  let result = await AsyncInstance.get(`branch-warehouse/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchProduct = createAsyncThunk('materialRequest/SearchProductList', async (body) => {
  // let result = await AsyncInstance.post(`search-product`, body)
  let result = await AsyncInstance.post(`find-product`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleProduct = createAsyncThunk('materialRequest/GetSingleProduct', async (id) => {
  // let result = await AsyncInstance.get(`view-search-product/${id}`)
  let result = await AsyncInstance.get(`view-find-product/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddMaterialRequest = createAsyncThunk('materialRequest/AddMaterialRequest', async (body) => {
  let result = await apiInstance
    .post(`add-material-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetBranchUsersMtReq = createAsyncThunk(
  'materialRequest/GetBranchUsersMtReq',
  async (id) =>
    await AsyncInstance.get(`branch-user/${id}`)
      .then((response) => response)
      .catch((error) => error.response)
);

export const GetStaffWarehouse = createAsyncThunk('materialRequest/GetStaffWarehouse', async (body) => {
  let result = await AsyncInstance.post(`staff-warehouse`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAllMaterialRequest = createAsyncThunk('materialRequest/GetAllMaterialRequest', async (body) => {
  let result = await apiInstance
    .post(`material-request`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteMaterialRequest = createAsyncThunk('materialRequest/DeleteMaterialRequest', async (id) => {
  let result = await apiInstance
    .get(`delete-material-request/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateMaterialRequest = createAsyncThunk(
  'materialRequest/UpdateMaterialRequest',
  async ({ id, ...body }) => {
    let result = await apiInstance
      .post(`update-material-request/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetSingleMaterialRequest = createAsyncThunk('materialRequest/GetSingleMaterialRequest', async (id) => {
  let result = await apiInstance
    .get(`view-material-request/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchPurchaseProducts = createAsyncThunk('materialRequest/SearchPurchaseProducts', async (text) => {
  let result = await apiInstance
    .get(`purchase-product-search/${text}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
