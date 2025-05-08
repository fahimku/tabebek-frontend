import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getGrossAmount } from 'src/constants/helper';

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
    labInvestigationServicesList: [],
    inventoryInvestigationServicesList: [],
    serviceGlobalTemplateNoteList: [],
    selectedServiceTemplateForm: [],
    serviceType: 'Active',
    filtersActiveServices: {
      search: '',
      classifications: '',
      sub_classification: '',
      service_type: '',
    },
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
    archivedFilters: {
      start_point: 0,
      limit: 10,
      type: 'Archived',
      search: '',
      classification_id: '',
      sub_classification_id: '',
      service_type: '',
      created_by_id: '',
    },
    expiredFilters: {
      start_point: 0,
      limit: 10,
      type: 'Expire',
      search: '',
      classification_id: '',
      sub_classification_id: '',
      service_type: '',
      created_by_id: '',
    },
    singleServiceInvestigation: [],
    totalNetAmount: null,
    inventoryAccountData : ""
  },
  reducers: {
    handleChangeServiceType: (state, { payload }) => {
      state.serviceType = payload?.type;
    },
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
    handleFiltersActiveServices: (state, { payload }) => {
      state.filtersActiveServices[payload?.check] = payload?.value;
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
    handleArchivedSFilter: (state, { payload }) => {
      state.archivedFilters = payload;
    },
    handleExpireSFilter: (state, { payload }) => {
      state.expiredFilters = payload;
    },

    handleServiceSingleInvestigation: (state, { payload }) => {
      let arr = [...state.singleServiceInvestigation];
      let latestPrice = null;

      if (payload.check === 'add') {
        const index = arr.findIndex((item) => item.id === payload.item.id);
        if (index === -1) {
          arr.push({
            ...payload.item,
            quantity: 1,
            discount_type: '%',
          });
        } else {
          arr[index].quantity++;
          let total = arr[index].price;
          arr[index].discount_amount =
            (Number(arr[index].discount) / 100) * Number(total) * Number(arr[index].quantity);

          arr[index].net_amount = Number(arr[index].quantity) * Number(total) - Number(arr[index].discount_amount);
        }

        arr.forEach((item) => {
          latestPrice += item?.net_amount;
        });
        state.totalNetAmount = latestPrice;
        state.singleServiceInvestigation = arr;
      } else if (payload.check === 'price') {
        // Use id instead of index
        const index = arr.findIndex((item) => item.id === payload.id);
        if (index !== -1) {
          arr[index].price = payload.newValue;
        }
      } else if (payload.check === 'quantity') {
        const index = arr.findIndex((item) => item.id === payload.id);
        if (index !== -1) {
          arr[index].quantity = payload.newValue;
        }
      } else if (payload.check === 'discType') {
        const index = arr.findIndex((item) => item.id === payload.id);
        if (index !== -1) {
          arr[index].discount_type = payload.newValue;
        }
      } else if (payload.check === 'discount') {
        const index = arr.findIndex((item) => item.id === payload.id);
        if (index !== -1) {
          arr[index].discount = payload.newValue;
        }
      } else if (payload.check === 'amount') {
        const index = arr.findIndex((item) => item.id === payload.id);
        if (index !== -1) {
          arr[index].discount_amount = payload.newValue;
        }
      } else if (payload.check === 'calc') {
        let totalNet = 0;
        arr.forEach((i) => {
          var iPrice = parseFloat(i?.price || 0);
          var iQty = parseFloat(i?.quantity || 0);
          var iDisc = parseFloat(i?.discount || 0);
          var iMaxDisc = parseFloat(i?.max_discount || 0);
          var iDiscAmt = parseFloat(i?.discount_amount || 0);
          var sGrossAmt = getGrossAmount(iQty, iPrice);
          const discAmt = sGrossAmt * (Number(iDisc) / 100);
          const maxDiscAmt = sGrossAmt * (Number(iMaxDisc) / 100);
          var sDiscAmt = payload?.discAmt ? iDiscAmt : parseFloat(discAmt?.toFixed(2));
          var sNetAmt = sGrossAmt - sDiscAmt;
          totalNet += sNetAmt;

          if (payload?.discAmt) {
            const discPercent = Number(iDiscAmt) / (iPrice * iQty);
            i.discount = parseFloat((discPercent * 100).toFixed(2));
          }

          i.discount_amount = sDiscAmt;
          i.max_discount_amount = maxDiscAmt;
          i.net_amount = sNetAmt;
        });
        state.singleServiceInvestigation = arr;
        state.totalNetAmount = totalNet;
      } else if (payload.check === 'update') {
        state.singleServiceInvestigation = payload.item;
      } else if (payload.check === 'delete') {
        let filteredList = arr.filter((item) => item.id !== payload.actionId);
        state.singleServiceInvestigation = filteredList;
      } else if (payload.check === 'reset') {
        state.singleServiceInvestigation = [];
        state.totalNetAmount = 0;
      }
    },
    handleServiceApptForm: (state, { payload }) => {
      if (payload?.check === 'ADD') {
        state.selectedServiceTemplateForm = [...state.selectedServiceTemplateForm, payload?.newValue];
      } else if (payload?.check === 'DELETE') {
        state.selectedServiceTemplateForm = state.selectedServiceTemplateForm?.filter((i) => i?.id !== payload?.id);
      } else if (payload.check === 'reset') {
        state.selectedServiceTemplateForm = [];
      }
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
    ['services/labInvestigationListInServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.labInvestigationServicesList = data?.data;
      }
    },
    ['services/labInvestigationDeleteServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/DeleteAssignServicesToBranch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/labInvestigationServicesListBranch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.inventoryInvestigationServicesList = data?.data;
      }
    },
    ['services/GetInventoryAccounts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.inventoryAccountData = data?.data;
      }
    },
    ['services/addUpdateInventorySetting/fulfilled']: (state, {payload: {data: { message, data },status,}}) => {
      if (status === 200) {
        toast.success(message);
      }
    },
    ['services/GetServiceTemplateNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedServiceTemplateForm = data?.data;
      }
    },
    ['services/ViewGlobalTemplateNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.serviceGlobalTemplateNoteList = data?.data;
      }
    },
    ['services/AssignServiceTemplateNote/fulfilled']: (state, {payload: {data: { message, data },status,}}) => {
      if (status === 200) {
        toast.success(message);
      }
    },
    ['services/DeleteServiceTemplateNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['services/AssignPackageTemplateNote/fulfilled']: (state, {payload: {data: { message, data },status,}}) => {
      if (status === 200) {
        toast.success(message);
      }
    },
    ['services/DeletePackageTemplateNote/fulfilled']: (_, { payload: { data, status } }) => {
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
  handleArchivedSFilter,
  handleExpireSFilter,
  handleServiceSingleInvestigation,
  handleFiltersActiveServices,
  handleServiceApptForm
} = ServiceSlice.actions;

export default ServiceSlice.reducer;
