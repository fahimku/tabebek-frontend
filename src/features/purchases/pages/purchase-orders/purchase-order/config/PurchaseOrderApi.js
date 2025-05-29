import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetAllVendors = createAsyncThunk('purchaseOrder/GetAllVendors', async (body) => {
  let result = await apiInstance
    .post('filter-purchase-vendor', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAllPurchaseOrder = createAsyncThunk('purchaseOrder/GetAllPurchaseOrder', async (body) => {
  let result = await apiInstance
    .post('purchase-orders', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetProductsPurchaseOrder = createAsyncThunk('purchaseOrder/GetProductsPurchaseOrder', async (body) => {
  let result = await apiInstance
    .post('search-product', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetMaterialRequestPurchaseOrder = createAsyncThunk(
  'purchaseOrder/GetMaterialRequestPurchaseOrder',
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

export const GetRequestForQoutationPurchaseOrder = createAsyncThunk(
  'purchaseOrder/GetRequestForQoutationPurchaseOrder',
  async (body) => {
    let result = await apiInstance
      .post('search-quotation-request', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const GetVendorQoutationPurchaseOrder = createAsyncThunk(
  'purchaseOrder/GetVendorQoutationPurchaseOrder',
  async (body) => {
    let result = await apiInstance
      .post('search-vendor-quotation', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);
export const AddSingleProductPurchaseOrder = createAsyncThunk(
  'purchaseOrder/AddSingleProductPurchaseOrder',
  async (id) => {
    let result = await apiInstance
      .get(`view-search-product/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddSingleMaterialRequestPurchaseOrder = createAsyncThunk(
  'purchaseOrder/AddSingleMaterialRequestPurchaseOrder',
  async (id) => {
    let result = await apiInstance
      .get(`view-material-request/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);
export const AddSingleRequestForQoutationPurchaseOrder = createAsyncThunk(
  'purchaseOrder/AddSingleRequestForQoutationPurchaseOrder',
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
export const AddSingleVendorQoutationPurchaseOrder = createAsyncThunk(
  'purchaseOrder/AddSingleVendorQoutationPurchaseOrder',
  async (id) => {
    let result = await apiInstance
      .get(`view-vendor-quotation/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddVendorQoutationItemPurchaseOrder = createAsyncThunk(
  'purchaseOrder/AddVendorQoutationItemPurchaseOrder',
  async (id) => {
    let result = await apiInstance
      .get(`vendor-quotation-item/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddPurchaseOrder = createAsyncThunk('purchaseOrder/AddPurchaseOrder', async (body) => {
  let result = await apiInstance
    .post(`draft-purchase-order`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ViewPurchaseOrder = createAsyncThunk('purchaseOrder/ViewPurchaseOrder', async (id) => {
  let result = await apiInstance
    .get(`view-purchase-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdatePurchaseOrder = createAsyncThunk('purchaseOrder/UpdatePurchaseOrder', async ({id,...body}) => {
  let result = await apiInstance
    .post(`update-purchase-order/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeletePurchaseOrder = createAsyncThunk('purchaseOrder/DeletePurchaseOrder', async (body) => {
  let result = await apiInstance
    .post(`delete-purchase-order/${body?.id}`,body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const CloseOnHoldStatusPurchaseOrder = createAsyncThunk(
  'purchaseOrder/CloseOnHoldStatusPurchaseOrder',
  async ({ id, ...body }) => {
    let result = await apiInstance
      .post(`close-purchase-order/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const ReopenStatusPurchaseOrder = createAsyncThunk('purchaseOrder/ReopenStatusPurchaseOrder', async (id) => {
  let result = await apiInstance
    .get(`reopen-purchase-order/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const CancelStatusPurchaseOrder = createAsyncThunk(
  'purchaseOrder/CancelStatusPurchaseOrder',
  async ({ id, ...body }) => {
    let result = await apiInstance
      .post(`cancel-purchase-orders/${id}`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);