import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import { tableFilterList } from '../../../constants/static';

const PatientSlice = createSlice({
  name: 'patient',
  initialState: {
    insuranceCompaniesList: [],
    patientFiltersList: tableFilterList,
    patientTableHeadList: [],
    patientsList: [],
    singlePatientView: {},
    commentsActive: [],
    selectedPolicyList: [],
    selectedClassList: [],
    patientInsuranceObj: {},
    selectedPatientInsurance: {},
    selectedPatientCredit: {},
    isCash: false,
    patientCreditCompanyObj: {},
    PatientDetailObj: {},
    patientFinantialInfoList: [],
    patientBalanceForward: null,
    patientPackagesList: [],
    patientTemplateNotesList: [],
    allMedicalHistoryList: [],
    patientSingleTreatmentNote: {},
    patientSingleTreatmentAttendanceNote: {},
    patientSingleTreatmentConsentNote: {},
    patientSingleTreatmentPolicyNote: {},
    patientSingleTreatmentTreatmentNote: {},
    patientAppointmentsList: [],
    singleNoteId: null,
    creditCompanyList: [],
    patientInformationSummary: [],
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
    nphiesRelatedLists: [],
    genderList: [],
    idTypeList: [],
    marriedList: [],
    religionList: [],
    diagnosisTypeList: [],
    occupationList: [],
    allMedicalHistoryList: [],
    globalSpesList: [],
    patientFileRequestList: [],
    fRequestObj: null,
    patientDocuments: [],
    credentialpatients: [],
    isCredential: '',
    fileAccess: null,
    patientAdvanceList: [],
    patientExportData: [],
  },
  reducers: {
    handleFileRequestData: (state, { payload }) => {
      state.fRequestObj = payload;
    },
    handlePatientActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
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
    handlePatientTreatmentAttendanceForm: (state, { payload }) => {
      if (payload.type === 'empty') {
        state.patientSingleTreatmentAttendanceNote = payload?.singleObj;
        state.singleNoteId = null;
      }
      if (payload.type === 'edit') {
        state.patientSingleTreatmentAttendanceNote = payload?.singleObj;
        state.singleNoteId = payload?.id;
      }
    },
    handlePatientTreatmentConsentForm: (state, { payload }) => {
      if (payload.type === 'empty') {
        state.patientSingleTreatmentConsentNote = payload?.singleObj;
        state.singleNoteId = null;
      }
      if (payload.type === 'edit') {
        state.patientSingleTreatmentConsentNote = payload?.singleObj;
        state.singleNoteId = payload?.id;
      }
    },
    handlePatientTreatmentPolicyForm: (state, { payload }) => {
      if (payload.type === 'empty') {
        state.patientSingleTreatmentPolicyNote = payload?.singleObj;
        state.singleNoteId = null;
      }
      if (payload.type === 'edit') {
        state.patientSingleTreatmentPolicyNote = payload?.singleObj;
        state.singleNoteId = payload?.id;
      }
    },
    handlePatientTreatmentPlanForm: (state, { payload }) => {
      if (payload.type === 'empty') {
        state.patientSingleTreatmentPlanNote = payload?.singleObj;
        state.singleNoteId = null;
      }
      if (payload.type === 'edit') {
        state.patientSingleTreatmentPlanNote = payload?.singleObj;
        state.singleNoteId = payload?.id;
      }
    },
    handleCredentialPatient: (state, { payload }) => {
      state.isCredential = payload;
    },
  },

  extraReducers: {
    ['patient/GetPatients/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientsList = data;
      }
    },
    ['patient/GetAllMedicalHistory/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.allMedicalHistoryList = data?.data;
      }
    },
    ['patient/AddPatient/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['patient/UpdatePatient/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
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
        // toast.success(data?.message);
      }
    },
    ['patient/AddUpdatePatientInsurance/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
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
        // Commented acc. to bagicha sir
        // var tableLastAmt = data?.data[data?.data?.length - 1];
        // state.patientTransferAmt = tableLastAmt?.test_balance || 0;
        // state.patientTransferAmt = data?.patient_information?.advance_amount || 0; // new value said by bagicha sir
        state.patientBalanceForward = data?.balance_forward;
        var arr = [];
        var cTotal = 0;
        data?.data?.forEach((item) => {
          if (item?.type === 'Debit') {
            cTotal += Number(item?.amount);
          }
          if (item?.type === 'Credit') {
            cTotal -= Number(item?.amount);
          }
          arr.push({
            ...item,
            balance: cTotal,
          });
        });
        state.patientFinantialInfoList = {
          ...data,
          data: arr,
        };
      }
    },
    ['patient/PatientPackagesApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientPackagesList = data;
      }
    },
    ['patient/PatientOpeningBalance/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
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
        // toast.success(data?.message);
      }
    },
    ['patient/UpdatePatientTreatmentNote/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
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
        // toast.success(data?.message);
      }
    },
    ['patient/PatientVerifyOtpBalanceTransfer/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },
    ['patient/GetPatientSettings/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientSettings = data?.data;
      }
    },
    ['patient/UpdatePatientSettings/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },

    ['patient/GetPatientComments/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientCommentsList = data?.data;
      }
    },
    ['patient/AddPatientComment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },
    ['patient/UpdatePatientComment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },
    ['patient/DeletePatientComment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },
    ['patient/GetPCommentCreators/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.pCommentCreatorsList = data?.data;
      }
    },
    ['patient/GetNphiesGiveLists/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.nphiesRelatedLists = data?.data;
        data?.data?.map((i) => {
          if (i?.type === 'Gender') {
            state.genderList = i?.value;
          }
          if (i?.type === 'Identifier Type') {
            state.idTypeList = i?.value;
          }
          if (i?.type === 'Marital Status') {
            state.marriedList = i?.value;
          }
          if (i?.type === 'Occupation') {
            state.occupationList = i?.value;
          }
          if (i?.type === 'Religion') {
            state.religionList = i?.value;
          }
          if (i?.type === 'Diagnosis') {
            state.diagnosisTypeList = i?.value;
          }
        });
      }
    },
    ['patient/GetPatientFileRequest/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientFileRequestList = data;
      }
    },
    ['patient/UploadPatientDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/EditPatientDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/EditPatientalDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/DeletePatientDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/GetPatientDocument/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.patientDocuments = data;
      }
    },
    ['patient/AddCredentialPatient/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/UpdateCredentialPatient/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/GetCredentialPatient/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.credentialpatients = data?.data;
      }
    },
    ['patient/DeleteCredentialPatient/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/MergePatientFile/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/PatientFileAccess/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['patient/CheckFileAccess/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.fileAccess = data?.data;
      }
    },
    ['patient/AddAllMedicalHistory/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['patient/GetGlobalSpes/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.globalSpesList = data?.data;
      }
    },
    ['patient/GetPatientInformationSummary/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientInformationSummary = data;
      }
    },
    ['patient/GetPatientAdvance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        let arr1 = [];
        let arr2 = [];

        data?.data.forEach((obj) => {
          if (obj.section === 'Unallocated Amount') {
            arr1.push(obj);
          } else {
            arr2.push(obj);
          }
        });
        let sortedArray = arr1.concat(arr2);

        state.patientAdvanceList = sortedArray;
        state.patientTransferAmt = sortedArray?.reduce((a, o) => a + Number(o?.unallocated_amount || 0), 0);
      }
    },
    ['patient/GetPatientExport/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientExportData = data?.data;
      }
    },
  },
});

export const {
  HandleTableFilter,
  handleSelectedClass,
  handlePatientInsuranceObj,
  handleResetInsCredit,
  handleFileRequestData,
  handlePatientActivityLogs,
  handlePatientComment,
  handleSinglePatientView,
  handlePatientTreatmentConsentForm,
  handlePatientTreatmentPolicyForm,
  handlePatientTreatmentPlanForm,
  handlePatienType,
  handlePatientTreatmentForm,
  handlePatientTreatmentAttendanceForm,
  handleCredentialPatient,
} = PatientSlice.actions;

export default PatientSlice.reducer;
