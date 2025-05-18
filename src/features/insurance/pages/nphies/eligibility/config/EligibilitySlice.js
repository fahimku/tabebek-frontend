import { createSlice } from "@reduxjs/toolkit";
import { getToday } from 'src/constants/helper';

const eligibilityFilterDefault = {
  payer: '',
  insurance: '',
  identifier_type: '',
  patient: '',
  start_date: getToday(),
  end_date: getToday(),
  status: '',
};

const EligibilitySlice = createSlice({
  name: 'eligibility',
  initialState: {
    test: 'Ahmed',
    eligibilityFilter: eligibilityFilterDefault,
  },

  reducers: {
    handleFilterEligibility: (state, { payload }) => {
      if (payload?.check === 'changeValue') {
        state.eligibilityFilter[payload?.name] = payload?.value;
      } else if (payload?.check === 'replaceObj') {
        state.eligibilityFilter = eligibilityFilterDefault;
      }
    },
  },
});

export const { handleFilterEligibility } = EligibilitySlice.actions;
export default EligibilitySlice.reducer;