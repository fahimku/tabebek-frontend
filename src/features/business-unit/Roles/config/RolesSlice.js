import { createSlice } from "@reduxjs/toolkit";
import { toast } from "react-toastify";

const RolesSlice = createSlice({
  name: "userRoles",
  initialState: {
    rolesList: [],
    permissionsList: [],
  },
  reducers: {
    handlePermissions: (state, action) => {
      state.permissionsList = action.payload;
    },
    handleRoleTableToggle: (state, { payload }) => {
      var arr = state.permissionsList;
      arr[payload.index].role_check = payload.newValue;
    },
  },
  extraReducers: {
    ["userRoles/GetSingleRole/fulfilled"]: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.permissionsList = data?.permission;
      }
    },
    ["userRoles/GetRolesList/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        state.rolesList = data;
      }
    },
    ["userRoles/RolePermissions/fulfilled"]: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.permissionsList = data;
      }
    },
    ["userRoles/AddRole/fulfilled"]: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ["userRoles/UpdateRole/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ["userRoles/DeleteRole/fulfilled"]: (
      state,
      { payload: { data, status } }
    ) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handlePermissions, handleRoleTableToggle } = RolesSlice.actions;

export default RolesSlice.reducer;
