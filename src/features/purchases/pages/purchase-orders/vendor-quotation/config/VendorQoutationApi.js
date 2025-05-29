import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

export const GetAllVendors = createAsyncThunk('vendorQoutation/GetAllVendors', async (body) => {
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

export const GetAllVendorQoutationsList = createAsyncThunk('vendorQoutation/GetAllVendorQoutationsList', async (body) => {
  let result = await apiInstance
    .post('vendor-quotation', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetProductsVendorQuotation = createAsyncThunk(
  'vendorQoutation/GetProductsVendorQuotation',
  async (body) => {
    let result = await apiInstance
      .post('search-product', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddSingleProductVendorQoutation = createAsyncThunk('vendorQoutation/AddSingleProductVendorQoutation', async (id) => {
  let result = await AsyncInstance.get(`view-search-product/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});



export const GetMaterialRequestVendorQuotation = createAsyncThunk(
  'vendorQoutation/GetMaterialRequestVendorQuotation',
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
export const AddSingleMaterialRequestVendorQoutation = createAsyncThunk(
  'vendorQoutation/AddSingleMaterialRequestVendorQoutation',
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


export const GetRequestForQoutationVendorQoutation = createAsyncThunk(
  'vendorQoutation/GetRequestForQoutationVendorQoutation',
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

export const AddSingleRequestQoutationVendorQoutation = createAsyncThunk(
  'vendorQoutation/AddSingleRequestQoutationVendorQoutation',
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

export const AddSingleMaterialRequestVendorQuotation = createAsyncThunk(
  'vendorQoutation/AddSingleMaterialRequestVendorQuotation',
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
export const AddSingleRequestForQoutationVendorQuotation = createAsyncThunk(
  'vendorQoutation/AddSingleMaterialRequestVendorQuotation',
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

export const AddProductRequestForQoutationVendorQuotation = createAsyncThunk(
  'vendorQoutation/AddProductRequestForQoutationVendorQuotation',
  async (id) => {
    let result = await apiInstance
      .get(`quotation-request-item/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const CreateVendorQoutation = createAsyncThunk('vendorQoutation/CreateVendorQoutation', async (body) => {
  let result = await apiInstance.post('draft-vendor-quotation', body)
    .then((response) => {
      return response;
    })
    .catch(error => {
      return error.response;
    });
  return result;
});

export const DeleteVendorQoutation = createAsyncThunk('vendorQoutation/DeleteVendorQoutation', async (id) => {
  let result = await apiInstance
    .get(`delete-vendor-quotation/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const ViewVendorQoutation = createAsyncThunk('vendorQoutation/ViewVendorQoutation', async (id) => {
  let result = await apiInstance
    .get(`view-vendor-quotation/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});


export const UpdateVendorQoutation = createAsyncThunk('vendorQoutation/UpdateVendorQoutation', async ({id,...body}) => {
  let result = await apiInstance
    .post(`update-vendor-quotation/${id}`,body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});