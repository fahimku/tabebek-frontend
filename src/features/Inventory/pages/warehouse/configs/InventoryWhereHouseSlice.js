import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const InventoryWhereHouseSlice = createSlice({
  name: 'InventoryWhereHouse',
  initialState: {
    warehouseList: [],
    globalInventoryUnitType: [],
    singleRecord: {},
  },
  reducers: {
    handleSingleRecord: (state, { payload }) => {
      state.singleRecord = payload;
    },
  },
  extraReducers: {
    ['inventory/addWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['inventory/warehouseTreeView/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.warehouseList = data.data;
      }
    },
    ['inventory/deleteWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.warehouseList = data.data;
      }
    },
    ['inventory/updateUnitType/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        toast.success(action.payload.data?.message);
        state.inventoryUnitTypes = state?.inventoryUnitTypes.map((val) =>
          val.id === action.meta.arg.id ? action.meta.arg : val
        );
      }
    },

    ['inventory/updateWarehouse/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['inventory/GetWarehouseData/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleRecord = data?.data;
      }
    }
  },
});

export const { handleSingleRecord } = InventoryWhereHouseSlice.actions;

export default InventoryWhereHouseSlice.reducer;
