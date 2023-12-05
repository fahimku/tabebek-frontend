import { createAsyncThunk } from "@reduxjs/toolkit";
import apiInstance from "../../../../config/AxiosInstance";

const config = {
  headers: {
    "content-type": "multipart/form-data",
  },
};

export const GetSingleRole = createAsyncThunk(
  "userRoles/GetSingleRole",
  async (id) => {
    let result = await apiInstance
      .get(`view-role/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const GetRolesList = createAsyncThunk(
  "userRoles/GetRolesList",
  async (body) => {
    let result = await apiInstance
      .post(`role-list`, body)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const RolePermissions = createAsyncThunk(
  "userRoles/RolePermissions",
  async () => {
    let result = await apiInstance
      .get(`permission-list`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });
      console.log(result);

    return result;
  }
);

export const AddRole = createAsyncThunk("userRoles/AddRole", async (body) => {
  console.log(body);
  let result = await apiInstance
    .post(`add-role`, body)
    .then((response) => {
      return response;
    })
    .catch((error) => {
      return error.response;
    });

  return result;
});

export const UpdateRole = createAsyncThunk(
  "userRoles/UpdateRole",
  async (body) => {
    let result = await apiInstance
      .post(`update-role/${body.id}`, body.obj)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);

export const DeleteRole = createAsyncThunk(
  "userRoles/DeleteRole",
  async (id) => {
    let result = await apiInstance
      .get(`delete-role/${id}`)
      .then((response) => {
        return response;
      })
      .catch((error) => {
        return error.response;
      });

    return result;
  }
);
