import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

// cash service orders Apis

export const SoItemMoveBulk = createAsyncThunk('cashso/SoItemMoveBulk', async (body) => {
  let result = await apiInstance
    .post(`so-item-move-bulk`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleServiceOrder = createAsyncThunk('cashso/GetSingleServiceOrder', async (id) => {
  let result = await AsyncInstance.get(`draft-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetApprovedServiceOrderView = createAsyncThunk('cashso/GetApprovedServiceOrderView', async (id) => {
  let result = await AsyncInstance.get(`approve-service-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateCashServiceOrder = createAsyncThunk('cashso/UpdateCashServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`update-service-order/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SOApprovedPrint = createAsyncThunk('cashso/SOApprovedPrint', async (id) => {
  let result = await apiInstance
    .get(`service-orders-print/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateCashServiceOrder = createAsyncThunk('cashso/CreateCashServiceOrder', async (body) => {
  let result = await AsyncInstance.post(`create-service-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetRefrralServiceOrder = createAsyncThunk('cashso/GetRefrralServiceOrder', async (id) => {
  let result = await apiInstance
    .get(`view-appointment-referral/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AmendCashServiceOrder = createAsyncThunk('cashso/AmendCashServiceOrder', async (body) => {
  let result = await apiInstance
    .post(`amend-service-order/${body?.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BranchSOInvestigation = createAsyncThunk('cashso/BranchSOInvestigation', async (body) => {
  let result = await AsyncInstance.post(`branch-services-investigation`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchSOProducts = createAsyncThunk('cashso/GetBranchSOProducts', async (body) => {
  let result = await AsyncInstance.post(`branch-product`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchSingleSOProduct = createAsyncThunk('cashso/GetBranchSingleSOProduct', async (body) => {
  let result = await apiInstance
    .post(`view-branch-product`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchProductCategories = createAsyncThunk('cashso/GetBranchProductCategories', async (body) => {
  let result = await AsyncInstance.get(`child-inventory-category`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchProductUnitTypes = createAsyncThunk('cashso/GetBranchProductUnitTypes', async (body) => {
  let result = await AsyncInstance.get(`child-inventory-category`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
