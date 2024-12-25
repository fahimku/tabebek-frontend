import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const CustomerSlice = createSlice({
  name: 'customers',
  initialState: {
    materialList: [],
    customerPTList: [],
    singleCustomer: {},
    customerDocsList: [],
    branchWarehouseList: [],
    rowsList: [],
    rowsListAdded: [],
    materialRequstList: [],
    singleMaterialItem: [],
    customerFilters: {
      search: '',
      customer_code: '',
      status: '',
      customer_status: '',
      customer_type: '',
      customer_group_id: '',
    },
  },
  reducers: {
    handleCustomerFilters: (state, action) => {
      state.customerFilters[action.payload.check] = action.payload.value;
    },
    resetFilters: (state) => {
      state.customerFilters = {
        search: '',
        customer_code: '',
        status: '',
        customer_status: '',
        customer_type: '',
        customer_group_id: '',
      };
    },
    handleRow:(state, payload) =>{
      if (payload.type === "Add") {
        state.rowsListAdded = [];
      }
    }
  },
  extraReducers: {
    ['customers/GetCustomers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.materialList = data;
      }
    },
    ['customers/AddCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/GetPTs/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.customerPTList = data;
      }
    },
    ['customers/ChangeCustomerStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/ViewCustomer/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singleCustomer = data;
      }
    },
    ['customers/UpdateCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/DeleteCustomer/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/GetCustomerDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.customerDocsList = data;
      }
    },
    ['customers/AddCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/UpdateCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/DeleteCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/DownloadCustomerDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/StoreCustomerContact/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customers/StoreCustomerTax/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customer/GetBranchWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.branchWarehouseList = data?.data;
      }
    },
    ['customer/SearchProduct/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.rowsList = data?.data;
      }
    },
    ['customer/GetSingleProduct/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.rowsListAdded = [...state.rowsListAdded, data?.data];
      }
    },
    ['customer/AddMaterialRequest/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['customer/GetAllMaterialRequest/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.materialRequstList = data?.data;
      }
    },
    ['customer/DeleteMaterialRequest/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['customer/UpdateMaterialRequest/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['customer/GetSingleMaterialRequest/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleMaterialItem = data?.data;
        state.rowsListAdded = data?.data?.items;
      }
    },
  },
});

export const { handleCustomerFilters, resetFilters, handleRow } = CustomerSlice.actions;

export default CustomerSlice.reducer;
