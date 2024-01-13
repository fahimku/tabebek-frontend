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
    isOpenServiceModel: {
      open: false,
      isForGlobal: false,
    },
    classAssignServicesList: [],
    classAllServicesList: [],
    clsServicesApiCallingObj: null,
    singlePatientObj: null,
  },
  reducers: {
    // israil added

    resetServicesFlow: (state) => {
      state.globalServiceList = [];
      state.assignPatientJson = [
        {
          patientData: null,
          serviceData: [],
        },
      ];
    },
    removeServicesFromUsers: (state, { payload }) => {
      const { assignPatientJson } = state;

      const newState = {
        ...state,
        assignPatientJson: assignPatientJson.map((patient) => {
          console.log('patient-->', patient);
          // Check if the current patient has serviceData
          if (patient?.serviceData) {
            // Update the serviceData array
            const updatedServiceData = patient.serviceData.filter((service) => {
              console.log('service-->', service);
              // Check if the service.id is not in the payload.data
              return !payload.data.some((removedService) => removedService.id === service.id);
            });

            // Return the updated patient object
            return {
              ...patient,
              serviceData: updatedServiceData,
            };
          }

          // If the patient has no serviceData, return the original patient object
          return patient;
        }),
      };

      return newState;
    },
    handleAddGlobalServices: (state, { payload }) => {
      const { globalServiceList } = state;
      console.log('caling here', payload);
      // If the patient is found in the state
      const existingServiceData = globalServiceList || [];

      // Filter out the existing records from the payload
      const newData = payload?.data?.filter((item) => {
        return !existingServiceData.some((existingRow) => existingRow.id === item.id);
      });

      // If there are new records to add
      if (newData.length > 0) {
        // Update the state with the new data
        state.globalServiceList = [...existingServiceData, ...newData];
      } else {
        toast.warning('Selected service(s) are already exist.');
      }
    },
    handleAddPatientServices: (state, { payload }) => {
      const { assignPatientJson } = state;
      console.log('payload', payload);
      // Find the index of the patient data in the state
      const patientIndex = assignPatientJson.findIndex((i) => i?.patientData?.id === payload?.pId);

      // If the patient is found in the state
      if (patientIndex !== -1) {
        const existingServiceData = assignPatientJson[patientIndex]?.serviceData || [];

        // Filter out the existing records from the payload
        const newData = payload?.data?.filter((item) => {
          return !existingServiceData.some((existingRow) => existingRow.id === item.id);
        });

        // If there are new records to add
        if (newData.length > 0) {
          // Update the state with the new data
          state.assignPatientJson = [
            ...assignPatientJson.slice(0, patientIndex),
            {
              ...assignPatientJson[patientIndex],
              serviceData: [...existingServiceData, ...newData],
            },
            ...assignPatientJson.slice(patientIndex + 1),
          ];
        } else {
          toast.warning('Selected service(s) are already exist.');
        }
      }
    },

    handleClsServicesApiCallingObj: (state, { payload }) => {
      state.clsServicesApiCallingObj = payload;
    },
    handleSinglePatientObj: (state, { payload }) => {
      state.singlePatientObj = payload;
    },
    handleOpenServiceModel: (state, { payload }) => {
      state.isOpenServiceModel = payload;
    },
    handleClassApptFormData: (state, { payload }) => {
      state.classApptFormData = payload;
    },
    handleSubSpList: (state, { payload }) => {
      console.log('payload:::', payload);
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
        const mainPatientArr = [];
        const globalServices = data?.data?.services.filter((item) => item.service_type === 'Global') || [];

        data?.data?.patients?.forEach((pItem) => {
          const patientData = {
            patientData: pItem,
            serviceData: [],
          };
          mainPatientArr.push(patientData);

          data?.data?.services?.forEach((item) => {
            const pArr = item?.patient_id?.split(',');

            if (pArr.includes(pItem.id.toString()) && item.service_type !== 'Global') {
              patientData.serviceData.push(item);
            }
          });
        });

        state.assignPatientJson = mainPatientArr;
        state.globalServiceList = globalServices;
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
    // israil gulzar added
    ['apptClass/ApptAssignedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classAssignServicesList = data;
      }
    },
    ['apptClass/ClassApptServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classAllServicesList = data;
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
  handleOpenServiceModel,
  handleClsServicesApiCallingObj,
  handleSinglePatientObj,
  handleAddPatientServices,
  handleAddGlobalServices,
  removeServicesFromUsers,
  resetServicesFlow,
} = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
