import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { tableFilterList } from 'src/constants/static';

const PatientAptSlice = createSlice({
  name: 'PatientApt',
  initialState: {
    insuranceCompaniesList: [],
    patientFiltersList: tableFilterList,
    patientTableHeadList: [],
    patientsList: [],
    singlePatientView: {},
    selectedPolicyList: [],
    selectedClassList: [],
    patientInsuranceObj: {},
    selectedPatientInsurance: {},
    selectedPatientCredit: {},
    isCash: false,
    patientCreditCompanyObj: {},
    PatientDetailObj: {},
    patientFinantialInfoList: [],
    patientPackagesList: [],
    patientTemplateNotesList: [],
    patientSingleTreatmentNote: {},
    patientAppointmentsList: [],
    singleNoteId: null,
    creditCompanyList: [],
    buInPatientList: [],
    patientTransferAmt: 0,
    patientSettings: null,
    activityLogs: [],
    patientCommentsList: [],
    pCommentCreatorsList: [],
    isAddComment: false,
    UpdateCommentobj: null,
    patientInsuranceList: [],
    creditorCompanies: [],

    // initilizion new
    // businessUnitList: [],
    businessUnitList: [],
    practitionerList: [],
    practitionerSpList: [],
    appointmentList: [],
    patientAptFilters: {
      start_date: '',
      end_date: '',
      appointment_status: '', // for the time empty
      patient_id: '',
      staff_id: '',
      business_unit_id: '',
    },
    openAptModel: false,
    singleAptModelData: null,
    aptTypeList: [],
    aptStatusList: [],
    aptServiceTypeList: [],
    practitionerRosterInfo: null,
    // end here
  },
  reducers: {
    handlePatientActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        console.log('12321');
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    handlePatientComment: (state, { payload }) => {
      if (payload?.check === 'isAdd') {
        state.isAddComment = payload.newValue;
        state.UpdateCommentobj = null;
      } else if (payload?.check === 'isEdit') {
        state.isAddComment = payload?.newValue;
        state.UpdateCommentobj = payload?.row;
      } else if (payload?.check === 'delete') {
        var arr = [...state.patientCommentsList?.data];
        var newArr = arr?.filter((i) => i?.id !== payload?.id);
        state.patientCommentsList.data = newArr;
      } else {
        state.isAddComment = false;
        state.UpdateCommentobj = null;
      }
    },
    handleSinglePatientView: (state, { payload }) => {
      state.singlePatientView = {};
    },
    handlePatienType: (state, { payload }) => {
      state.isCash = payload;
    },
    handleSelectedClass: (state, { payload }) => {
      state.selectedClassList = payload;
    },
    handlePatientInsuranceObj: (state, { payload }) => {
      if (payload?.check === 'add') {
        state.patientInsuranceObj = payload?.body;
      } else if (payload?.check === 'remove') {
        state.patientInsuranceObj = {};
      }
    },
    handleResetInsCredit: (state, { payload }) => {
      state.selectedPatientCredit = null;
      state.selectedPatientInsurance = null;
    },
    HandleTableFilter: (state, { payload }) => {
      let arr = [...state.patientFiltersList];
      let newArr = [];
      arr.map((item, index) => {
        if (payload.check === 'popup' && item.id === payload.id) {
          arr[index].status = payload.newValue;
        }
        if (item.status === true) {
          newArr.push(item.title);
        }
      });
      state.patientTableHeadList = newArr;
      state.patientFiltersList = arr;
    },
    handlePatientTreatmentForm: (state, { payload }) => {
      if (payload.type === 'empty') {
        state.patientSingleTreatmentNote = payload?.singleObj;
        state.singleNoteId = null;
      }
      if (payload.type === 'edit') {
        state.patientSingleTreatmentNote = payload?.singleObj;
        state.singleNoteId = payload?.id;
      }
    },
    // start here fro new code
    handlePatientAptFilters: (state, { payload }) => {
      state.patientAptFilters[payload.check] = payload.value;
    },
    handleResetPatientAptFilters: (state, { payload }) => {
      state.patientAptFilters = {
        start_date: '',
        end_date: '',
        appointment_status: '',
        patient_id: '',
        staff_id: '',
        business_unit_id: payload?.business_unit_id || '',
      };
    },
    handleOpenAptModel: (state, { payload }) => {
      state.openAptModel = payload;
    },
    handleSingleAptModelData: (state, { payload }) => {
      state.singleAptModelData = payload;
    },
    handlePractitionerRosterInfo: (state, { payload }) => {
      state.practitionerRosterInfo = payload;
    },
  },
  extraReducers: {
    ['patient/GetPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientsList = data;
      }
    },
    ['patient/AddPatient/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/UpdatePatient/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/UpdateTempPatient/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/DeletePatient/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/ViewPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singlePatientView = data?.data;
      }
    },
    ['patient/GetPatientInsurances/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientInsuranceList = data?.data;
      }
    },
    ['patient/GetPatientCreditors/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditorCompanies = data?.data;
      }
    },
    ['patient/PolicyWithInsuranceId/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.selectedPolicyList = data;
      }
    },
    ['patient/SinglePatientInsurance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedPatientInsurance = data?.data;
      }
    },
    ['patient/PatientCredit/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.selectedPatientCredit = data?.data;
      }
    },
    ['patient/AddUpdatePatientCredit/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/AddUpdatePatientInsurance/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/PatientCreditCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientCreditCompanyObj = data?.data;
      }
    },
    ['patient/PatientDetailApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.PatientDetailObj = data?.data;
      }
    },
    ['patient/PatientFinantialInfo/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientFinantialInfoList = data?.data;
        var tableLastAmt = data?.data[data?.data?.length - 1];
        state.patientTransferAmt = tableLastAmt?.test_balance || 0;
      }
    },
    ['patient/PatientPackagesApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientPackagesList = data;
      }
    },
    ['patient/PatientOpeningBalance/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/GetPatientTemplateNotes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientTemplateNotesList = data?.data;
      }
    },
    ['patient/GetPatientSingleTreatmentNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientSingleTreatmentNote = data?.data;
      }
    },
    ['patient/CreatePatientTreatmentNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/UpdatePatientTreatmentNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/GetPatientAppointments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientAppointmentsList = data?.data;
      }
    },
    ['patient/GetCreditCompanies/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.creditCompanyList = data?.data;
      }
    },
    ['patient/GetBUInPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.buInPatientList = data?.data;
      }
    },
    ['patient/GetPatientConsents/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientConsentsList = data?.data;
      }
    },
    ['patient/PatientOtpBalanceTransfer/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/PatientVerifyOtpBalanceTransfer/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/GetPatientSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientSettings = data?.data;
      }
    },
    ['patient/UpdatePatientSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    ['patient/GetPatientComments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientCommentsList = data;
      }
    },
    ['patient/AddPatientComment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/UpdatePatientComment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/DeletePatientComment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/GetPCommentCreators/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pCommentCreatorsList = data?.data;
      }
    },

    //  extra reducers defining over here
    ['PatientApt/GetPatientBUApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.businessUnitList = data?.data;
      }
    },
    ['PatientApt/GetPractitionerList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.practitionerList = data?.data;
      }
    },
    ['PatientApt/GetPractitionerSpecialty/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.practitionerSpList = data?.data;
        state.practitionerRosterInfo = data?.roster_info;
      }
    },
    ['PatientApt/GetAllAppointments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.appointmentList = data?.data;
      }
    },
    ['PatientApt/PrintMultiAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['PatientApt/BookAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['PatientApt/UpdateAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },

    ['PatientApt/GetAptTypes/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        state.aptTypeList = data?.data;
      }
    },
    ['PatientApt/GetPatientAptStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aptStatusList = data?.data || [];
      }
    },
    ['PatientApt/GetAptServiceType/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        state.aptServiceTypeList = data?.data;
      }
    },
    ['PatientApt/ViewAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        state.singleAptModelData = data?.data;
      }
    },
    ['PatientApt/CancelAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (data.success) {
        toast.success(data?.message);
      }
    },
    ['PatientApt/GetBusinessUnitList/fulfilled']: (state, { payload: { data } }) => {
      if (data.success) {
        state.businessUnitList = data?.data;
      } else {
        toast.error(data?.message);
      }
    },
  },
});

export const {
  HandleTableFilter,
  handleSelectedClass,
  handlePatientInsuranceObj,
  handleResetInsCredit,
  handlePatientActivityLogs,
  handlePatientComment,
  handleSinglePatientView,
  handlePatienType,
  handlePatientTreatmentForm,
  // start here for new code
  handleOpenAptModel,
  handlePatientAptFilters,
  handleResetPatientAptFilters,
  handlePractitionerRosterInfo,
  handleSingleAptModelData,
} = PatientAptSlice.actions;

export default PatientAptSlice.reducer;
