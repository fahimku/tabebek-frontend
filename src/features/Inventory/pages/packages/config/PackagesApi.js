import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

// packages Main

export const GetPackages = createAsyncThunk('packages/GetPackages', async (body) => {
  let result = await AsyncInstance.post(`inventory-package`, body)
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
    .post(`add-inventory-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePackages = createAsyncThunk('packages/UpdatePackages', async (body) => {
  var urlType =
    body?.type === 'insurance' ? `update-insuarnce-package/${body.id}` : `update-inventory-package/${body.id}`;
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
    .get(`view-inventory-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteMultiplePackage = createAsyncThunk('packages/DeleteMultiplePackage', async (body) => {
  let result = await apiInstance
    .post(`delete-multiple-inventory-package`, body)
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
    .get(`delete-inventory-package/${body.actionId}/${body.type}`)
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
    .get(`restore-inventory-package/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SubClassificationWiseServices = createAsyncThunk('packages/SubClassificationWiseServices', async (id) => {
  let result = await AsyncInstance.get(`sub-classification-services/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignPackageToBranch = createAsyncThunk('packages/AssignPackageToBranch', async (body) => {
  let result = await apiInstance
    .post(`assign-package-to-branch`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAssignPackageToBranch = createAsyncThunk('packages/GetAssignPackageToBranch', async (id) => {
  let result = await apiInstance
    .get(`assign-package-branch/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignPackageToConsent = createAsyncThunk('packages/AssignPackageToConsent', async (body) => {
  let result = await apiInstance
    .post(`assign-package-to-consent`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAssignPackageToConsent = createAsyncThunk('packages/GetAssignPackageToConsent', async (id) => {
  let result = await apiInstance
    .get(`assign-package-consent/${id}`)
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
export const ExportInventoryPackages = createAsyncThunk('packages/ExportInventoryPackages', async (body) => {
  let result = await apiInstance
    .post(`export-inventory-packages`, body)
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
export const assignMultipleInventoryPackages = createAsyncThunk(
  'packages/assignMultipleInventoryPackages',
  async (body) => {
    let result = await apiInstance
      .post(`assign-multiple-inventory-package`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
export const RestoreMultiplePackages = createAsyncThunk('packages/RestoreMultiplePackages', async (body) => {
  let result = await apiInstance
    .post(`restore-multiple-inventory-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ImportInventoryPackages = createAsyncThunk('services/ImportInventoryPackages', async (body) => {
  let result = await apiInstance
    .post(`import-inventory-package`, { packages: body })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const AssignInsuranceCreditorPackages = createAsyncThunk(
  'services/AssignInsuranceCreditorPackages',
  async (body) => {
    console.log('calling mer');
    let result = await apiInstance
      .post(`assign-insurance-creditor-packages`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
