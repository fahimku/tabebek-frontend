import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const InventoryUnitTypesSlice = createSlice({
  name: 'InventoryUnitTypes',
  initialState: {
    inventoryUnitTypes: [],
    globalInventoryUnitType: [],
    editSingleInventoryUnitTypes: {},
  },
  reducers: {
    editSingleInventoryUnitTypes: (state, { payload }) => {
      state.editSingleInventoryUnitTypes = payload;
    },
  },
  extraReducers: {
    ['inventory/addInventoryUniteType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['inventory/globalUnitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.globalInventoryUnitType = data.data;
      }
    },
    ['inventory/updateInventoryUnitType/fulfilled']: (state, action) => {
      if (action.payload.status === 200) {
        toast.success(action.payload.data?.message);
        state.inventoryUnitTypes = state?.inventoryUnitTypes?.map((val) =>
          val?.id === action?.meta?.arg?.id ? action?.meta?.arg : val
        );
      }
    },
    ['inventory/unitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.inventoryUnitTypes = data?.data;
      }
    },
    ['inventory/deleteUnitType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const { editSingleInventoryUnitTypes } = InventoryUnitTypesSlice.actions;

export default InventoryUnitTypesSlice.reducer;
