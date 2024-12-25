import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import { DownloadImageLink } from '../../../../../constants/helper';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

// packages Main

export const GetPTs = createAsyncThunk('customers/GetPTs', async () => {
  let result = await apiInstance
    .get(`get-business-unit-payment-terms`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ChangeCustomerStatus = createAsyncThunk('customers/ChangeCustomerStatus', async (id) => {
  let result = await apiInstance
    .get(`change-customer-status/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetCustomers = createAsyncThunk('customers/GetCustomers', async (body) => {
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

export const AddCustomer = createAsyncThunk('customers/AddCustomer', async (body) => {
  let result = await apiInstance
    .post(`add-customer`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchCustomerGroup = createAsyncThunk('customers/SearchCustomerGroup', async (id) => {
  let result = await apiInstance
    .get(`search-customer-group`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const InsuranceCustomer = createAsyncThunk('customers/InsuranceCustomer', async (id) => {
  let result = await apiInstance
    .get(`insurance-customer`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewCustomer = createAsyncThunk('customers/ViewCustomer', async (id) => {
  let result = await apiInstance
    .get(`view-customer/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateCustomer = createAsyncThunk('customers/UpdateCustomer', async (body) => {
  let result = await apiInstance
    .post(`update-customer/${body.id}`, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const StoreCustomerContact = createAsyncThunk('customers/StoreCustomerContact', async (body) => {
  let result = await apiInstance
    .post(`store-customer-contact`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const StoreCustomerTax = createAsyncThunk('customers/StoreCustomerTax', async (body) => {
  let result = await apiInstance
    .post(`store-customer-tax`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CustomerTax = createAsyncThunk('customers/CustomerTax', async (id) => {
  let result = await apiInstance
    .get(`customer-tax/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const customerContact = createAsyncThunk('customers/customerContact', async (id) => {
  let result = await apiInstance
    .get(`customer-contact/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteCustomer = createAsyncThunk('customers/DeleteCustomer', async (id) => {
  let result = await apiInstance
    .get(`delete-customer/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBranchWarehouse = createAsyncThunk('customer/GetBranchWarehouse', async (id) => {
  let result = await apiInstance
    .get(`branch-warehouse/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchProduct = createAsyncThunk('customer/SearchProduct', async (body) => {
  let result = await apiInstance
    .post(`search-product`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleProduct = createAsyncThunk('customer/GetSingleProduct', async (id) => {
  let result = await apiInstance
    .get(`view-search-product/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddMaterialRequest = createAsyncThunk('customer/AddMaterialRequest', async (body) => {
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

export const GetAllMaterialRequest = createAsyncThunk('customer/GetAllMaterialRequest', async (body) => {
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
export const DeleteMaterialRequest = createAsyncThunk('customer/DeleteMaterialRequest', async (id) => {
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

export const UpdateMaterialRequest = createAsyncThunk('customer/UpdateMaterialRequest', async ({id , ...body}) => {
  let result = await apiInstance
    .post(`update-material-request/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleMaterialRequest = createAsyncThunk('customer/GetSingleMaterialRequest', async (id) => {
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