import { createSlice, current } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import { weekDays } from 'src/utils/mock';

const ApptClassSlice = createSlice({
  name: 'apptClass',
  initialState: {
    classApptFormData: null,
    bulkAppoinmentList: [],
    apptClassSpList: [],
    apptClassSubSpList: [],
    apptClassDoctorList: [],
    assignPatientJson: [
      // {
      //   patientData: null,
      //   serviceData: [],
      // },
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
    cAssignSerList: [],
    clsServicesApiCallingObj: null,
    singlePatientObj: null,
    weekArr: weekDays,
    availabilityClassList: [],
    classFilters: {
      search: '',
      date: null,
      sub_speciality_id: null,
      speciality_id: null,
      staff_id: null,
      created_by_id: '',
    },
  },
  reducers: {
    // israil added

    handleClassFilters: (state, { payload }) => {
      state.classFilters[payload.check] = payload.value;
    },
    handleClassFiltersReset: (state) => {
      state.classFilters = {
        search: '',
        date: null,
        sub_speciality_id: null,
        speciality_id: null,
        staff_id: null,
        created_by_id: '',
      };
    },
    resetServicesFlow: (state) => {
      state.globalServiceList = [];
      state.assignPatientJson = [
        // {
        //   patientData: null,
        //   serviceData: [],
        // },
      ];
    },
    removeServicesFromUsers: (state, { payload }) => {
      const { assignPatientJson } = state;

      const newState = {
        ...state,
        assignPatientJson: assignPatientJson.map((patient) => {
          // Check if the current patient has serviceData
          if (patient?.serviceData) {
            // Update the serviceData array
            const updatedServiceData = patient.serviceData.filter((service) => {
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
        arr[payload.index].patientData = {
          ...payload.newObj,
          patient_confirmed: false,
          appointment_status: 'Scheduled',
          patient_information: {
            ...payload.newObj.patient_information,
            phone: payload.newObj?.phone,
          },
        };
        state.assignPatientJson = arr;
      } else if (payload.check === 'patientDelete') {
        const filterArr = arr?.filter((_, index) => index !== payload?.pIndex);
        state.assignPatientJson = filterArr;
      } else if (payload.check === 'patientConfirm') {
        arr[payload.index].patientData.patient_confirmed = payload.newValue;
        state.assignPatientJson = arr;
      } else if (payload.check === 'apptStatus') {
        arr[payload.index].patientData.appointment_status = payload.newValue;
        state.assignPatientJson = arr;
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
      } else if (payload.check === 'updateList') {
        state.assignPatientJson = payload.newArr;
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
      if (payload.check === 'docTime') {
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
    handleClassAvailabilityTable: (state, { payload }) => {
      var arr = [...state.availabilityClassList];
      if (payload?.check === 'doc') {
        arr[payload.index].selectedDoc = payload?.newValue;
        state.availabilityClassList = arr;
      } else if (payload?.check === 'date') {
        arr[payload.index].date = payload.newValue;
      } else if (payload?.check === 'singleTableTime') {
        arr[payload.index].start_time = payload.newValue;

        var totalSeconds = toSeconds(payload.newValue?.start_time);
        var durationSeconds = toSeconds(`00:${payload.duration}`);
        var newSeconds = totalSeconds + durationSeconds;
        var endTime = toHoursAndMinutes(newSeconds);

        arr[payload.index].end_time = endTime;
        arr[payload.index].status = 'Available';
        arr[payload.index].color_code = '#168949';
        state.availabilityClassList = arr;
      } else if (payload?.check === 'timeList') {
        var newArr = [];
        var t1 = toSeconds(payload?.doctor?.roster?.start_time);
        var t2 = toSeconds(payload?.doctor?.roster?.end_time);
        var minsPerRows = Number(5) * 60;
        var checkDurationDisable = t2 - Number(payload.duration) * 60;

        var mainStartTime = {
          start_time: payload?.startTime?.start_time,
          status: payload?.startTime?.status,
        };

        // if (!payload?.doctor?.roster?.break_time) mainStartTime.status = true;
        // if (!payload?.doctor?.roster) mainStartTime.status = true;
        if (!payload?.doctor?.roster?.available_status) mainStartTime.status = true;
        else {
          for (t1; t1 < t2; t1 = t1 + minsPerRows) {
            var t1Time = toHoursAndMinutes(t1);

            var newObj = {
              start_time: t1Time?.slice(0, 5),
              status: false,
            };
            if (t1 > checkDurationDisable) {
              newObj.status = true;
            }
            payload?.doctor?.break_time?.map((breakTime) => {
              if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
                newObj.status = true;
                if (t1 === toSeconds(mainStartTime?.start_time)) {
                  mainStartTime.status = true;
                }
              }
            });
            newArr.push(newObj);
          }
        }

        arr[payload.index].start_time = newArr[0];
        arr[payload.index].end_time = mainStartTime.status || newArr?.length === 0 ? '' : payload?.endTime;
        arr[payload.index].status = mainStartTime.status || newArr?.length === 0 ? 'UnAvailable' : 'Available';
        arr[payload.index].color_code = mainStartTime.status || newArr?.length === 0 ? 'red' : '#168949';
        arr[payload.index].timeList = newArr;
      } else if (payload?.check === 'newList') {
        var arr = [];

        payload?.newValue?.map((item) => {
          var newArr = [];
          var t1 = toSeconds(item?.roster_info?.roster?.start_time);
          var t2 = toSeconds(item?.roster_info?.roster?.end_time);
          var minsPerRows = Number(5) * 60;
          var checkDurationDisable = t2 - Number(payload.duration) * 60;

          var mainStartTime = {
            start_time: payload?.startTime,
            status: false,
          };

          var totalSeconds = toSeconds(payload?.startTime);
          var durationSeconds = toSeconds(`00:${payload.duration}`);
          var newSeconds = totalSeconds + durationSeconds;
          var endTime = toHoursAndMinutes(newSeconds);

          // if (!item?.roster_info?.break_time) mainStartTime.status = true;
          // else if (!item?.roster_info) mainStartTime.status = true;
          if (item?.roster_info?.roster?.available_status) {
            for (t1; t1 < t2; t1 = t1 + minsPerRows) {
              var t1Time = toHoursAndMinutes(t1);
              var newObj = {
                start_time: t1Time?.slice(0, 5),
                status: false,
              };
              if (t1 > checkDurationDisable) {
                newObj.status = true;
              }
              item?.roster_info?.break_time?.map((breakTime) => {
                if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
                  newObj.status = true;
                  if (t1 === toSeconds(mainStartTime?.start_time)) {
                    mainStartTime.status = true;
                    // console.log('1');
                  }
                }
              });
              newArr.push(newObj);
            }
          } else {
            mainStartTime.status = true;
          }

          arr.push({
            selectedDoc: payload.doctor,
            date: item?.date,
            start_time: mainStartTime.status ? null : mainStartTime,
            duration: payload?.duration,
            end_time: mainStartTime.status ? '' : endTime,
            status: mainStartTime.status ? 'UnAvailable' : 'Available',
            color_code: mainStartTime.status ? 'red' : '#168949',
            docList: state.apptClassDoctorList,
            timeList: newArr,
          });
        });

        state.availabilityClassList = arr;
      } else if (payload?.check === 'fillViewData') {
        var arr = [];
        payload?.newValue?.map((item) => {
          arr.push({
            selectedDoc: item?.staff_information,
            date: item?.appointment_date,
            start_time: {
              start_time: item?.start_time?.slice(0, 5),
              status: true,
            },
            duration: item?.duration,
            end_time: item?.end_time?.slice(0, 5),
            status: 'Available',
            color_code: '#168949',
            docList: [],
            timeList: [],
          });
        });
        state.availabilityClassList = arr;
      } else if (payload?.check === 'empty') {
        state.availabilityClassList = [];
      }
    },
    handleClassDays: (state, { payload }) => {
      var arr = [...state.weekArr];
      if (payload.check === 'add') {
        arr[payload?.index].status = payload?.newValue;
        state.weekArr = arr;
      } else if (payload.check === 'list') {
        arr?.map((item) => {
          var isP = payload.newArr?.split(',')?.includes(item?.day);
          if (isP) {
            item.status = true;
          }
        });
        state.weekArr = arr;
      }
    },
    handleCleanData: (state, { payload }) => {
      state.assignPatientJson = [];
      state.globalServiceList = [];
      state.availabilityClassList = [];
      state.weekArr = weekDays;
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
        // const globalServices = data?.data?.services.filter((item) => item.service_type === 'Global') || [];

        data?.data?.patients?.forEach((pItem) => {
          const patientData = {
            patientData: pItem,
            serviceData: [],
          };
          mainPatientArr.push(patientData);

          // data?.data?.services?.forEach((item) => {
          //   const pArr = item?.patient_id?.split(',');

          //   if (pArr.includes(pItem.id.toString()) && item.service_type !== 'Global') {
          //     patientData.serviceData.push(item);
          //   }
          // });
        });

        state.assignPatientJson = mainPatientArr;
        state.globalServiceList = data?.data?.billing;
        state.availabilityClassList = data?.data?.recurring_appointment;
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
    ['apptClass/ClassAssignedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.cAssignSerList = data;
      }
    },
    ['apptClass/ClassApptServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classAllServicesList = data;
      }
    },
    ['apptClass/ClassPatientConfirmed/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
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
  handleClassAvailabilityTable,
  handleClassDays,
  handleCleanData,
  handleClassFilters,
  handleClassFiltersReset,
} = ApptClassSlice.actions;

export default ApptClassSlice.reducer;
