import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from '../../../../config/AsyncAxiosInstance';
import apiInstance from '../../../../config/AxiosInstance';

const config = {
  headers: {
    'content-type': 'multipart/form-data',
  },
};

export const GetAllUsers = createAsyncThunk('users/GetAllUsers', async (body) => {
  let result = await AsyncInstance.post(`user-list`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetUserRoles = createAsyncThunk('users/GetUserRoles', async () => {
  let result = await apiInstance
    .get(`roles`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const BusinessUnitChildWarehouse = createAsyncThunk('users/BusinessUnitChildWarehouse', async (id) => {
  let result = await AsyncInstance
    .get(`business-unit-child-warehouse/` + id)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAllowedPayableAccount = createAsyncThunk('users/GetAllowedPayableAccount', async () => {
  let result = await apiInstance
    .get(`user-profile-dropdown/user_allowed_payable_accounts`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetConsultationCharge = createAsyncThunk('users/GetConsultationCharge', async (id) => {
  let result = await apiInstance
    .get(`user-consultation-charge/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleUser = createAsyncThunk('users/GetSingleUser', async (id) => {
  let result = await apiInstance
    .get(`view-user/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddUser = createAsyncThunk('users/AddUser', async (body) => {
  let result = await apiInstance
    .post(`add-user`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateUser = createAsyncThunk('users/UpdateUser', async (body, { dispatch }) => {
  let result = await apiInstance
    .post(`update-user/${body.id}`, body.userObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteUser = createAsyncThunk('users/DeleteUser', async (id) => {
  let result = await apiInstance
    .get(`delete-user/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// upload user image
export const UserImage = createAsyncThunk('users/UserImage', async (body) => {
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

// upload user stamp image
export const UserStampImage = createAsyncThunk('users/UserStampImage', async (body) => {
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

// upload user signature image
export const UserSignatureImage = createAsyncThunk('users/UserSignatureImage', async (body) => {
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

// get userdocuments
export const GetUserDoc = createAsyncThunk('users/GetUserDoc', async (body) => {
  const { id, pagination } = body;
  let result = await apiInstance
    .post(`get-document/user_document/${id}`, pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// clinical role Api's

export const GetBusinessUnit = createAsyncThunk('users/GetBusinessUnit', async () => {
  let result = await AsyncInstance.get(`business-unit`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSpecSubspeciality = createAsyncThunk('users/GetSpecSubspeciality', async (body) => {
  let result = await AsyncInstance.post(`user-speciality-subSpeciality`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassificationServices = createAsyncThunk('users/GetClassificationServices', async (body) => {
  let result = await AsyncInstance.post(`branch-services/${body?.buId}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetClassificationPackages = createAsyncThunk('users/GetClassificationPackages', async (body) => {
  let result = await AsyncInstance.post(`branch-packages/${body?.buId}`, body?.obj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SinglePackageServices = createAsyncThunk('billing/SinglePackageServices', async (body) => {
  let result = await AsyncInstance.post(`branch-package-services`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSelectedBusinessUnitSubSpecialities = createAsyncThunk(
  'users/GetSelectedBusinessUnitSubSpecialities',
  async (id) => {
    let result = await apiInstance
      .get(`sub-specialities/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetUserPermissions = createAsyncThunk('users/GetUserPermissions', async (id) => {
  let result = await AsyncInstance.get(`user-permission-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetUserRoom = createAsyncThunk('users/GetUserRoom', async (id) => {
  let result = await AsyncInstance.get(`user-room-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSelectedBusinessUnitClassification = createAsyncThunk(
  'users/GetSelectedBusinessUnitClassification',
  async (id) => {
    let result = await apiInstance
      .get(`classifications/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetSelectedBusinessUnitSubClassification = createAsyncThunk(
  'users/GetSelectedBusinessUnitSubClassification',
  async (id) => {
    let result = await apiInstance
      .get(`sub-classifications/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetUserClinicalRole = createAsyncThunk('users/GetUserClinicalRole', async (body) => {
  let result = await apiInstance
    .post(`get-clinic-role/${body.id}`, body.pagination)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleClinicalRole = createAsyncThunk('users/GetSingleClinicalRole', async (id) => {
  let result = await AsyncInstance.get(`view-clinic-role/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddUserClinicalRole = createAsyncThunk('users/AddUserClinicalRole', async (body) => {
  let result = await apiInstance
    .post(`add-clinic-role`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateUserClinicalRole = createAsyncThunk('users/UpdateUserClinicalRole', async (body) => {
  let result = await apiInstance
    .post(`update-clinic-role/${body.id}`, body.clinicObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteUserClinicalRole = createAsyncThunk('users/DeleteUserClinicalRole', async (id) => {
  let result = await apiInstance
    .get(`delete-clinic-role/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSevicePermissions = createAsyncThunk('users/GetSevicePermissions', async (id) => {
  let result = await apiInstance
    .get(`get-clinic-role-permission/${id}/Service`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetPackagePermissions = createAsyncThunk('users/GetPackagePermissions', async (id) => {
  let result = await apiInstance
    .get(`delete-clinic-role/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// quick settings Apis

export const GetQuickSettings = createAsyncThunk('users/GetQuickSettings', async (id) => {
  let result = await apiInstance
    .get(`get-quick-setting/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetActivityLogs = createAsyncThunk('users/GetActivityLogs', async (id) => {
  let result = await apiInstance
    .get(`user-log/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddUpdateQuickSettings = createAsyncThunk('users/AddUpdateQuickSettings', async (body) => {
  let result = await apiInstance
    .post(`add-update-quick-setting`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

// roaster Apis

export const GetRosterClinicTiming = createAsyncThunk('users/GetRosterClinicTiming', async (id) => {
  let result = await apiInstance
    .get(`roster-clinic-timing/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSingleClinicRoster = createAsyncThunk('users/GetSingleClinicRoster', async (body) => {
  let result = await apiInstance
    .post(`get-clinic-roster`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAssistance = createAsyncThunk('users/GetAssistance', async (body) => {
  let result = await apiInstance
    .post(`get-assistance/${body.shiftType}`, body.assistanceObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddAssistance = createAsyncThunk('users/AddAssistance', async (body) => {
  let result = await apiInstance
    .post(`create-roster`, body.rosterObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetRosters = createAsyncThunk('users/GetRosters', async (id) => {
  let result = await apiInstance
    .get(`get-roster/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteRoster = createAsyncThunk('users/DeleteRoster', async (id) => {
  let result = await apiInstance
    .get(`delete-roster/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const SingleViewRoster = createAsyncThunk('users/SingleViewRoster', async (id) => {
  let result = await apiInstance
    .get(`view-roster/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const UpdateRoster = createAsyncThunk('users/UpdateRoster', async (body) => {
  let result = await apiInstance
    .post(`edit-roster/${body.id}`, body.rosterObj)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetUserBusinessUnit = createAsyncThunk('users/GetUserBusinessUnit', async (id) => {
  let result = await AsyncInstance.get(`user-business-unit/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetUserIncentives = createAsyncThunk('users/GetUserIncentives', async (id) => {
  let result = await apiInstance
    .get(`user-incentive-list/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateUserIncentives = createAsyncThunk('users/UpdateUserIncentives', async (body) => {
  let result = await apiInstance
    .post(`user-incentive-update`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const RemoveUserImage = createAsyncThunk('users/RemoveUserImage', async (body) => {
  let result = await apiInstance
    .post(`remove-image`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
