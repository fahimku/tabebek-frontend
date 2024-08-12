import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';
import { toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import { fTime24, fTimeString } from 'src/utils/formatTime';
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
    classRcrrPrevList: [],
    classFilters: {
      search: '',
      date: null,
      sub_speciality_id: null,
      speciality_id: null,
      staff_id: null,
      created_by_id: '',
    },
    classPractitionerList: [],
    classSPList: [],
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
      if (payload?.check === 'deleteItem') {
        const newArr = arr?.filter((_, index) => index !== payload?.mIndex);
        state.availabilityClassList = newArr;
      } else if (payload?.check === 'newList') {
        const newArr = handleClassRecurrList(
          payload?.newValue,
          payload?.startTime,
          payload?.endTime,
          payload.duration,
          payload?.apptStatus
        );
        state.availabilityClassList = newArr;
      } else if (payload?.check === 'fillViewData') {
        var arr = [];
        payload?.newValue?.map((item) => {
          arr.push({
            ...item,
            date: item?.appointment_date,
            isAvailable: true,
            start_time: fTimeString(item?.start_time),
            end_time: fTimeString(item?.end_time),
            practitioner_id: item?.staff_information?.id,
            practitioner_name: item?.staff_information?.name,
          });
        });
        state.classRcrrPrevList = arr?.filter((i) => i?.delete_status);
        state.availabilityClassList = arr;
      } else if (payload?.check === 'empty') {
        var arr = [...state.availabilityClassList];
        state.availabilityClassList = arr?.filter((i) => i?.delete_status);
      } else if (payload?.check === 'apptStatus') {
        var arr = [...state.availabilityClassList];
        arr[payload.index].appt_status_information = payload?.value;
        state.availabilityClassList = arr;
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
      state.classRcrrPrevList = [];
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
        state.classRcrrPrevList = data?.data?.recurring_appointment?.filter((i) => i?.delete_status);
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
    ['apptClass/GetClassPractitioners/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classPractitionerList = data?.data;
      }
    },
    ['apptClass/GetClassStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classSPList = data?.data;
      }
    },
    ['apptClass/GetClassRecurring/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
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

const checkClassBlockTime = (breakList, sTime, eTime) => {
  var s1 = moment(sTime, 'h:mm A').clone().add(1, 'minutes');
  var e1 = moment(eTime, 'h:mm A').clone().subtract(1, 'minutes');
  const startTime = moment(s1, 'HH:mm');
  const endTime = moment(e1, 'HH:mm');

  const isBlock = breakList?.find((i) => {
    const sTime = moment(i?.start_time, 'HH:mm');
    const eTime = moment(i?.end_time, 'HH:mm');
    const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
    const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
    const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
    const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
    return isStart || isEnd || isStart1 || isEnd1;
  });
  return isBlock;
};

const handleClassRecurrList = (data, startTime, endTime, duration, apptStatus) => {
  var newRecurrArr = [];
  data?.map((item) => {
    var newList = [];
    if (item?.roster_info) {
      newList = [...item?.roster_info?.temp_break, ...item?.roster_info?.book_time, ...item?.roster_info?.custom_break];
    }
    if (item?.roster_info?.roster?.available_status) {
      // console.log(-1);
      const s1 = moment(fTime24(item?.roster_info?.roster?.start_time), 'h:mm A');
      const e1 = moment(fTime24(item?.roster_info?.roster?.end_time), 'h:mm A');
      // console.log({ apptStaffRoster });

      const s2 = moment(fTime24(startTime), 'h:mm A');
      const e2 = moment(fTime24(endTime), 'h:mm A');

      if (s2.isBefore(s1) || e1.isBefore(e2)) {
        // console.log(0);
        newRecurrArr.push({
          ...item,
          start_time: startTime,
          end_time: endTime,
          duration: duration,
          isAvailable: false,
          appt_status_information: apptStatus,
        });
      } else {
        // console.log(1);
        var isTrue = checkClassBlockTime(newList, startTime, endTime);
        if (isTrue) {
          newRecurrArr.push({
            ...item,
            start_time: startTime,
            end_time: endTime,
            duration: duration,
            isAvailable: item?.delete_status ? false : true,
            appt_status_information: apptStatus,
          });
        } else {
          // console.log(2);
          newRecurrArr.push({
            ...item,
            start_time: startTime,
            end_time: endTime,
            duration: duration,
            isAvailable: true,
            appt_status_information: apptStatus,
          });
        }
      }
    } else {
      // console.log(3);
      newRecurrArr.push({
        ...item,
        start_time: startTime,
        end_time: endTime,
        duration: duration,
        isAvailable: false,
        appt_status_information: apptStatus,
      });
    }
  });
  return newRecurrArr;
};
// if (payload?.check === 'doc') {
//   arr[payload.index].selectedDoc = payload?.newValue;
//   state.availabilityClassList = arr;
// } else if (payload?.check === 'date') {
//   arr[payload.index].date = payload.newValue;
// } else if (payload?.check === 'singleTableTime') {
//   arr[payload.index].start_time = payload?.newValue;
//   arr[payload.index].end_time = payload?.endTime;
//   state.availabilityClassList = arr;
// } else if (payload?.check === 'duration') {
//   arr[payload.index].duration = payload?.newValue;
//   arr[payload.index].end_time = payload?.endTime;
//   state.availabilityClassList = arr;
// } else
