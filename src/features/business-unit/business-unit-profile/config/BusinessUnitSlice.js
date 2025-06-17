import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { getDateFormate } from '../../../../constants/helper';

const BusinessUnitProfileSlice = createSlice({
  name: 'businessUnitProfile',
  initialState: {
    businessUnitTypesList: [],
    allBusinessUnitList: [],
    singleBusinessUnitData: [],
    businessUnitDocsList: [],
    classificationsList: [],
    subClassificationsList: [],
    specialitiesList: [],
    singleSpeciality: [],
    subSpecialitiesList: [],
    businessUnitSpecialitiesList: [],
    generalSettingsList: [],
    BUGenSettingsObjsList: [],
    integrationsList: {},
    socialMediaList: [],
    patientRequiredFieldsSett: [],
    clinicTimingList: [],
    holidaysList: [],
    dateRangeList: [],
    specialityAndUsersList: [],
    selectedDoctorsList: [],
    incentivesList: [],
    singleViewIncentiveObj: {},
    classificationEditObj: null,
    buSpecialityEditObj: null,
  },
  reducers: {
    handleBUSubSp: (state, { payload }) => {
      state.subSpecialitiesList = payload;
    },
    emptySingleBusinessUnitData: (state, action) => {
      state.singleBusinessUnitData = action.payload;
    },
    AddClinicTimingList: (state, action) => {
      state.clinicTimingList = action.payload;
    },
    FilterDateRangeList: (state, { payload }) => {
      var newArr = [];
      // state.clinicTimingList?.clinic_timing?.map((obj) => {
      //   if (
      //     new Date(payload?.start).getTime() !==
      //       new Date(obj?.start_date).getTime() &&
      //     new Date(payload?.end).getTime() !== new Date(obj?.end_date).getTime()
      //   ) {
      //     for (
      //       let dt = new Date(obj?.start_date);
      //       dt <= new Date(obj?.end_date);
      //       dt.setDate(dt.getDate() + 1)
      //     ) {
      //       newArr = [...newArr, getDateFormate(dt)];
      //     }
      //   }
      // });
      // state.dateRangeList = newArr;

      // var newArr = [];
      // for (
      //   let dt = new Date(payload?.start);
      //   dt <= new Date(payload?.end);
      //   dt.setDate(dt.getDate() + 1)
      // ) {
      //   newArr = [...newArr, getDateFormate(dt)];
      //   state.dateRangeList?.filter((val) => val === getDateFormate(dt));
      // }

      state.dateRangeList = payload;
    },
    handleSpecialityDoctorList: (state, { payload }) => {
      if (payload.type === 'doc') {
        const { selectedList } = payload;
        let newDocArr = [];
        selectedList?.forEach((item) => {
          item?.doctorInfo?.forEach((docItem) => {
            newDocArr.push(docItem);
          });
        });

        const uniqueArr = [];
        const unique = newDocArr.filter((element) => {
          const isDuplicate = uniqueArr.includes(element.id);

          if (!isDuplicate) {
            uniqueArr.push(element.id);

            return true;
          }

          return false;
        });
        // console.log(unique, newDocArr);
        state.selectedDoctorsList = unique;
      } else if (payload.type === 'checkbox') {
        state.specialityAndUsersList = payload.newList;
      }
    },
    handleBUClassification: (state, { payload }) => {
      if (payload.check === 'edit') {
        state.classificationEditObj = payload.selectedItem;
      } else if (payload.check === 'stash') {
        state.classificationEditObj = null;
      }
    },
    handleBUSpeciality: (state, { payload }) => {
      if (payload.check === 'edit') {
        state.buSpecialityEditObj = payload.selectedItem;
      } else if (payload.check === 'stash') {
        state.buSpecialityEditObj = null;
      }
    },
  },
  extraReducers: {
    ['businessUnitProfile/GetBusinessUnitTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitTypesList = data?.data;
      }
    },
    ['businessUnitProfile/GetBusinessUnitListing/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.allBusinessUnitList = data?.data;
      }
    },
    ['businessUnitProfile/CreateBusinessUnit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleBusinessUnitData = data;
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetSingleBusinessUnit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleBusinessUnitData = data;
      }
    },
    ['businessUnitProfile/UpdateBusinessUnit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleBusinessUnitData = data;
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetBusinessUnitDocs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitDocsList = data;
      }
    },
    ['businessUnitProfile/AddBusinessDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/UpdateBusinessUnitDoc/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // Classifications
    ['businessUnitProfile/AddClassifications/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classificationsList = data?.data;
      }
    },
    ['businessUnitProfile/GetSubClassification/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.subClassificationsList = data;
      }
    },
    ['businessUnitProfile/DeleteClassification/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['businessUnitProfile/UpdateClassification/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    // Specialities
    ['businessUnitProfile/GetGlobalSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.specialitiesList = data?.data;
      }
    },
    ['businessUnitProfile/GetSubSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.subSpecialitiesList = data?.data;
      }
    },
    ['businessUnitProfile/GetBusinessUnitSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.businessUnitSpecialitiesList = data?.data;
      }
    },
    ['businessUnitProfile/AddBUSpeciality/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetSingleSpeciality/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleSpeciality = data?.data;
      }
    },
    ['businessUnitProfile/UpdateBUSpeciality/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/DeleteSpeciality/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // General Settings
    ['businessUnitProfile/GetGeneralSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.generalSettingsList = data?.data;
      }
    },
    ['businessUnitProfile/UpdateGeneralSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetBUGenSettingsObjs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.BUGenSettingsObjsList = data?.data;
      }
    },
    // integrations
    ['businessUnitProfile/GetIntegrations/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.integrationsList = data?.data;
      }
    },
    ['businessUnitProfile/UpdateWaseelIntegrations/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/UpdateTwillioIntegrations/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/UpdateUnifonicIntegrations/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/UpdateMsegatIntegrations/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // social media
    ['businessUnitProfile/GetSocialMedia/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.socialMediaList = data?.data;
      }
    },
    ['businessUnitProfile/UpdateSocialMedia/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    // Calender
    ['businessUnitProfile/GetClinicalTime/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.clinicTimingList = data?.data;
        state.dateRangeList = [];
        data?.clinic_timing?.map((obj) => {
          for (let dt = new Date(obj?.start_date); dt <= new Date(obj?.end_date); dt.setDate(dt.getDate() + 1)) {
            state.dateRangeList = [...state.dateRangeList, getDateFormate(dt)];
          }
        });
      }
    },
    ['businessUnitProfile/SingleClinicalTime/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // state.singleClinicalView = data;
      }
    },
    ['businessUnitProfile/AddClinicalTime/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['users/GetPatientSettings/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.patientRequiredFieldsSett = data?.data?.value;
      }
    },
    ['users/UpdatePatientSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/UpdateClinicalTime/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/DeleteClinicalTime/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },

    ['businessUnitProfile/GetPublicHolidays/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.holidaysList = data;
      }
    },
    ['businessUnitProfile/AddPublicHolidays/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/UpdatePublicHolidays/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/DeletePublicHolidays/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetSpecialityAndUsers/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const combineData = data?.data;
        // state.selectedDoctorsList = combineData[0]?.doctorInfo;
        state.specialityAndUsersList = combineData;
      }
    },
    ['businessUnitProfile/CreateIncentive/fulfilled']: (end_date, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/GetIncentives/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.incentivesList = data;
      }
    },
    ['businessUnitProfile/DeleteIncentive/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['businessUnitProfile/SingleViewIncentive/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleViewIncentiveObj = data?.data;
      }
    },
    ['businessUnitProfile/UpdateIncentive/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  emptySingleBusinessUnitData,
  AddClinicTimingList,
  FilterDateRangeList,
  handleSpecialityDoctorList,
  handleBUClassification,
  handleBUSpeciality,
  handleBUSubSp,
} = BusinessUnitProfileSlice.actions;

export default BusinessUnitProfileSlice.reducer;

// if (status === 200) {
//   state.clinicTimingList = data;
//   state.dateRangeList = [];
//   let arr = [];

//   data?.clinic_timing?.map((obj, index) => {
//     arr = [];
//     for (
//       let dt = new Date(obj?.start_date);
//       dt <= new Date(obj?.end_date);
//       dt.setDate(dt.getDate() + 1)
//     ) {
//       arr = [...arr, getDateFormate(dt)];
//     }
//     state.dateRangeList = [...state.dateRangeList, arr];
//   });
// }
