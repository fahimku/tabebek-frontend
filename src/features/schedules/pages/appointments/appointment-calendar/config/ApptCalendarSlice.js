import { createSlice } from '@reduxjs/toolkit';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const ApptCalendarSlice = createSlice({
  name: 'apptCalendar',
  initialState: {
    aptLoading: false,
    aptSpecialitiesList: [],
    isCreateAppointment: false,
    businessUnitStaffList: [],
    practitionerList: [],
    createAptStaffList: [],
    subspecialitiesList: [],
    subspecialitiesWithIdList: [],
    appointmentTypeList: [],
    staffTimeSlotList: [],
    singleAppointment: {},
    aptFilters: {
      day_count: '',
      date: new Date(),
      speciality_id: '',
      sub_speciality_id: '',
      staff_id: [],
    },
    PatientInsurancePolicyObj: {},
    paidByCreditCompanyList: [],
    aptInvoicesList: [],
    aptBillsList: [],
    patientUsedServicesList: [],
    slotObj: {},
    aptList: [],
    dataSet: [],
  },
  reducers: {
    handleAptData: (state, { payload }) => {
      const { check } = payload;
      if (check === '0') {
        state.dataSet = [];
      } else if (check === '1') {
        state.dataSet = [];
        var newArr = [];
        var t1 = toSeconds(state.slotObj?.start_time);
        var t2 = toSeconds(state.slotObj?.end_time);
        var minsPerRows = Number(5) * 60;
        for (t1; t1 < t2; t1 = t1 + minsPerRows) {
          newArr.push(toHoursAndMinutes(t1));
        }
        console.log(newArr);
        state.dataSet = newArr;
      }
    },
  },
  extraReducers: {
    ['apptCalendar/AptSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        console.log(data);
        var arrList = data?.data;
        state.slotObj = data?.slot_info;
        state.aptSpecialitiesList = arrList;
      }
    },
    ['apptCalendar/GetAptPractitioners/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.practitionerList = data?.data;
        state.businessUnitStaffList = data?.data;
        state.createAptStaffList = data?.data;
      }
    },
    ['apptCalendar/AptInfo/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const res = data?.data?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        state.aptList = res;
      }
    },
  },
});

export const { handleAptData } = ApptCalendarSlice.actions;

export default ApptCalendarSlice.reducer;
