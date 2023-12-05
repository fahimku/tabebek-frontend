import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

// packages Main

export const GetPackages = createAsyncThunk('packages/GetPackages', async (body) => {
  let result = await apiInstance
    .post(`package-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPackages = createAsyncThunk('packages/AddPackages', async (body) => {
  let result = await apiInstance
    .post(`add-insuarnce-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePackages = createAsyncThunk('packages/UpdatePackages', async (body) => {
  var urlType = body?.type === 'insurance' ? `update-insuarnce-package/${body.id}` : `update-package/${body.id}`;
  let result = await apiInstance
    .post(urlType, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSinglePackage = createAsyncThunk('packages/ViewSinglePackage', async (id) => {
  let result = await apiInstance
    .get(`view-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePackage = createAsyncThunk('packages/DeletePackage', async (body) => {
  let result = await apiInstance
    .get(`delete-package/${body.actionId}/${body.type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RestorePackageSoftDelete = createAsyncThunk('packages/RestorePackageSoftDelete', async (id) => {
  let result = await apiInstance
    .get(`restore-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// shared packages

export const SearchSharedPackages = createAsyncThunk('packages/SearchSharedPackages', async (body) => {
  let result = await apiInstance
    .post(`search-package-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSharedPackages = createAsyncThunk('packages/GetSharedPackages', async (body) => {
  let result = await apiInstance
    .post(`get-shared-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddSharedPackages = createAsyncThunk('packages/AddSharedPackages', async (body) => {
  let result = await apiInstance
    .post(`add-shared-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateSharedPackage = createAsyncThunk('packages/UpdateSharedPackage', async (body) => {
  let result = await apiInstance
    .post(`update-shared-package/${body.id}`, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteSharedPackage = createAsyncThunk('packages/DeleteSharedPackage', async (body) => {
  let result = await apiInstance
    .get(`delete-shared-package/${body.actionId}/${body.type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleSharedPackage = createAsyncThunk('packages/ViewSingleSharedPackage', async (id) => {
  let result = await apiInstance
    .get(`view-shared-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RestoreSharedPackage = createAsyncThunk('packages/RestoreSharedPackage', async (id) => {
  let result = await apiInstance
    .get(`restore-shared-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SharedPackageTable = createAsyncThunk('packages/SharedPackageTable', async (body) => {
  let result = await apiInstance
    .post(`search-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
