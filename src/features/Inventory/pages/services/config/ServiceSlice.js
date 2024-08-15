import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ServiceSlice = createSlice({
  name: 'services',
  initialState: {
    isServiceClone: null,
    servicetypeList: [],
    serviceClassificationList: [],
    serviceSubClassificationList: [],
    businessUnitTaxList: [],
    servicesList: [],
    singleService: [],
    sharedOtherBusinessUnitList: [],
    sharedServicesList: [],
    singleShareService: [],
    sharedServiceTableList: [],
    sharedClassficationList: [],
    sharedSubClassficationList: [],
    activeSFilters: {
      start_point: 0,
      limit: 10,
      type: 'Active',
      search: '',
      classification_id: '',
      sub_classification_id: '',
      service_type: '',
      created_by_id: '',
    },
  },
  reducers: {
    handleServicesTable: (state, { payload }) => {
      var arr = state.servicesList?.data.filter((i) => i?.id !== payload?.sId);
      state.servicesList.data = arr;
      if (payload.flag === 'Archived') {
        state.servicesList.total_active_service = state.servicesList.total_active_service + 1;
        state.servicesList.total_archived_service = state.servicesList.total_archived_service - 1;
      } else if (payload.flag === 'Active') {
        state.servicesList.total_active_service = state.servicesList.total_active_service - 1;
        state.servicesList.total_archived_service = state.servicesList.total_archived_service + 1;
      }
      state.servicesList.total_rows = state.servicesList.total_rows - 1;
    },
    handleServiceClone: (state, action) => {
      state.isServiceClone = action.payload;
    },
    handleSingleService: (state, action) => {
      state.singleService = action.payload;
    },
    handleSharedServiceStatus: (state, action) => {
      // let arr = [...state.sharedServiceTableList?.data];
      if (action.payload !== 'checkbox') {
        state.sharedServiceTableList?.data?.map((item, index) => {
          if (item.id === action.payload?.item?.id) {
            state.sharedServiceTableList.data[index].status = action.payload.value;
          }
        });
      }
      if (action.payload !== 'allchecked') {
      } else {
        state.sharedServiceTableList = [];
      }
    },
    // handleSharedSelectedServices: (state, action) => {
    //   if (action.payload !== null) {
    //     state.sharedServiceTableList?.data?.map((item, index) => {
    //       if (item.id === action.payload?.item?.id) {
    //         state.sharedServiceTableList.data[index].status =
    //           action.payload.value;
    //       }
    //     });
    //   } else {
    //     state.sharedServiceTableList = [];
    //   }
    // },
    handleActiveSFilter: (state, { payload }) => {
      state.activeSFilters = payload;
    },
  },
  extraReducers: {
    ['services/ServiceType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.servicetypeList = data?.data;
      }
    },
    ['services/BUServiceClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceClassificationList = data?.data;
      }
    },
    ['services/BUServiceSubClassification/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.serviceSubClassificationList = data;
      }
    },
    ['services/BusinessUnitTax/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.businessUnitTaxList = data;
      }
    },
    ['services/GetServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.servicesList = data;
      }
    },
    ['services/DeleteMultipleService/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['services/ImportInventoryServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['services/AddServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['services/UpdateServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['services/ViewSingleService/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleService = data?.data;
      }
    },
    ['services/DeleteService/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['services/RestoreSoftDelete/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // shared services slices
    ['services/GetSharedOtherBusinessUnit/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.sharedOtherBusinessUnitList = data;
      }
    },
    ['services/SearchSharedServices/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.sharedServicesList = data;
      }
    },
    ['services/GetSharedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedServicesList = data;
      }
    },
    ['services/AddSharedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/UpdateSharedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/DeleteSharedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/ViewSingleSharedService/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singleShareService = data;
      }
    },
    ['services/RestoreSharedService/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedServicesList = data;
      }
    },
    ['services/SharedServiceTable/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedServiceTableList = data;
      }
    },
    ['services/SharedBUClassification/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.sharedClassficationList = data;
      }
    },
    ['services/SharedBUSubClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.sharedSubClassficationList = data?.data;
      }
    },
    ['services/AssignServicesToBranch/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/GetAssignServicesToBranch/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // state.assignedServicesToBranchObj = data?.data;
      }
    },
    ['services/AssignServicesToConsentForms/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/GetAssignServicesToConsentForms/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // state.assignedServicesToBranchObj = data?.data;
      }
    },
    ['services/updateServiceSetting/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/assignMultipleInventoryService/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleServicesTable,
  handleSingleService,
  handleServiceClone,
  handleSharedServiceStatus,
  handleSharedSelectedServices,
  handleActiveSFilter,
} = ServiceSlice.actions;

export default ServiceSlice.reducer;
