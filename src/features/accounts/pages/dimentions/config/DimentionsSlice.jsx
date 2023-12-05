import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const DimentionsSlice = createSlice({
  name: 'dimentions',
  initialState: {
    ProjectList: [],
    ProjectTreeList: [],
    ProjectTreeListCopy: [],
    singleProject: {},
    ProjectBusinessUnitsList: [],
    LocationList: [],
    locationTreeList: [],
    singleLocation: {},
    LocationBusinessUnitsList: [],
    DepartmentBuList: [],
    DepartmentList: [],
    DepartmentTreeList: [],
    SingleDepartment: {},
    DepartmentBusinessUnitsList: [],
    EmployeeList: [],
    EmployeeDepartmentList: [],
    SingleEmployee: {},
    SpacialityList:[], 
  },
  reducers: {
    handleEmployee: (state, { payload }) => {
      const { check, item } = payload;

      console.log('state.EmployeeList', check, item.obj);
      if (check === 'add') {
        state.EmployeeList = [...state.EmployeeList, item];
      } else if (check === 'update') {
        let arr = [...state.EmployeeList];
        arr.map((value, index) => {
          if (value?.id === item.id) {
            let data = { id: item.id, ...item.obj };
            arr[index] = data;
          }
          state.EmployeeList = arr;
        });
      } else if (check === 'delete') {
        let arr = [...state.EmployeeList];

        const indexToRemove = arr.findIndex((element) => element.id === item.id);

        if (indexToRemove !== -1) {
          arr.splice(indexToRemove, 1);
          state.EmployeeList = arr;
        }
      } else {
        var arr = state.EmployeeList?.filter((item) => item?.id !== payload.id);
        state.EmployeeList = arr === undefined ? [] : arr;
      }
    },
  },
  extraReducers: {
    /*{Project}*/
    ['dimentions/GetAllProjectForSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ProjectList = data?.data;
      }
    },
    ['dimentions/GetAllProjectTree/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ProjectTreeList = data?.data;
      }
    },
    ['dimentions/ViewSingleForEdit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log(' data?.data222222222222222222222222', data?.data);
        state.singleProject = data?.data;
      }
    },
    ['dimentions/GetAddChildDetails/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.ProjectBusinessUnitsList = data?.data;
      }
    },
    ['dimentions/AddProject/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ['dimentions/UpdateProject/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['dimentions/GetParantProject/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.parantProjectList = data?.data;
      }
    },

    ['dimentions/DeleteProject/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    /*{Location}*/
    ['dimentions/GetAllLocationForSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log(' data?.data2', data?.data);
        state.LocationList = data?.data;
      }
    },
    ['dimentions/GetAllLocationTree/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log('data?.data0', data?.data);
        state.locationTreeList = data?.data;
      }
    },
    ['dimentions/ViewSingleForEditLocation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleLocation = data?.data;
      }
    },
    ['dimentions/GetAddChildDetailsForLocation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.LocationBusinessUnitsList = data?.data;
      }
    },
    ['dimentions/AddLocation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ['dimentions/UpdateLocation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ['dimentions/DeleteLocation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    /*{Department}*/
    ['dimentions/GetBussinessUnitDetails/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.DepartmentBuList = data?.data;
      }
    },
    ['dimentions/GetAllDepartmentForSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.DepartmentList = data?.data;
      }
    },

    ['dimentions/AddDepartment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['dimentions/UpdateDepartment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['dimentions/GetAllDepartmentTree/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) { 
        state.DepartmentTreeList = data?.data;
      }
    },
    ['dimentions/ViewSingleForEditDepartment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log(' data?.data222222222222222222222222', data?.data);
        state.SingleDepartment = data?.data;
      }
    },
    ['dimentions/GetAddChildDetailsDepartment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.DepartmentBusinessUnitsList = data?.data;
      }
    },

    ['dimentions/DeleteDepartment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    //Employee
    ['dimentions/GetDepartmentDetailsOfEmployee/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.EmployeeDepartmentList = data?.data;
      }
    },
    ['dimentions/AddEmployee/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['dimentions/UpdateEmployee/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['dimentions/GetAllEmployee/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) { 
        state.EmployeeList = data?.data;
      }
    },
    ['dimentions/ViewSingleForEditEmployee/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SingleEmployee = data?.data;
      }
    },
    ['dimentions/DeleteEmployee/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['dimentions/GetSpacialityList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.SpacialityList = data?.data;
      }
    },
    ['dimentions/GetUsersList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.UsersList = data?.data;
      }
    },
    ['dimentions/ConvertUsersToEmp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    
  },
});

export const { handleEmployee } = DimentionsSlice.actions;

export default DimentionsSlice.reducer;
