import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';

const ApptClassSlice = createSlice({
  name: 'apptClass',
  initialState: {
    classApptFormData: null,
    bulkAppoinmentList: [],
    apptClassSpList: [],
    apptClassSubSpList: [],
    apptClassDoctorList: [],
    assignPatientJson: [
      {
        patientData: null,
        serviceData: [],
      },
    ],
    globalServiceList: [],
    apptClassesList: [],
    apptSingleObj: null,
    openClassAppt: false,
    classApptSpecialityList: [],
    classApptSubSpecialityList: [],
    classApptDocList: [],
    classApptTimeList: [],
    BUTimingList: [],
  },
  reducers: {
    handleClassApptFormData: (state, { payload }) => {
      state.classApptFormData = payload;
    },
    handleSubSpList: (state, { payload }) => {
      if (payload) {
        state.apptClassSubSpList = payload;
        state.apptClassDoctorList = payload[0]?.doctorInfo;
      }
    },
    handleDocList: (state, { payload }) => {
      state.apptClassDoctorList = payload;
    },
    handlePatientJson: (state, { payload }) => {
      var arr = [...state.assignPatientJson];
      if (payload.check === 'addPatient') {
        arr.push({
          patientData: null,
          serviceData: [],
        });
        state.assignPatientJson = arr;
      } else if (payload.check === 'patientData') {
        arr[payload.index].patientData = payload.newObj;
        state.assignPatientJson = arr;
      } else if (payload.check === 'patientDelete') {
        const filterArr = arr?.filter((_, index) => index !== payload?.pIndex);
        state.assignPatientJson = filterArr;
      } else if (payload.check === 'addService') {
        const findIndex = arr.findIndex((i) => i?.patientData?.id === payload?.pId);
        arr[findIndex].serviceData.push({});
        state.assignPatientJson = arr;
      } else if (payload.check === 'serviceData') {
        const findIndex = arr.findIndex((i) => i?.patientData?.id === payload?.pId);
        arr[findIndex].serviceData[payload.index] = payload.newObj;
        state.assignPatientJson = arr;
      } else if (payload.check === 'serviceDelete') {
        const findIndex = arr.findIndex((i) => i?.patientData?.id === payload?.pId);
        const filterArr = arr[findIndex].serviceData?.filter((_, index) => index !== payload?.sIndex);
        arr[findIndex].serviceData = filterArr;
        state.assignPatientJson = arr;
      }
    },
    handleGlobalServices: (state, { payload }) => {
      var gArr = [...state.globalServiceList];
      if (payload.check === 'addService') {
        gArr.push({});
        state.globalServiceList = gArr;
      } else if (payload.check === 'serviceData') {
        gArr[payload.index] = payload.newObj;
        state.globalServiceList = gArr;
      } else if (payload.check === 'serviceDelete') {
        const filterArr = gArr?.filter((_, index) => index !== payload?.sIndex);
        state.globalServiceList = filterArr;
      }
    },
    handleAppClasslist: (state, { payload }) => {
      var cArr = [...state.apptClassesList];
      if (payload.check === 'delete') {
        const filterArr = cArr?.filter((i) => i?.id !== payload?.id);
        state.apptClassesList = filterArr;
      }
    },
    handleClassApptModal: (state, { payload }) => {
      state.openClassAppt = payload;
    },
    handleSpsList: (state, { payload }) => {
      var arr = [...state.classApptSpecialityList];
      if (payload.check === 'add') {
        state.classApptSubSpecialityList = arr[0]?.sub_specialities;
      } else {
        arr?.map((item) => {
          if (item?.id === payload?.spId) {
            state.classApptSubSpecialityList = item?.sub_specialities;
          }
        });
      }
    },
    handleClassApptTime: (state, { payload }) => {
      if (payload.check === 'buTime') {
        var newArr = [];
        var t1 = toSeconds(payload?.start_time);
        var t2 = toSeconds(payload?.end_time);
        var minsPerRows = 5 * 60; // duration:5
        for (t1; t1 < t2; t1 = t1 + minsPerRows) {
          newArr.push({
            time: toHoursAndMinutes(t1)?.slice(0, 5),
            status: false,
          });
        }
        state.BUTimingList = newArr;
      } else if (payload.check === 'docTime') {
        var newArr = [];
        var t1 = toSeconds(payload?.doctor?.roster?.start_time);
        var t2 = toSeconds(payload?.doctor?.roster?.end_time);
        var minsPerRows = Number(5) * 60;

        for (t1; t1 < t2; t1 = t1 + minsPerRows) {
          var t1Time = toHoursAndMinutes(t1);
          var newObj = {
            time: t1Time?.slice(0, 5),
            status: false,
          };
          if (payload?.doctor?.roster?.available_status) {
            payload?.doctor?.break_time?.map((breakTime) => {
              if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
                newObj.status = true;
              }
            });
          } else {
            newObj.status = true;
          }
          newArr.push(newObj);
        }

        state.BUTimingList = newArr;
      }
    },
  },
  extraReducers: {
    ['apptClass/GetApptClasses/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassesList = data?.data;
      }
    },
    ['apptClass/GetClassSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassSpList = data?.data;
      }
    },
    ['apptClass/GetClassDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptClassDoctorList = data?.data;
      }
    },
    // ['apptClass/GetBUTiming/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //     state.BUTimingList = data?.data;
    //   }
    // },
    // ['apptClass/ApptClassServiceSearch/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //     state.Class = data?.data;
    //   }
    // },
    ['apptClass/AddApptClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptClass/UpdateApptClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptClass/ViewApptClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptSingleObj = data?.data;
        var mainPatientArr = [];
        var mainServiceArr = data?.data?.services;
        var gArr = [];
        var iArr = [];

        data?.data?.patients?.map((pItem) => {
          mainPatientArr.push({
            patientData: pItem,
            serviceData: [],
          });
        });

        data?.data?.services?.forEach((item) => {
          if (item?.service_type === 'Global') {
            gArr.push(item);
          } else {
            var pArr = item?.patient_id?.split(',');
            mainPatientArr?.map((pItem) => {
              var findIndex = pArr?.findIndex((i) => i?.id === pItem?.id);
              console.log(findIndex);
              if (findIndex) {
                state.assignPatientJson[findIndex].serviceData = [
                  ...state.assignPatientJson[findIndex].serviceData,
                  item,
                ];
              }
            });
          }
        });
        state.assignPatientJson = mainPatientArr;
        state.globalServiceList = gArr;
      }
    },
    ['apptClass/DeleteApptClass/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptClass/GetClassApptSpSubSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classApptSpecialityList = data?.data;
      }
    },
  },
});

export const {
  handleClassApptFormData,
  handleSubSpList,
  handleDocList,
  handlePatientJson,
  handleGlobalServices,
  handleAppClasslist,
  handleClassApptModal,
  handleSpsList,
  handleClassApptTime,
} = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
