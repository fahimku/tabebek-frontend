import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

// offers Main

export const GetPackages = createAsyncThunk('offers/GetPackages', async (body) => {
  let result = await AsyncInstance.post(`inventory-package`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPackages = createAsyncThunk('offers/AddPackages', async (body) => {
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

export const UpdatePackages = createAsyncThunk('offers/UpdatePackages', async (body) => {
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

export const ViewSinglePackage = createAsyncThunk('offers/ViewSinglePackage', async (id) => {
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

export const DeleteMultiplePackage = createAsyncThunk('offers/DeleteMultiplePackage', async (body) => {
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
export const DeletePackage = createAsyncThunk('offers/DeletePackage', async (body) => {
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

export const RestorePackageSoftDelete = createAsyncThunk('offers/RestorePackageSoftDelete', async (id) => {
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

export const SubClassificationWiseServices = createAsyncThunk('offers/SubClassificationWiseServices', async (id) => {
  let result = await AsyncInstance.get(`sub-classification-services/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignPackageToBranch = createAsyncThunk('offers/AssignPackageToBranch', async (body) => {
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

export const GetAssignPackageToBranch = createAsyncThunk('offers/GetAssignPackageToBranch', async (id) => {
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

export const AssignPackageToConsent = createAsyncThunk('offers/AssignPackageToConsent', async (body) => {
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

export const GetAssignPackageToConsent = createAsyncThunk('offers/GetAssignPackageToConsent', async (id) => {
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

// shared offers

export const SearchSharedPackages = createAsyncThunk('offers/SearchSharedPackages', async (body) => {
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

export const GetSharedPackages = createAsyncThunk('offers/GetSharedPackages', async (body) => {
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

export const AddSharedPackages = createAsyncThunk('offers/AddSharedPackages', async (body) => {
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

export const UpdateSharedPackage = createAsyncThunk('offers/UpdateSharedPackage', async (body) => {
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

export const DeleteSharedPackage = createAsyncThunk('offers/DeleteSharedPackage', async (body) => {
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

export const ViewSingleSharedPackage = createAsyncThunk('offers/ViewSingleSharedPackage', async (id) => {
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

export const RestoreSharedPackage = createAsyncThunk('offers/RestoreSharedPackage', async (id) => {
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
export const ExportInventoryPackages = createAsyncThunk('offers/ExportInventoryPackages', async (body) => {
  let result = await apiInstance
    .post(`export-inventory-offers`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SharedPackageTable = createAsyncThunk('offers/SharedPackageTable', async (body) => {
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
  'offers/assignMultipleInventoryPackages',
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
export const RestoreMultiplePackages = createAsyncThunk('offers/RestoreMultiplePackages', async (body) => {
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
    .post(`import-inventory-package`, { offers: body })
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
      .post(`assign-insurance-creditor-offers`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
