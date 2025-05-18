import { createAsyncThunk } from '@reduxjs/toolkit';
import apiInstance from '../../../../config/AxiosInstance';
import AsyncInstance from 'src/config/AsyncAxiosInstance';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

export const GetBusinessUnitTypes = createAsyncThunk('businessUnitProfile/GetBusinessUnitTypes', async () => {
  let result = await apiInstance
    .get(`business-unit-type`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBusinessUnitListing = createAsyncThunk('businessUnitProfile/GetBusinessUnitListing', async (body) => {
  let result = await apiInstance
    .post(`get-business-unit`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateBusinessUnit = createAsyncThunk('businessUnitProfile/CreateBusinessUnit', async (body) => {
  let result = await apiInstance
    .post(`add-business-unit`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleBusinessUnit = createAsyncThunk('businessUnitProfile/GetSingleBusinessUnit', async (id) => {
  let result = await apiInstance
    .get(`view-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateBusinessUnit = createAsyncThunk('businessUnitProfile/UpdateBusinessUnit', async (body) => {
  let result = await apiInstance
    .post(`update-business-unit/${body.id}`, body.profile)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBusinessUnitDocs = createAsyncThunk('businessUnitProfile/GetBusinessUnitDocs', async (body) => {
  let result = await apiInstance
    .post(`get-document/business_unit_document/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddBusinessDoc = createAsyncThunk('businessUnitProfile/AddBusinessDoc', async (body) => {
  let result = await apiInstance
    .post(`uplode-document`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateBusinessUnitDoc = createAsyncThunk('businessUnitProfile/UpdateBusinessUnitDoc', async (body) => {
  let result = await apiInstance
    .post(`update-document/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// Classification Apis

export const AddClassifications = createAsyncThunk('businessUnitProfile/AddClassifications', async (body) => {
  let result = await apiInstance
    .post(`add-classification`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassification = createAsyncThunk('businessUnitProfile/GetClassification', async (id) => {
  let result = await AsyncInstance.get(`get-classification/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSubClassification = createAsyncThunk('businessUnitProfile/GetSubClassification', async (body) => {
  let result = await apiInstance
    .post(`get-sub-classification/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteClassification = createAsyncThunk('businessUnitProfile/DeleteClassification', async (body) => {
  let result = await apiInstance
    .post(`delete-classification/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateClassification = createAsyncThunk('businessUnitProfile/UpdateClassification', async (body) => {
  let result = await apiInstance
    .post(`update-classification/${body.id}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// speciality Apis

export const GetGlobalSpecialities = createAsyncThunk('businessUnitProfile/GetGlobalSpecialities', async () => {
  let result = await apiInstance
    .get(`inventory-speciality`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSubSpecialities = createAsyncThunk('businessUnitProfile/GetSubSpecialities', async (id) => {
  let result = await apiInstance
    .get(`get-sub-speciality/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBusinessUnitSpecialities = createAsyncThunk(
  'businessUnitProfile/GetBusinessUnitSpecialities',
  async (id) => {
    let result = await apiInstance
      .get(`branch-speciality/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const AddBUSpeciality = createAsyncThunk('businessUnitProfile/AddBUSpeciality', async (body) => {
  let result = await apiInstance
    .post(`add-speciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleSpeciality = createAsyncThunk('businessUnitProfile/GetSingleSpeciality', async (id) => {
  let result = await apiInstance
    .get(`view-speciality/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateBUSpeciality = createAsyncThunk('businessUnitProfile/UpdateBUSpeciality', async (body) => {
  let result = await apiInstance
    .post(`update-speciality/${body?.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeleteSpeciality = createAsyncThunk('businessUnitProfile/DeleteSpeciality', async (id) => {
  let result = await apiInstance
    .get(`delete-speciality/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

// General Settings

export const GetGeneralSettings = createAsyncThunk('businessUnitProfile/GetGeneralSettings', async (id) => {
  let result = await apiInstance
    .get(`get-general-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateGeneralSettings = createAsyncThunk('businessUnitProfile/UpdateGeneralSettings', async (body) => {
  let result = await apiInstance
    .post(`update-general-setting/${body.id}/business_general_setting`, body.settingObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBUGenSettingsObjs = createAsyncThunk('businessUnitProfile/GetBUGenSettingsObjs', async () => {
  let result = await apiInstance
    .get(`general-common-setting/business_gen_setting`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// integrations

export const GetIntegrations = createAsyncThunk('businessUnitProfile/GetIntegrations', async (id) => {
  let result = await apiInstance
    .get(`integrations-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateWaseelIntegrations = createAsyncThunk(
  'businessUnitProfile/UpdateWaseelIntegrations',
  async (body) => {
    let result = await apiInstance
      .post(`update-general-setting/${body.id}/waseel_gateway`, body.waseelObj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const UpdateTwillioIntegrations = createAsyncThunk(
  'businessUnitProfile/UpdateTwillioIntegrations',
  async (body) => {
    let result = await apiInstance
      .post(`update-general-setting/${body.id}/twillo_gateway`, body.twillioObj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const UpdateUnifonicIntegrations = createAsyncThunk(
  'businessUnitProfile/UpdateUnifonicIntegrations',
  async (body) => {
    let result = await apiInstance
      .post(`update-general-setting/${body.id}/unifonic_gateway`, body.unifonicObj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const UpdateMsegatIntegrations = createAsyncThunk(
  'businessUnitProfile/UpdateMsegatIntegrations',
  async (body) => {
    let result = await apiInstance
      .post(`update-general-setting/${body.id}/msegat_gateway`, body.msegatObj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

// social Media

export const GetSocialMedia = createAsyncThunk('businessUnitProfile/GetSocialMedia', async (id) => {
  let result = await apiInstance
    .get(`get-social-media/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateSocialMedia = createAsyncThunk('businessUnitProfile/UpdateSocialMedia', async (body) => {
  let result = await apiInstance
    .post(`add-update-social-media`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
// Calender

export const GetClinicalTime = createAsyncThunk('businessUnitProfile/GetClinicalTime', async (id) => {
  let result = await apiInstance
    .get(`get-clinic-timing/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleClinicalTime = createAsyncThunk('businessUnitProfile/SingleClinicalTime', async (id) => {
  let result = await apiInstance
    .get(`view-clinic-timing/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddClinicalTime = createAsyncThunk('businessUnitProfile/AddClinicalTime', async (body) => {
  let result = await apiInstance
    .post(`add-clinic-timing`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateClinicalTime = createAsyncThunk('businessUnitProfile/UpdateClinicalTime', async (body) => {
  let result = await apiInstance
    .post(`update-clinic-timing/${body.id}`, body.calenderObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteClinicalTime = createAsyncThunk('businessUnitProfile/DeleteClinicalTime', async (id) => {
  let result = await apiInstance
    .get(`delete-clinic-timing/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPublicHolidays = createAsyncThunk('businessUnitProfile/GetPublicHolidays', async (body) => {
  let result = await apiInstance
    .post(`get-public-holiday/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddPublicHolidays = createAsyncThunk('businessUnitProfile/AddPublicHolidays', async (body) => {
  let result = await apiInstance
    .post(`add-public-holiday`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePublicHolidays = createAsyncThunk('businessUnitProfile/UpdatePublicHolidays', async (body) => {
  let result = await apiInstance
    .post(`update-public-holiday/${body.id}`, body.holidayObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeletePublicHolidays = createAsyncThunk('businessUnitProfile/DeletePublicHolidays', async (id) => {
  let result = await apiInstance
    .get(`delete-public-holiday/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSpecialityAndUsers = createAsyncThunk('businessUnitProfile/GetSpecialityAndUsers', async () => {
  let result = await AsyncInstance.get(`speciality-wise-user`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetIncentives = createAsyncThunk('businessUnitProfile/GetIncentives', async (body) => {
  let result = await apiInstance
    .post(`business-unit-incentive-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const CreateIncentive = createAsyncThunk('businessUnitProfile/CreateIncentive', async (body) => {
  let result = await apiInstance
    .post(`business-unit-incentive-create`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteIncentive = createAsyncThunk('businessUnitProfile/DeleteIncentive', async (id) => {
  let result = await apiInstance
    .get(`business-unit-incentive-delete/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleViewIncentive = createAsyncThunk('businessUnitProfile/SingleViewIncentive', async (id) => {
  let result = await apiInstance
    .get(`business-unit-incentive-view/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateIncentive = createAsyncThunk('businessUnitProfile/UpdateIncentive', async (body) => {
  let result = await apiInstance
    .post(`business-unit-incentive-update/${body.id}`, body.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// upload stamp image
export const BUStampImage = createAsyncThunk('users/BUStampImage', async (body) => {
  let result = await apiInstance
    .post(`uplode-document`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// upload signature image
export const BUSignatureImage = createAsyncThunk('users/BUSignatureImage', async (body) => {
  let result = await apiInstance
    .post(`uplode-document`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

//! patient settings
export const GetPatientSettings = createAsyncThunk('users/GetPatientSettings', async (body) => {
  console.log({ body });
  let result = await apiInstance
    .post(`patient-gen-settings`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdatePatientSettings = createAsyncThunk('users/UpdatePatientSettings', async (body) => {
  let result = await apiInstance
    .post(`assign-patient-gen-setting`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetBULogs = createAsyncThunk('users/GetBULogs', async (id) => {
  let result = await apiInstance
    .get(`business-unit-log/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
