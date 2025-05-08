import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../../../config/AsyncAxiosInstance';
import apiInstance from '../../../../../config/AxiosInstance';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

// services Main

export const ServiceType = createAsyncThunk('services/ServiceType', async () => {
  let result = await AsyncInstance.get(`service-type`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ImportInventoryServices = createAsyncThunk('services/ImportInventoryServices', async (body) => {
  let result = await apiInstance
    .post(`import-inventory-services`, { services: body })
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BUServiceClassification = createAsyncThunk('services/BUServiceClassification', async () => {
  let result = await AsyncInstance.get(`inventory-classification`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const BUServiceSubClassification = createAsyncThunk('services/BUServiceSubClassification', async (id) => {
  let result = await AsyncInstance.get(`sub-classifications/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const BusinessUnitTax = createAsyncThunk('services/BusinessUnitTax', async () => {
  let result = await AsyncInstance.get(`business-unit-tax`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteMultipleService = createAsyncThunk('services/DeleteMultipleService', async (body) => {
  let result = await AsyncInstance.post(`delete-multiple-inventory-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetServices = createAsyncThunk('services/GetServices', async (body) => {
  let result = await AsyncInstance.post(`inventory-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddServices = createAsyncThunk('services/AddServices', async (body) => {
  let result = await apiInstance
    .post(`add-inventory-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateServices = createAsyncThunk('services/UpdateServices', async (body) => {
  let result = await apiInstance
    .post(`update-inventory-service/${body.id}`, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleService = createAsyncThunk('services/ViewSingleService', async (id) => {
  let result = await apiInstance
    .get(`view-inventory-service/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteService = createAsyncThunk('services/DeleteService', async (body) => {
  let result = await apiInstance
    .get(`delete-inventory-service/${body.actionId}/${body.type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RestoreMultipleSoftDelete = createAsyncThunk('services/RestoreMultipleSoftDelete', async (body) => {
  let result = await apiInstance
    .post(`restore-multiple-inventory-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const RestoreSoftDelete = createAsyncThunk('services/RestoreSoftDelete', async (id) => {
  let result = await apiInstance
    .get(`restore-inventory-service/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// shared services

export const GetSharedOtherBusinessUnit = createAsyncThunk('services/GetSharedOtherBusinessUnit', async () => {
  let result = await apiInstance
    .get(`other-business-unit`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SearchSharedServices = createAsyncThunk('services/SearchSharedServices', async (body) => {
  let result = await apiInstance
    .post(`search-service-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSharedServices = createAsyncThunk('services/GetSharedServices', async (body) => {
  let result = await apiInstance
    .post(`get-shared-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddSharedServices = createAsyncThunk('services/AddSharedServices', async (body) => {
  let result = await apiInstance
    .post(`add-shared-service`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateSharedServices = createAsyncThunk('services/UpdateSharedServices', async (body) => {
  let result = await apiInstance
    .post(`update-shared-service/${body.id}`, body.data)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteSharedServices = createAsyncThunk('services/DeleteSharedServices', async (body) => {
  let result = await apiInstance
    .get(`delete-shared-service/${body.actionId}/${body.type}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleSharedService = createAsyncThunk('services/ViewSingleSharedService', async (id) => {
  let result = await apiInstance
    .get(`view-shared-service/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RestoreSharedService = createAsyncThunk('services/RestoreSharedService', async (id) => {
  let result = await apiInstance
    .get(`restore-shared-service/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SharedServiceTable = createAsyncThunk('services/SharedServiceTable', async (body) => {
  let result = await apiInstance
    .post(`search-service-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const SharedBUClassification = createAsyncThunk('services/SharedBUClassification', async (id) => {
  let result = await apiInstance
    .get(`classifications/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SharedBUSubClassification = createAsyncThunk('services/SharedBUSubClassification', async (id) => {
  let result = await apiInstance
    .get(`sub-classifications/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const SubClassificationBranchWise = createAsyncThunk('services/SubClassificationBranchWise', async (id) => {
  let result = await apiInstance
    .get(`sub-classification-branch/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const AssignServicesToBranch = createAsyncThunk('services/AssignServicesToBranch', async (body) => {
  let result = await apiInstance
    .post(`assign-services-to-branch`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAssignServicesToBranch = createAsyncThunk('services/GetAssignServicesToBranch', async (id) => {
  let result = await apiInstance
    .get(`assign-services-branch/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const AssignServicesToConsentForms = createAsyncThunk('services/AssignServicesToConsentForms', async (body) => {
  let result = await apiInstance
    .post(`assign-services-to-consent`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const GetAssignServicesToConsentForms = createAsyncThunk(
  'services/GetAssignServicesToConsentForms',
  async (id) => {
    let result = await apiInstance
      .get(`assign-services-consent/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const assignMultipleInventoryService = createAsyncThunk(
  'services/assignMultipleInventoryService',
  async (body) => {
    let result = await apiInstance
      .post(`assign-multiple-inventory-service`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const DeleteAssignServicesToBranch = createAsyncThunk('services/DeleteAssignServicesToBranch', async (body) => {  
  let result = await apiInstance
    .post(`delete-assign-services-branch`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// SETTING START FROM HERE
export const updateServiceSetting = createAsyncThunk('services/updateServiceSetting', async ({ id, ...body }) => {
  let result = await apiInstance
    .post(`update-service-setting/${id}`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const getServiceSetting = createAsyncThunk('services/serviceSetting', async (id) => {
  let result = await apiInstance
    .get(`service-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});


export const labInvestigationListInServices = createAsyncThunk('services/labInvestigationListInServices', async (body) => {
  let result = await AsyncInstance.post(`lab-investigation-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const labInvestigationDeleteServices = createAsyncThunk('services/labInvestigationDeleteServices', async ({id}) => {  
  let result = await apiInstance
    .get(`delete-inventory-service-investigation/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const labInvestigationServicesListBranch = createAsyncThunk('services/labInvestigationServicesListBranch', async (id) => {  
  let result = await apiInstance
    .get(`inventory-service-investigation/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetInventoryAccounts = createAsyncThunk('services/GetInventoryAccounts', async (body) => {
  let result = await AsyncInstance.get(`inventory-accounts`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const addUpdateInventorySetting = createAsyncThunk('services/addUpdateInventorySetting', async (body) => {
  let result = await apiInstance
    .post(`assign-inventory-account`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetServiceTemplateNote = createAsyncThunk('services/GetServiceTemplateNote', async ({id}) => {  
  let result = await apiInstance
    .get(`get-service-template-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewGlobalTemplateNote = createAsyncThunk('services/ViewGlobalTemplateNote', async (body) => {
  let result = await apiInstance
    .post(`global-template-note`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const AssignServiceTemplateNote = createAsyncThunk('services/AssignServiceTemplateNote', async (body) => {
  let result = await apiInstance
    .post(`assign-service-template-note`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeleteServiceTemplateNote = createAsyncThunk('services/DeleteServiceTemplateNote', async (body) => {  
  let result = await apiInstance
    .post(`delete-service-template-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPackageTemplateNote = createAsyncThunk('services/GetServiceTemplateNote', async ({id}) => {  
  let result = await apiInstance
    .get(`get-package-template-note/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AssignPackageTemplateNote = createAsyncThunk('services/AssignPackageTemplateNote', async (body) => {
  let result = await apiInstance
    .post(`assign-package-template-note`, body)
    .then(function (response) {
      return response;
    })
    .catch(function (error) {
      return error.response;
    });

  return result;
});

export const DeletePackageTemplateNote = createAsyncThunk('services/DeletePackageTemplateNote', async (body) => {  
  let result = await apiInstance
    .post(`delete-package-template-note`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});