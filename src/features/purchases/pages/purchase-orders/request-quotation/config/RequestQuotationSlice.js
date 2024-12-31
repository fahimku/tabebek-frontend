import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
const RequestQuotationSlice = createSlice({
  name: 'requestquotation',
  initialState: {
      requestQuotationList: [],
      supliersList: [],
      suppliersAdded: [],
      productsList: [],
      productsMaterialAdded:[],
      materialList:[],
    filtersRequestQuotation: {
      business_unit_id: '',
      create_date: '',
      required_by: '',
      status: '',
      draft_number: '',
    },
  },
    reducers: {
        handleRequestQuotationFilters: (state, { payload }) => {
            if (payload?.check === "CHANGE_VALUE") {
                state.filtersRequestQuotation[payload?.name] = payload?.value
            } else if (payload?.check === "REPLACE_OBJ") {
                state.filtersRequestQuotation = payload?.value;
            }
        },
        handleAddSupplierItem: (state, { payload }) => {
            const existingItem = state.suppliersAdded.find(item => item.id === payload.id);

            if (existingItem) {
                toast.warning("Item already selected. Please select a different item.")
            } else {
                // Add the new item
                state.suppliersAdded = [...state.suppliersAdded, payload];
                state.errorMessage = null; // Clear any previous error message
            }
        
        },
        handleDeleteSupplierItem: (state, { payload }) => {
        // Find and remove the item from the suppliersAdded array
            state.suppliersAdded = state.suppliersAdded.filter(item => item.id !== payload.id);
        },
        handleDeleteProductMaterialItem: (state, { payload }) => {
            state.productsMaterialAdded = state.productsMaterialAdded.filter(item => item.id !== payload?.id);
        }
    },
  extraReducers: {
    ['requestQuotation/GetRequsetQuotation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.requestQuotationList = data;
      }
      },
      ['requestQuotation/GetSupliersRequestQuotation/fulfilled']: (state, { payload :{data, status} }) => {
          if (status === 200) {
              state.supliersList = data?.data;
          }
      },
      ["requestQuotation/GetProductsRequstQuotation/fulfilled"]: (state, { payload: { status, data } }) => {
          if (status === 200) {
              state.productsList = data;
          }
      },
      ['requestQuotation/GetMaterialRequestRequstQuotation/fulfilled']: (state, { payload: { status, data } }) => {
          if(status === 200) {
              state.materialList = data;
          }
      },
      ['requestQuotation/AddProductItemRequestQuotation/fulfilled']: (state, { payload: { status, data } }) => {
          if (status === 200) {
              state.productsMaterialAdded = [...state.productsMaterialAdded, data?.data];
          }
      }
  },
});

export const {
  handleRequestQuotationFilters,
  handleAddSupplierItem,
  handleDeleteSupplierItem,
  handleDeleteProductMaterialItem,
} = RequestQuotationSlice.actions; 

export default RequestQuotationSlice.reducer;
