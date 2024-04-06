import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';
import { fCalendarDate } from 'src/utils/formatDate';

const ClinicalCalendarSlice = createSlice({
  name: 'clinicCalendar',
  initialState: {
    calendarInfoObj: null,
    calendarSpData: [],
  },
  reducers: {
    handleCalendarViewType: (state, { payload }) => {
      state.viewType = payload;
    },
    handleCalendarEvent: (state, { payload }) => {
      state.aptClinicList.data = payload;
    },
  },
  extraReducers: {
    ['clinicCalendar/CreateAptClinicCalendar/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var sd = data?.slot_info;
        var slotTime = Number(sd?.minutes_per_row) / 5;
        var date = new Date();
        var sDateArr = fCalendarDate(date, sd?.start_time)?.fDate;
        var eDateArr = fCalendarDate(date, sd?.end_time)?.fDate;
        // const sDate = date.setHours(sDateArr[0], sDateArr[1] - 1, sDateArr[2], sDateArr[3], sDateArr[4]);
        // const eDate = date.setHours(eDateArr[0], eDateArr[1] - 1, eDateArr[2], eDateArr[3], eDateArr[4]);

        var newSlotObj = {
          ...sd,
          slotTime,
          sDate: sDateArr,
          eDate: eDateArr,
        };
        state.calendarInfoObj = newSlotObj;
        state.calendarSpData = data?.data;
      }
    },
  },
});

export const { handleCalendarViewType, handleCalendarEvent } = ClinicalCalendarSlice.actions;

export default ClinicalCalendarSlice.reducer;
