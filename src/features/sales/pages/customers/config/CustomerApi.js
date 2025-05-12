import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import { DownloadImageLink } from '../../../../../constants/helper';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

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
    .post(`get-customer`, body)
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

export const GetCustomerLedger = createAsyncThunk('customers/GetCustomerLedger', async (body) => {
  let result = await AsyncInstance.post(`customer-ledger`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
