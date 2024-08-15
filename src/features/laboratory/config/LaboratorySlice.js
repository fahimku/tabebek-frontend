import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDiscountAmount, getDiscountPercent } from 'src/constants/helper';

const laboratorySettingSlice = createSlice({
  name: 'laboratorySetting',
  initialState: {
    labTestFilters: {
      customer_id: '',
      tpa_id: '',
      code: '',
      status: '',
      company_type: '',
    },
  },
  reducers: {
    handleLabTestFilters: (state, action) => {
      state.labTestFilters[action.payload.check] = action.payload.value;
    },
    handleResetLabTestFilters: (state) => {
      state.labTestFilters = {
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      };
    },
  },
  extraReducers: {
    ['laboratorySetting/AddUpdateInsuranceServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['laboratorySetting/AssignCreditCreditorPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const { handleSingleCreditObject } = laboratorySettingSlice.actions;

export default laboratorySettingSlice.reducer;
