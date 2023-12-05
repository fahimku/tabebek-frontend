import { createAsyncThunk } from '@reduxjs/toolkit';
import AsyncInstance from 'src/config/AsyncAxiosInstance';
import apiInstance from 'src/config/AxiosInstance';

{
  /*Project Apis*/
}

export const GetAllProjectTree = createAsyncThunk('dimentions/GetAllProjectTree', async () => {
  let result = await apiInstance
    .post(`dimension-project`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  console.log('resultsssssssssssssssssssssssssssssssssssssss', result);
  return result;
});

export const GetParantProject = createAsyncThunk('dimentions/GetParantProject', async (body) => {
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
export const ViewSingleForEdit = createAsyncThunk('dimentions/ViewSingleForEdit', async (body) => {
  console.log('ViewSingleForEdit0', body.id);
  let result = await apiInstance
    .get(`view-dimension-project/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const AddProject = createAsyncThunk('dimentions/AddProject', async (body) => {
  let result = await apiInstance
    .post('add-dimension-project', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateProject = createAsyncThunk('dimentions/UpdateProject', async (body) => {
  var urlType = `update-dimension-project/${body.id}`;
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

export const GetAllProjectForSearch = createAsyncThunk('dimentions/GetAllProjectForSearch', async () => {
  let result = await AsyncInstance.get(`parent-dimension-project`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  console.log('teeeeeeeeees', result);
  return result;
});
export const GetAddChildDetails = createAsyncThunk('dimentions/GetAddChildDetails', async (obj) => {
  console.log('status', obj);
  let result = await apiInstance
    .get(`parent-dimension-project-business-unit/${obj?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteProject = createAsyncThunk('dimentions/DeleteProject', async (id) => {
  let result = await apiInstance
    .get(`delete-dimension-project/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

{
  /*Location Apis*/
}

export const GetAllLocationTree = createAsyncThunk('dimentions/GetAllLocationTree', async () => {
  let result = await apiInstance
    .post(`dimension-location`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  console.log('resultsssssssssssssssssssssssssssssssssssssss', result);
  return result;
});

export const ViewSingleForEditLocation = createAsyncThunk('dimentions/ViewSingleForEditLocation', async (body) => {
  console.log('ViewSingleForEdit0', body.id);
  let result = await apiInstance
    .get(`view-dimension-location/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  console.log('ViewSingleForEdit0', result);
  return result;
});

export const AddLocation = createAsyncThunk('dimentions/AddLocation', async (body) => {
  let result = await apiInstance
    .post('add-dimension-location', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateLocation = createAsyncThunk('dimentions/UpdateLocation', async (body) => {
  var urlType = `update-dimension-location/${body.id}`;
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

export const GetAllLocationForSearch = createAsyncThunk('dimentions/GetAllLocationForSearch', async () => {
  let result = await AsyncInstance.get(`parent-dimension-location`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  console.log('teeeeeeeeees', result);
  return result;
});
export const GetAddChildDetailsLocation = createAsyncThunk('dimentions/GetAddChildDetailsLocation', async (obj) => {
  console.log('status', obj);
  let result = await apiInstance
    .get(`parent-dimension-location-business-unit/${obj?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const DeleteLocation = createAsyncThunk('dimentions/DeleteLocation', async (id) => {
  let result = await apiInstance
    .get(`delete-dimension-location/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});
export const GetAddChildDetailsForLocation = createAsyncThunk(
  'dimentions/GetAddChildDetailsForLocation',
  async (obj) => {
    console.log('status', obj);
    let result = await apiInstance
      .get(`parent-dimension-location-business-unit/${obj?.id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

{
  /* Department */
}

export const GetBussinessUnitDetails = createAsyncThunk('dimentions/GetBussinessUnitDetails', async (body) => {
  console.log('GetBussinessUnitDetails', body.id);
  let result = await AsyncInstance.get(`branch-speciality-practitioner/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAllDepartmentForSearch = createAsyncThunk('dimentions/GetAllDepartmentForSearch', async () => {
  let result = await AsyncInstance.get(`parent-dimension-department`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  console.log('teeeeeeeeees', result);
  return result;
});

export const AddDepartment = createAsyncThunk('dimentions/AddDepartment', async (body) => {
  let result = await apiInstance
    .post('add-dimension-department', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateDepartment = createAsyncThunk('dimentions/UpdateDepartment', async (body) => {
  var urlType = `update-dimension-department/${body.id}`;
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

export const GetAllDepartmentTree = createAsyncThunk('dimentions/GetAllDepartmentTree', async () => {
  let result = await apiInstance
    .post(`dimension-department`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleForEditDepartment = createAsyncThunk('dimentions/ViewSingleForEditDepartment', async (body) => {
  console.log('ViewSingleForEdit0', body.id);
  let result = await apiInstance
    .get(`view-dimension-department/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetAddChildDetailsDepartment = createAsyncThunk('dimentions/GetAddChildDetailsDepartment', async (obj) => {
  console.log('status', obj);
  let result = await apiInstance
    .get(`parent-dimension-department-branch/${obj?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const DeleteDepartment = createAsyncThunk('dimentions/DeleteDepartment', async (id) => {
  let result = await apiInstance
    .get(`delete-dimension-department/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

{
  /*Employee Apis*/
}

export const GetDepartmentDetailsOfEmployee = createAsyncThunk(
  'dimentions/GetDepartmentDetailsOfEmployee',
  async (body) => {
    let result = await AsyncInstance.post('branch-dimension-department', body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
    return result;
  }
);

export const AddEmployee = createAsyncThunk('dimentions/AddEmployee', async (body) => {
  let result = await apiInstance
    .post('add-dimension-employee', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const UpdateEmployee = createAsyncThunk('dimentions/UpdateEmployee', async (body) => {
  var urlType = `update-dimension-employee/${body.id}`;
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

export const GetAllEmployee = createAsyncThunk('dimentions/GetAllEmployee', async (body) => {
  let result = await apiInstance
    .post(`dimension-employee`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const ViewSingleForEditEmployee = createAsyncThunk('dimentions/ViewSingleForEditEmployee', async (body) => {
  let result = await apiInstance
    .get(`view-dimension-employee/${body?.id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});

export const DeleteEmployee = createAsyncThunk('dimentions/DeleteEmployee', async (id) => {
  let result = await apiInstance
    .get(`delete-dimension-employee/${id}`)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const GetSpacialityList = createAsyncThunk('dimentions/GetSpacialityList', async (body) => {
  let result = await AsyncInstance.post('multi-branch-multi-speciality', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const GetUsersList = createAsyncThunk('dimentions/GetUsersList', async (body) => {
  let result = await apiInstance.post('find-user', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});
export const ConvertUsersToEmp = createAsyncThunk('dimentions/ConvertUsersToEmp', async (body) => {
  let result = await apiInstance
    .post('load-dimension-employee', body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });
  return result;
});