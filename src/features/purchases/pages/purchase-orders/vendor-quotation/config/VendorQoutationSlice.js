import { createSlice } from '@reduxjs/toolkit';

const VendorQoutationSlice = createSlice({
    name: "vendorqoutation",
    initialState: {
        vendorQoutationList:[],
        allVendors:[],
        filtersVendorQoutation: {
            valid_till: "",
            start_date: "",
            end_date: "",
            vendor_id: "",
            business_unit_id: "",
            status: "",
            draft_number:""
        }
    },
    reducers: {
        handleVendorQoutationFilters: (state, { payload }) => {
            if (payload?.check === "CHANGE_VALUE") {
                state.filtersVendorQoutation[payload?.name] = payload?.value;
            } else if (payload?.check === "REPLACE_OBJ") {
                state.filtersVendorQoutation = payload?.value;
            }
        }
    },
    extraReducers: {
        ['vendorQoutation/GetAllVendorQoutationsList/fulfilled']: (state, { payload: { status, data } }) => {
            if (status === 200) {
                state.vendorQoutationList = data;
          }  
        },
        ['vendorQoutation/GetAllVendors/fulfilled']: (state, { payload :{status , data} }) => {
            if (status === 200) {
                state.allVendors = data?.data;
            } 
        }
    }
})

export const { handleVendorQoutationFilters } = VendorQoutationSlice.actions;

export default VendorQoutationSlice.reducer;
