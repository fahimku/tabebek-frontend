import { createSlice } from '@reduxjs/toolkit';
import moment from 'moment';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';
// import { fCalendarDate } from 'src/utils/formatDate';

const ClinicalCalendarSlice = createSlice({
  name: 'clinicCalendar',
  initialState: {
    calendarInfoObj: null,
    calendarSpData: [],
    selectedDay: new Date(),
    aptClinicList: [],
    viewType: 'day',
  },
  reducers: {
    handleCalDate: (state, { payload }) => {
      state.selectedDay = payload;
    },
    handleCalendarViewType: (state, { payload }) => {
      state.viewType = payload;
    },
    handleCalendarEvent: (state, { payload }) => {
      state.aptClinicList = payload;
    },
  },
  extraReducers: {
    ['clinicCalendar/ClinicCalendarCreation/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const sd = data?.slot_info;
        const slotTime = Number(sd?.minutes_per_row) / 5;
        const dd = moment(new Date(state.selectedDay)).format('YYYY-MM-DD');
        // console.log(dd);

        const startDate = moment(`${dd}T${sd?.start_time}`);
        const endDate = moment(`${dd}T${sd?.end_time}`);

        var newSlotObj = {
          ...sd,
          slotTime,
          sDate: startDate,
          eDate: endDate,
        };
        state.calendarInfoObj = newSlotObj;
        state.calendarSpData = data?.data;
      }
    },
    ['clinicCalendar/ClinicAppts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newArr = data?.data?.map((i) => {
          var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;

          var dateArr = i?.appointment_date?.split('-')?.map(Number);
          var timeArr = i?.start_time?.split(':')?.map(Number);
          var dateTimeArr = dateArr.concat(timeArr);
          var startDate = new Date(
            dateTimeArr[0],
            dateTimeArr[1] - 1,
            dateTimeArr[2],
            dateTimeArr[3],
            dateTimeArr[4],
            0
          );

          const newTime = toHoursAndMinutes(toSeconds(i?.start_time) + i?.duration * 60);
          var timeArr = newTime?.split(':')?.map(Number);
          var newDateTArr = dateArr.concat(timeArr);
          var endDate = new Date(newDateTArr[0], newDateTArr[1] - 1, newDateTArr[2], newDateTArr[3], newDateTArr[4], 0);

          return {
            ...i,
            title: pName,
            start: startDate,
            end: endDate,
          };
        });
        state.aptClinicList = newArr;
      }
    },
  },
});

export const { handleCalDate, handleCalendarViewType, handleCalendarEvent } = ClinicalCalendarSlice.actions;

export default ClinicalCalendarSlice.reducer;
