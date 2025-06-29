import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

{
  /*Level Apis*/
}
export const GetAllLevels = createAsyncThunk('accounts/GetAllLevels', async (body) => {
  let result = await apiInstance
    .post(`account-level`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddLevel = createAsyncThunk('accounts/AddLevel', async (body) => {
  let result = await apiInstance
    .post('add-account-level', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateLevel = createAsyncThunk('accounts/UpdateLevel', async (body) => {
  var urlType = `update-account-level/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleLevel = createAsyncThunk('accounts/ViewSingleLevel', async (id) => {
  let result = await apiInstance
    .get(`view-level/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteLevel = createAsyncThunk('accounts/DeleteLevel', async (body) => {
  let result = await apiInstance
    .get(`delete-account-level/${body.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
{
  /*Category Apis*/
}
export const GetAllCategory = createAsyncThunk('accounts/GetAllCategory', async (body) => {
  let result = await AsyncInstance.post(`account-category`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddCategory = createAsyncThunk('accounts/AddCategory', async (body) => {
  let result = await apiInstance
    .post('add-account-category', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateCategory = createAsyncThunk('accounts/UpdateCategory', async (body) => {
  var urlType = `update-account-category/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleCategory = createAsyncThunk('accounts/ViewSingleCategory', async (id) => {
  let result = await apiInstance
    .get(`view-category/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteCategory = createAsyncThunk('accounts/DeleteCategory', async (id) => {
  let result = await apiInstance
    .get(`delete-account-category/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAccountTypesTree = createAsyncThunk('accounts/GetAccountTypesTree', async (id) => {
  let result = await apiInstance
    .get(`account-category-tree-view`)

    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
{
  /*Accounts Apis*/
}
export const GetAllAccounts = createAsyncThunk('accounts/GetAllAccounts', async (body) => {
  let result = await AsyncInstance.post(`chart-of-account`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAllAccountsTree = createAsyncThunk('accounts/GetAllAccountsTree', async () => {
  let result = await apiInstance
    // .post(`chart-of-account-tree-view`, body)   accounts-tree-view
    .get(`accounts-tree-view`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetParantAccounts = createAsyncThunk('accounts/GetParantAccounts', async (body) => {
  let result = await apiInstance
    .get(`parent-chart-account?search=${body}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAccountTypes = createAsyncThunk('accounts/GetAccountTypes', async (id) => {
  let result = await AsyncInstance.get(`account-type?category_id=${id}`)

    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAllAccountForSearch = createAsyncThunk('accounts/GetAllAccountForSearch', async () => {
  let result = await AsyncInstance.get(`parent-chart-account?search=`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const AddAccounts = createAsyncThunk('accounts/AddAccounts', async (body) => {
  let result = await apiInstance
    .post('create-chart-account', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateAccounts = createAsyncThunk('accounts/UpdateAccounts', async (body) => {
  var urlType = `update-chart-account/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePaymentStatus = createAsyncThunk('accounts/UpdatePaymentStatus', async (obj) => {
  let result = await apiInstance
    .get(`chart-account-accept-payment-status/${obj.id}/${obj.status}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAccountById = createAsyncThunk('accounts/GetAccountById', async (obj) => {
  let result = await apiInstance
    .get(`add-chart-of-account/${obj?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
{
  /*CostCenter Apis*/
}
export const GetAllCostCenter = createAsyncThunk('accounts/GetAllCostCenter', async (body) => {
  let result = await AsyncInstance.post(`chart-of-account`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAllCostCenterTree = createAsyncThunk('accounts/GetAllCostCenterTree', async () => {
  let result = await apiInstance
    .post(`cost-center`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetParantCostCenter = createAsyncThunk('accounts/GetParantCostCenter', async (body) => {
  let result = await apiInstance
    .get(`parent-cost-center?search=${body}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const ViewSingleForEdit = createAsyncThunk('accounts/ViewSingleForEdit', async (body) => {
  console.log('ViewSingleForEdit0', body.id);
  let result = await apiInstance
    .get(`view-cost-center/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddCostCenter = createAsyncThunk('accounts/AddCostCenter', async (body) => {
  let result = await apiInstance
    .post('create-cost-center', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateCostCenter = createAsyncThunk('accounts/UpdateCostCenter', async (body) => {
  var urlType = `update-cost-center/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAllCostCenterForSearch = createAsyncThunk('accounts/GetAllCostCenterForSearch', async () => {
  let result = await AsyncInstance.get(`parent-cost-center`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAddChildDetails = createAsyncThunk('accounts/GetAddChildDetails', async (obj) => {
  let result = await apiInstance
    .get(`parent-cost-center-business-unit/${obj?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteCostCenter = createAsyncThunk('accounts/DeleteCostCenter', async (id) => {
  let result = await apiInstance
    .get(`delete-cost-center/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// account setting get api call
export const getAccountSettingType = createAsyncThunk('accounts/getAccountSettingType', async (body) => {
  let result = await apiInstance

    .post(`account-setting-type`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// account setting get api call
export const addUpdateAccountSetting = createAsyncThunk('accounts/addUpdateAccountSetting', async (body) => {
  let result = await apiInstance
    .post(`add-update-account-seeting`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// search-chart-account for dropdown
export const getChartAccountsDropdown = createAsyncThunk('accounts/getChartAccountsDropdown', async (search = '') => {
  let result = await apiInstance
    .get(`search-chart-account?search=${search}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
// Accounts tags

export const GetAccTags = createAsyncThunk('accounts/GetAccTags', async (body) => {
  let result = await apiInstance
    .post(`account-tags`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddTag = createAsyncThunk('accounts/AddTag', async (body) => {
  let result = await apiInstance
    .post('add-account-tag', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateTag = createAsyncThunk('accounts/UpdateTag', async (body) => {
  var urlType = `update-account-tag/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleTag = createAsyncThunk('accounts/ViewSingleTag', async (id) => {
  let result = await apiInstance
    .get(`view-account-tag/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteSingleTag = createAsyncThunk('accounts/DeleteSingleTag', async (id) => {
  let result = await apiInstance
    .get(`delete-account-tag/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AccountTypeDnd = createAsyncThunk('accounts/AccountTypeDnd', async (body) => {
  let result = await AsyncInstance.post(`position-account-category`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});


export const ChartOfAccountDnd = createAsyncThunk('accounts/ChartOfAccountDnd', async (body) => {
  let result = await AsyncInstance.post(`position-chart-of-account`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
