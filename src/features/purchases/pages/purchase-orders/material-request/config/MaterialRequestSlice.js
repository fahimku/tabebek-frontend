import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const MaterialRequestSlice = createSlice({
  name: 'materialrequest',
  initialState: {
    branchWarehouseList: [],
    rowsList: [],
    activityLogs:[],
    rowsListAdded: [],
    materialRequstList: [],
    singleMaterialItem: [],
  },
  reducers: {
    resetRow: (state, payload) => {
      state.rowsListAdded = [];
    },
    deleteRow: (state, action) => {
      const rowId = action.payload;
      state.rowsListAdded = state.rowsListAdded.filter((row) => row.id !== rowId);
    },
    handleMaterialRequestActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === "addUpdate") {
        // const addOrReplace = (arr, newObj)=> [...arr.filter(o) => o?.id !== newObj?.id]
      }
    }
  },
  extraReducers: {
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
    const newItem = data?.data;

    // Check if the item already exists in rowsListAdded
    const existingItemIndex = state.rowsListAdded.findIndex(item => item.id === newItem.id);

    if (existingItemIndex !== -1) {
      // Increment the quantity of the existing item by 1
      state.rowsListAdded[existingItemIndex] = {
        ...state.rowsListAdded[existingItemIndex],
        quantity: state.rowsListAdded[existingItemIndex].quantity + 1,
      };
    } else {
      // Add the new item with an initial quantity of 1
      state.rowsListAdded.push({ ...newItem, quantity: 1 });
    }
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
        state.rowsListAdded = [
          ...data?.data?.items?.map((item) => ({
            id: item?.reference_information?.id,
            product_sku: item?.reference_information?.product_sku,
            product_name: item?.reference_information?.product_name,
            product_variation: item?.reference_information?.product_variation,
          })),
        ];
      }
    },
    ['customer/SearchMaterialRequest/fulfilled']: (state, { payload: { status, data } }) => {
      state.materialRequstList = data?.data;
    },
  },
});

export const { handleCustomerFilters, resetFilters, resetRow, deleteRow, AddRow, updateQuantity } =
  MaterialRequestSlice.actions;

export default MaterialRequestSlice.reducer;
