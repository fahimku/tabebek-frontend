import { createSlice } from '@reduxjs/toolkit';
import { getToday } from 'src/constants/helper';

const preauthorizationFilterDefault = {
  payer: '',
  insurance: '',
  identifier_type: '',
  start_date: getToday(),
  end_date: getToday(),
  reference_number: '',
  preauthorization_type: '',
  preauthorization_sub_type: '',
  identifier_number: '',
  preauthorization_status: '',
  second_response: false,
  communication: false,
  advance_preauthorization:false
};

const PreauthorizationSlice = createSlice({
    name: "preauthorization",
    initialState: {
        preauthorizationFilter:preauthorizationFilterDefault
    },
    reducers: {
        handleFilterPreauthorization: (state, { payload }) => {
          if (payload?.check === 'changeValue') {
            state.preauthorizationFilter[payload?.name] = payload?.value;
          } else if (payload?.check === 'replaceObj') {
            state.preauthorizationFilter = preauthorizationFilterDefault;
          }
        },
      },
})


export const { handleFilterPreauthorization } = PreauthorizationSlice.actions;
export default PreauthorizationSlice.reducer;