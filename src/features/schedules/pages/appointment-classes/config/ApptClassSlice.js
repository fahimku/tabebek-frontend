import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';

const ApptClassSlice = createSlice({
  name: 'apptClass',
  initialState: {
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
  },
  reducers: {
    handleSubSpList: (state, { payload }) => {
      state.apptClassSubSpList = payload;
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
        arr[payload.index].serviceData = payload.newObj;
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
  handleSubSpList,
  handlePatientJson,
  handleGlobalServices,
  handleAppClasslist,
  handleClassApptModal,
  handleSpsList,
} = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
