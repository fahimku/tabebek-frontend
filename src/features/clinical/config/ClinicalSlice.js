import { createSlice } from '@reduxjs/toolkit';
import { toast } from 'react-toastify';
import {
  getDiscountAmount,
  getDiscountPercent,
  getToday,
  toHoursAndMinutes,
  toSeconds,
} from '../../../constants/helper';

const ClinicalSlice = createSlice({
  name: 'clinical',
  initialState: {
    activityLogs: [],
    appointmentID: '',
    filterObj: {
      start_date: getToday(),
      end_date: getToday(),
      search: '',
      staff_id: null,
      appointment_status: 'Total Patients',
      start_point: 0,
    },
    vital_sign: {
      temperature: '',
      height: '',
      weight: '',
      bmi: '',
      bmi_status: '',
      bp_systollc: '',
      bp_diastolic: '',
      pulse: '',
      sugar_level: '',
      head_circumference: '',
      o_two_saturation: '',
      respiration: '',
      waist_size: '',
      blood_group: '',
      emi_status: '',
      respiratory_rate: '',
      heart_rate: '',
      urine_output: '',
      blood_sugar: '',
      spo_two: '',
      avpu: '',
      trauma: '',
      mobility: '',
      oxygen_supplementation: '',
      vital_taken: '',
      waist: '',
      comment: '',
    },
    allergies: [],
    allergiesViewPrint: [],
    non_drug_allergy: [],
    habits: [],
    special_nursing_notes: {},
    medicalHistory: {
      past_medical_history: null,
      past_surgical_history: null,
      birth_history: null,
      vaccination_history: null,
      past_dental_history: null,

      diagnosis_medical_history: null,
      chief_complaint_medical_history: null,
      patient_history_medical_history: null,
      patient_illness_medical_history: null,
      physical_examination_medical_history: null,
      treatment_plan_medical_history: null,
    },
    medicalHistoryViewPrint: {
      past_medical_history: null,
      past_surgical_history: null,
      birth_history: null,
      vaccination_history: null,
      past_dental_history: null,

      diagnosis_medical_history: null,
      chief_complaint_medical_history: null,
      patient_history_medical_history: null,
      patient_illness_medical_history: null,
      physical_examination_medical_history: null,
      treatment_plan_medical_history: null,
    },
    soapNoteObj: { subjective_soap: null, objective_soap: null, assessment_soap: null, plan_soap: null },
    soapNoteObjPrintView: { subjective_soap: null, objective_soap: null, assessment_soap: null, plan_soap: null },
    clinic_comment: { title: '' },
    clinic_comment_view_print: { title: '' },
    body_sites: [],
    body_sites_view_print: [],
    chief_complaints: '',
    chief_complaints_view_print: [],
    provisional_diagnosis: [],
    provisional_diagnosis_view_print: [],
    hpi_remarks: '',
    hpi_remarks_view_print: '',
    present_illness: [],
    present_illness_view_print: [],
    doctor_clinic_comments: [],
    doctor_clinic_comments_print: [],
    physical_examinations: [
      {
        description: 'Head',
        normal: true,
        abnormal: false,
        notes: 'test',
      },
    ],
    physical_examination_remarks: [
      {
        title: 'remarks 1',
      },
    ],
    plan_of_care: [
      {
        title: 'plan care  1',
      },
    ],
    progress_note: [
      {
        title: 'progress note  1',
      },
    ],
    final_diagnosis: [],
    final_diagnosis_view_print: [],
    caseSummaryList: [],
    aptClinicList: [],
    BUStaffList: [],
    SingleAptClinicObj: null,
    aptNursingNotesList: [],
    diseasesClinicNotesList: [],
    physicalExamNotesList: [],
    servicesPackagesList: [],
    provisionalDiagnosisArr: [],
    selectedServicesPackages: [],
    vitalSignsList: [],
    vitalSignsListViewPrint: [],
    templateNoteSearchList: [],
    singlePatientAptList: [],
    singleTreatmentNoteObj: {},
    treatmentNotesList: [],
    singleNoteId: null,
    prevTreatmentNoteObj: null,
    selectedServicesAndPackages: [],
    selectedServicesAndPackagesViewPrint: [],
    lockedServicesAndPackages: [],
    treatmentSelectedServicesAndPackages: [],
    recordServicesAndPackages: [],
    clinicDocuments: [],
    ClinicDocumentView: [],
    referralListPrintView: [],
    referralObject: {
      referralServicesAndPackages: [],
      speciality_id: null,
      sub_speciality_id: null,
      staff_id: null,
      note: '',
      business_unit_id: null,
      referralList: [],
    },
    bodyCharts: [],
    viewType: 'day',
    clinicalPList: [],
    isOpenMedicalRecord: false,
    isOpenMedicalHistory: false,
  },
  reducers: {
    handleOpenMedicalRecord: (state, { payload }) => {
      state.isOpenMedicalRecord = payload;
    },
    handleOpenMedicalHistory: (state, { payload }) => {
      state.isOpenMedicalHistory = payload;
    },
    handleCalendarViewType: (state, { payload }) => {
      state.viewType = payload;
    },
    handleCalendarEvent: (state, { payload }) => {
      state.aptClinicList.data = payload;
    },
    handleClincalProvisionalDiagnosis: (state, { payload }) => {
      const { check, value } = payload;
      if (check === 'add') {
        state.provisionalDiagnosisArr = [...state.provisionalDiagnosisArr, value];
      } else if (check === 'remove') {
        const newArr = state.provisionalDiagnosisArr?.filter((item) => item?.icd_code !== value?.icd_code);
        state.provisionalDiagnosisArr = newArr;
      } else if (check === 'list') {
        state.provisionalDiagnosisArr = value;
      } else if (check === 'reset') {
        state.provisionalDiagnosisArr = [];
      }
    },
    handleClinicalPatientConfirmed: (state, { payload }) => {
      var newArr = [...state.aptClinicList.data];
      newArr[payload.index].appointment_information.patient_confirmed = payload?.newValue;
      state.aptClinicList.data = newArr;
    },
    handleClinicalReset: (state, { payload }) => {
      state.appointmentID = '';
      state.vital_sign = {
        temperature: '',
        height: '',
        weight: '',
        bmi: '',
        bmi_status: '',
        bp_systollc: '',
        bp_diastolic: '',
        pulse: '',
        sugar_level: '',
        head_circumference: '',
        o_two_saturation: '',
        respiration: '',
        waist_size: '',
        blood_group: '',
        emi_status: '',
        respiratory_rate: '',
        heart_rate: '',
        urine_output: '',
        blood_sugar: '',
        spo_two: '',
        avpu: '',
        trauma: '',
        mobility: '',
        oxygen_supplementation: '',
        vital_taken: '',
        waist: '',
        comment: '',
      };
      state.allergies = [];
      state.allergiesViewPrint = [];
      state.non_drug_allergy = [];
      state.habits = [];
      state.special_nursing_notes = {};
      state.medicalHistory = {
        past_medical_history: null,
        past_surgical_history: null,
        birth_history: null,
        vaccination_history: null,
        past_dental_history: null,

        diagnosis_medical_history: null,
        chief_complaint_medical_history: null,
        patient_history_medical_history: null,
        patient_illness_medical_history: null,
        physical_examination_medical_history: null,
        treatment_plan_medical_history: null,
      };
      state.medicalHistoryViewPrint = {
        past_medical_history: null,
        past_surgical_history: null,
        birth_history: null,
        vaccination_history: null,
        past_dental_history: null,

        diagnosis_medical_history: null,
        chief_complaint_medical_history: null,
        patient_history_medical_history: null,
        patient_illness_medical_history: null,
        physical_examination_medical_history: null,
        treatment_plan_medical_history: null,
      };
      state.soapNoteObj = { subjective_soap: null, objective_soap: null, assessment_soap: null, plan_soap: null };
      state.soapNoteObjPrintView = {
        subjective_soap: null,
        objective_soap: null,
        assessment_soap: null,
        plan_soap: null,
      };
      state.clinic_comment = { title: '' };
      state.clinic_comment_view_print = { title: '' };
      state.doctor_clinic_comments = [];
      state.doctor_clinic_comments_print = [];
      state.body_sites = [];
      state.body_sites_view_print = [];
      state.chief_complaints = '';
      state.chief_complaints_view_print = [];
      state.provisional_diagnosis = [];
      state.provisional_diagnosis_view_print = [];
      state.hpi_remarks = '';
      state.hpi_remarks_view_print = '';
      state.present_illness = [];
      state.present_illness_view_print = [];
      state.referralListPrintView = [];
      state.physical_examinations = [
        {
          description: 'Head',
          normal: true,
          abnormal: false,
          notes: 'test',
        },
      ];
      state.physical_examination_remarks = [
        {
          title: 'remarks 1',
        },
      ];
      state.plan_of_care = [
        {
          title: 'plan care  1',
        },
      ];
      state.progress_note = [
        {
          title: 'progress note  1',
        },
      ];
      state.final_diagnosis = [];
      state.final_diagnosis_view_print = [];
      state.caseSummaryList = [];
      state.aptClinicList = [];
      state.BUStaffList = [];
      state.SingleAptClinicObj = null;
      state.aptNursingNotesList = [];
      state.diseasesClinicNotesList = [];
      state.physicalExamNotesList = [];
      state.servicesPackagesList = [];
      state.selectedServicesPackages = [];
      state.vitalSignsList = [];
      state.vitalSignsListViewPrint = [];
      state.templateNoteSearchList = [];
      state.singlePatientAptList = [];
      state.singleTreatmentNoteObj = {};
      state.treatmentNotesList = [];
      state.singleNoteId = null;
      state.prevTreatmentNoteObj = null;
      state.selectedServicesAndPackages = [];
      state.selectedServicesAndPackagesViewPrint = [];
      state.lockedServicesAndPackages = [];
      state.treatmentSelectedServicesAndPackages = [];
      state.recordServicesAndPackages = [];
      state.clinicDocuments = [];
      state.ClinicDocumentView = [];
      state.referralObject = {
        referralServicesAndPackages: [],
        speciality_id: null,
        sub_speciality_id: null,
        staff_id: null,
        business_unit_id: null,
        note: '',
        referralList: [],
        business_unit_id: null,
      };
    },
    handleBodyCharts: (state, { payload }) => {
      if (payload?.check === 'add') {
        state.bodyCharts = [...state.bodyCharts, payload.imgObj];
      } else if (payload?.check === 'delete') {
        var arr = state.bodyCharts?.filter((_, i) => i !== payload.index);
        state.bodyCharts = arr;
      } else {
        state.bodyCharts = [];
      }
    },
    resetReferral: (state, _) => {
      state.referralObject = {
        referralServicesAndPackages: [],
        speciality_id: null,
        sub_speciality_id: null,
        staff_id: null,
        note: '',
        business_unit_id: null,
        referralList: state.referralObject.referralList,
      };
    },

    storeAppointmentID: (state, { payload }) => {
      state.appointmentID = payload;
    },
    handleVitalSigns: (state, { payload }) => {
      const { name, newValue, type } = payload;
      if (type === 'single') {
        state.vital_sign = { ...state.vital_sign, [name]: newValue };
      } else if (type === 'reset') {
        state.vital_sign = {
          temperature: '',
          height: '',
          weight: '',
          bmi: '',
          bmi_status: '',
          bp_systollc: '',
          bp_diastolic: '',
          pulse: '',
          sugar_level: '',
          head_circumference: '',
          o_two_saturation: '',
          respiration: '',
          waist_size: '',
          blood_group: '',
          emi_status: '',
          respiratory_rate: '',
          heart_rate: '',
          urine_output: '',
          blood_sugar: '',
          spo_two: '',
          avpu: '',
          trauma: '',
          mobility: '',
          oxygen_supplementation: '',
          vital_taken: '',
          waist: '',
          comment: '',
        };
      } else if (type === 'list') {
        const isEmpty = Object.values(state.vital_sign).some((x) => x !== null && x !== '');
        if (isEmpty) {
          state.vitalSignsList = [...state.vitalSignsList, state.vital_sign];
        }
      }
      // else {
      //   state.vital_sign = {
      //     temperature: null,
      //     height: '',
      //     weight: '',
      //     bmi: '',
      //     bmi_status: '',
      //     bp_systollc: '',
      //     bp_diastolic: '',
      //     pulse: '',
      //     sugar_level: null,
      //     head_circumference: '',
      //     o_two_saturation: '',
      //     respiration: '',
      //     waist_size: '',
      //     blood_group: '',
      //     emi_status: '',
      //     respiratory_rate: '',
      //     heart_rate: '',
      //     urine_output: '',
      //     blood_sugar: '',
      //     spo_two: '',
      //     avpu: '',
      //     trauma: '',
      //     mobility: '',
      //     oxygen_supplementation: '',
      //     vital_taken: '',
      //     waist: '',
      //     comment: '',
      //   };
      //   state.singleTreatmentNoteObj = {};
      //   state.templateNoteSearchList = [];
      //   state.singleTreatmentNoteObj = {};
      // }
    },
    handleAllergies: (state, { payload }) => {
      const { type, item } = payload;
      if (type === 'add') {
        state.allergies = [...state.allergies, item];
      } else if (type === 'remove') {
        const newArr = state.allergies?.filter((_, index) => index !== payload?.index);
        state.allergies = newArr;
      } else if (type === 'update') {
        state.allergies[payload?.index] = payload?.item;
      }
    },
    handleFilterObj: (state, { payload }) => {
      state.filterObj[payload.check] = payload.value;
    },
    handleResetFilter: (state, { payload }) => {
      state.filterObj = payload?.filters;
    },
    handleMedicalHistory: (state, { payload }) => {
      const { name, newValue, type } = payload;
      state.medicalHistory = { ...state.medicalHistory, [name]: newValue };
    },
    handleSoapNote: (state, { payload }) => {
      const { name, newValue, type } = payload;
      state.soapNoteObj = { ...state.soapNoteObj, [name]: newValue };
    },
    handleCheifComplaints: (state, { payload }) => {
      state.chief_complaints = payload;
    },
    handleDiagonisisCode: (state, { payload }) => {
      const { type, title } = payload;
      if (type === 'add') {
        state.provisional_diagnosis = [...state.provisional_diagnosis, title];
      } else if (type === 'remove') {
        const newArr = state.provisional_diagnosis?.filter((item) => item?.icd_code !== title?.icd_code);
        state.provisional_diagnosis = newArr;
      }
    },
    handleHpiRemarks: (state, { payload }) => {
      state.hpi_remarks = {
        title: payload,
      };
    },
    handleBodySiteList: (state, { payload }) => {
      const { type, newObj } = payload;
      const arr = [...state.body_sites];
      if (type === 'add') {
        arr.push(newObj);
      }
      // else if (type === "remove") {
      //   state.hpi_remarks = {};
      // }
      state.body_sites = arr;
    },
    handlePresentIllnessList: (state, { payload }) => {
      const { type, newObj } = payload;
      const arr = [...state.present_illness];
      if (type === 'add') {
        arr.push(newObj);
      }
      // else if (type === "remove") {
      //   state.hpi_remarks = {};
      // }
      state.present_illness = arr;
    },
    handleFinalDiagonisisCode: (state, { payload }) => {
      const { type, title } = payload;
      if (type === 'add') {
        state.final_diagnosis = [...state.final_diagnosis, title];
      } else if (type === 'remove') {
        const newArr = state.final_diagnosis?.filter((item) => item?.icd_code !== title?.icd_code);
        state.final_diagnosis = newArr;
      }
    },
    handleServicePackageList: (state, { payload }) => {
      const { type, selectedItem, listType } = payload;
      const arr = [...state.selectedServicesPackages];

      if (type === 'add') {
        const index = arr.findIndex((item) => item?.id?.toString() === selectedItem?.id?.toString());
        if (index === -1) {
          if (listType === 'Package') {
            // console.log('Package', state?.servicesPackagesList?.length);
            state?.servicesPackagesList?.map((packageItem) => {
              // console.log('packageItem', packageItem);

              const index1 = arr.findIndex((item) => item?.id === packageItem?.id);
              if (index1 === -1) {
                arr.push(packageItem);
              } else {
                arr[index1].quantity = arr[index1].quantity + Number(packageItem?.quantity);
              }
            });
          } else {
            arr.push(selectedItem);
          }
        } else {
          arr[index].quantity++;

          const newDiscountAmt = getDiscountAmount(arr[index].discount, arr[index].quantity, arr[index].price);

          const newDiscount = getDiscountPercent(newDiscountAmt, arr[index].quantity, arr[index].price);
          arr[index].discount_amount = newDiscountAmt;
          arr[index].discount = newDiscount;
        }
        state.selectedServicesPackages = arr;
      } else if (type === 'qty') {
        if (payload?.value > 0) {
          const newDiscountAmt = getDiscountAmount(selectedItem?.discount, payload?.value, selectedItem.price);

          const newDiscount = getDiscountPercent(newDiscountAmt, payload?.value, selectedItem.price);

          arr[payload?.index].discount_amount = newDiscountAmt;
          arr[payload?.index].discount = newDiscount;
          arr[payload?.index].quantity = payload?.value;
        } else {
          const newDiscountAmt = getDiscountAmount(selectedItem?.discount, 1, selectedItem.price);

          const newDiscount = getDiscountPercent(newDiscountAmt, 1, selectedItem?.price);

          arr[payload?.index].discount_amount = newDiscountAmt;
          arr[payload?.index].discount = newDiscount;
          arr[payload?.index].quantity = 1;
        }

        state.selectedServicesPackages = arr;
      } else if (type === 'remove') {
        var newArr = arr?.filter((item) => item?.id !== selectedItem?.id);

        state.selectedServicesPackages = newArr;
      }
    },
    handleTreatmentNote: (state, { payload }) => {
      if (payload.type === 'empty') {
        state.singleTreatmentNoteObj = payload?.singleObj;
        state.singleNoteId = null;
      } else if (payload.type === 'edit') {
        state.singleTreatmentNoteObj = payload?.singleObj;
        state.singleNoteId = payload?.id;
      }
    },
    handleTreatmentNoteList: (state, { payload }) => {
      if (payload.type === 'delete') {
        const newArr = state.treatmentNotesList?.filter((item) => item?.id !== payload.id);
        state.treatmentNotesList = newArr;
      }
    },
    // israil gulzar added

    // handleSelectedServicesAndPackages: (state, { payload }) => {
    //   const arr = state.selectedServicesAndPackages;
    //   arr.push(payload.item);
    //   state.selectedServicesAndPackages = arr;
    //   if (sIndex > -1) arr[sIndex].quantity++;
    //     else {
    //       arr.push({
    //         ...payload?.item,
    //         quantity: 1,
    //         actual_quantity: 1,
    //         type: 'Service',
    //       });
    //     }
    // },
    handleSelectedServicesAndPackages: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.selectedServicesAndPackages];
        // console.log('israil', arr);
        const sIndex = arr.findIndex(
          // (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Service'
          (item) => item?.code === payload?.item?.code && item?.type === 'Service'
        );
        if (sIndex > -1) {
          // console.log('sIndex', sIndex);
          arr[sIndex].quantity++;
        } else {
          // console.log('sIndex - else', sIndex);
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
          });
        }
        state.selectedServicesAndPackages = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.selectedServicesAndPackages];
        const pIndex = arr.findIndex(
          // (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
          (item) => item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          // var serviceArr = [];
          // state?.selectedServicesAndPackages?.map((si) => {
          //   serviceArr.push({ ...si, actual_quantity: si?.quantity });
          // });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            // services: serviceArr,
          });
        }
        state.selectedServicesAndPackages = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.selectedServicesAndPackages];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.selectedServicesAndPackages = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.selectedServicesAndPackages];
        if (payload?.item?.type === 'Consultation') {
          state.appointmentData.charge_consultation = false;
        }
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.selectedServicesAndPackages = newArr;
      } else if (payload?.check === 'removeConst') {
        var arr = [...state?.selectedServicesAndPackages];
        var newArr = arr?.filter((item) => item?.type !== 'consultation');

        state.selectedServicesAndPackages = newArr;
      } else if (payload?.check === 'empty') {
        state.selectedServicesAndPackages = [];
      } else if (payload?.check === 'list') {
        state.selectedServicesAndPackages = payload?.newList;
      }
    },

    removeSelectedServicesAndPackages: (state, { payload }) => {
      state.selectedServicesAndPackages = state.selectedServicesAndPackages.filter(
        (value) => value.id !== payload.index
      );
    },
    handleTreatmentSelectedServicesAndPackages: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.treatmentSelectedServicesAndPackages];
        const sIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Service'
        );
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
          });
        }
        state.treatmentSelectedServicesAndPackages = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.treatmentSelectedServicesAndPackages];
        const pIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          // var serviceArr = [];
          // state?.treatmentSelectedServicesAndPackages?.map((si) => {
          //   serviceArr.push({ ...si, actual_quantity: si?.quantity });
          // });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            // services: serviceArr,
          });
        }
        state.treatmentSelectedServicesAndPackages = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.treatmentSelectedServicesAndPackages];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.treatmentSelectedServicesAndPackages = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.treatmentSelectedServicesAndPackages];
        if (payload?.item?.type === 'Consultation') {
          state.appointmentData.charge_consultation = false;
        }
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.treatmentSelectedServicesAndPackages = newArr;
      } else if (payload?.check === 'removeConst') {
        var arr = [...state?.treatmentSelectedServicesAndPackages];
        var newArr = arr?.filter((item) => item?.type !== 'consultation');

        state.treatmentSelectedServicesAndPackages = newArr;
      } else if (payload?.check === 'empty') {
        state.treatmentSelectedServicesAndPackages = [];
      } else if (payload?.check === 'list') {
        state.treatmentSelectedServicesAndPackages = payload?.newList;
      }
    },
    handleReferralServicesAndPackages: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.referralObject.referralServicesAndPackages];
        const sIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Service'
        );
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
          });
        }
        state.referralObject.referralServicesAndPackages = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.referralObject.referralServicesAndPackages];
        const pIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          // var serviceArr = [];
          // state?.referralObject.referralServicesAndPackages?.map((si) => {
          //   serviceArr.push({ ...si, actual_quantity: si?.quantity });
          // });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            // services: serviceArr,
          });
        }
        state.referralObject.referralServicesAndPackages = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.referralObject.referralServicesAndPackages];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.referralObject.referralServicesAndPackages = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.referralObject.referralServicesAndPackages];
        if (payload?.item?.type === 'Consultation') {
          state.appointmentData.charge_consultation = false;
        }
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.referralObject.referralServicesAndPackages = newArr;
      } else if (payload?.check === 'removeConst') {
        var arr = [...state?.referralObject.referralServicesAndPackages];
        var newArr = arr?.filter((item) => item?.type !== 'consultation');

        state.referralObject.referralServicesAndPackages = newArr;
      } else if (payload?.check === 'empty') {
        state.referralObject.referralServicesAndPackages = [];
      } else if (payload?.check === 'list') {
        state.referralObject.referralServicesAndPackages = payload?.newList;
      }
    },

    autoFillTreatmentSelectedServicesAndPackages: (state, { payload }) => {
      state.treatmentSelectedServicesAndPackages = payload?.newList;
    },
    removeReferralServicesAndPackages: (state, { payload }) => {
      if (payload.isReset) {
        state.referralObject.referralServicesAndPackages = [];
        return;
      }
      state.referralObject.referralServicesAndPackages = state.referralObject.referralServicesAndPackages.filter(
        (_, index) => index !== payload.index
      );
    },
    removeTreatmentSelectedServicesAndPackages: (state, { payload }) => {
      if (payload.isReset) {
        state.treatmentSelectedServicesAndPackages = [];
        return;
      }
      state.treatmentSelectedServicesAndPackages = state.treatmentSelectedServicesAndPackages.filter(
        (_, index) => index !== payload.index
      );
    },
    updateDeliverdQuantities: (state, { payload }) => {
      state.selectedServicesAndPackages = state.selectedServicesAndPackages.map((val) => {
        const newObj = { ...val };
        if (val.status === 'Approved' && payload?.row?.id === val.id) {
          newObj.deliverd_quantities = payload.qty;
        }
        return newObj;
      });
    },
    handleChangeNote: (state, { payload }) => {
      state.clinic_comment[payload.type] = payload.value;
    },
    handleChangeDocument: (state, { payload }) => {
      state.clinic_comment[payload.type] = payload.value; //
    },
    handleReferralObject: (state, { payload }) => {
      state.referralObject[payload.type] = payload.value; //
    },
    handleResetAllClinical: (state, { payload }) => {
      state.activityLogs = [];
    },
    handleClinicalActivityLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
  },
  extraReducers: {
    ['clinical/CreateAptClinicNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.caseSummaryList = data;
      }
    },
    ['clinical/GetCaseSummary/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.caseSummaryList = data;
      }
    },
    ['clinical/GetAptClinic/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        // var newArr = data?.data?.map((i) => {
        //   var dateArr = i?.appointment_date?.split('-')?.map(Number);
        //   const [hourString, minute] = i?.appointment_time.split(':');
        //   const hour = +hourString % 24;
        //   const newTimeStr = (hour % 12 || 12) + ':' + minute;
        //   var timeArr = newTimeStr?.split(':')?.map(Number);
        //   var dateTimeArr = dateArr.concat(timeArr);
        //   var sDate = new Date(dateTimeArr[0], dateTimeArr[1] - 1, dateTimeArr[2], dateTimeArr[3], dateTimeArr[4]);

        //   const newTime = toHoursAndMinutes(toSeconds(i?.appointment_time) + i?.duration * 60);
        //   const [hString, min] = newTime.split(':');
        //   const newhour = +hString % 24;
        //   const newTStr = (newhour % 12 || 12) + ':' + min;
        //   var timeArr = newTStr?.split(':')?.map(Number);
        //   var newDateTArr = dateArr.concat(timeArr);
        //   var endDate = new Date(newDateTArr[0], newDateTArr[1] - 1, newDateTArr[2], newDateTArr[3], newDateTArr[4]);
        //   // console.log(hString, min, newTime, newTime.split(':'));

        //   return {
        //     ...i,
        //     title: `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`,
        //     start: sDate,
        //     end: endDate,
        //   };
        // });
        // state.aptClinicList = {
        //   ...data,
        //   data: newArr,
        // };
        var cardArr = [];
        data?.count?.map((item) => {
          cardArr.push({
            id: item?.id,
            title: item?.name || '',
            bgColor: item?.colour || '',
            count: item?.count || 0,
            icon: '',
          });
        });
        state.aptClinicList = {
          ...data,
          count: [
            {
              id: '',
              title: 'Total Patients',
              bgColor: 'green',
              count: data?.new_patient || 0,
              icon: '',
            },
            ...cardArr,
          ],
        };
      }
    },
    ['clinical/GetBUStaff/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.BUStaffList = data?.data;
      }
    },
    ['clinical/SingleAptClinicView/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        state.SingleAptClinicObj = data?.data;
      }
    },
    ['clinical/SingleAptClinicVitalSigns/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.vitalSignsList = data?.data;
      }
    },
    ['clinical/SingleAptClinicVitalSignsViewPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.vitalSignsListViewPrint = data?.data;
      }
    },
    ['clinical/GetClinicalAllergies/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allergies = data?.data?.allergies;
      }
    },
    ['clinical/GetClinicalAllergiesViewPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.allergiesViewPrint = data?.data?.allergies;
      }
    },

    ['clinical/GetClinicalMedicalhistory/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const {
          past_medical_history,
          past_surgical_history,
          birth_history,
          vaccination_history,
          past_dental_history,
          diagnosis_medical_history,
          chief_complaint_medical_history,
          patient_history_medical_history,
          patient_illness_medical_history,
          physical_examination_medical_history,
          treatment_plan_medical_history,
        } = data?.data;
        state.medicalHistory = {
          past_medical_history: past_medical_history?.title,
          past_surgical_history: past_surgical_history?.title,
          birth_history: birth_history?.title,
          vaccination_history: vaccination_history?.title,
          past_dental_history: past_dental_history?.title,

          diagnosis_medical_history: diagnosis_medical_history?.title,
          chief_complaint_medical_history: chief_complaint_medical_history?.title,
          patient_history_medical_history: patient_history_medical_history?.title,
          patient_illness_medical_history: patient_illness_medical_history?.title,
          physical_examination_medical_history: physical_examination_medical_history?.title,
          treatment_plan_medical_history: treatment_plan_medical_history?.title,
        };
      }
    },
    ['clinical/GetClinicalMedicalhistoryViewPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const {
          past_medical_history,
          past_surgical_history,
          birth_history,
          vaccination_history,
          past_dental_history,
          diagnosis_medical_history,
          chief_complaint_medical_history,
          patient_history_medical_history,
          patient_illness_medical_history,
          physical_examination_medical_history,
          treatment_plan_medical_history,
        } = data?.data;
        state.medicalHistoryViewPrint = {
          past_medical_history: past_medical_history?.title,
          past_surgical_history: past_surgical_history?.title,
          birth_history: birth_history?.title,
          vaccination_history: vaccination_history?.title,
          past_dental_history: past_dental_history?.title,

          diagnosis_medical_history: diagnosis_medical_history?.title,
          chief_complaint_medical_history: chief_complaint_medical_history?.title,
          patient_history_medical_history: patient_history_medical_history?.title,
          patient_illness_medical_history: patient_illness_medical_history?.title,
          physical_examination_medical_history: physical_examination_medical_history?.title,
          treatment_plan_medical_history: treatment_plan_medical_history?.title,
        };
      }
    },

    ['clinical/GetClinicalSoapNoteHistory/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.soapNoteObj = {
          subjective_soap: data?.data?.subjective_soap?.title,
          objective_soap: data?.data?.objective_soap?.title,
          assessment_soap: data?.data?.assessment_soap?.title,
          plan_soap: data?.data?.plan_soap?.title,
        };
      }
    },
    ['clinical/GetClinicalSoapNoteHistoryPrintView/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.soapNoteObjPrintView = {
          subjective_soap: data?.data?.subjective_soap?.title,
          objective_soap: data?.data?.objective_soap?.title,
          assessment_soap: data?.data?.assessment_soap?.title,
          plan_soap: data?.data?.plan_soap?.title,
        };
      }
    },
    ['clinical/GetClinicalAppointmentNotes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.clinic_comment = {
          title: data?.data[0]?.title,
        };
      }
    },
    ['clinical/GetClinicalAppointmentNotesViewPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.clinic_comment_view_print = {
          title: data?.data[0]?.title,
        };
      }
    },

    ['clinical/GetClinicalPresentComplaint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const { body_sites, hpi_remarks, present_illness, presenting_complaint, provisional_diagnosis } = data?.data;
        state.body_sites = body_sites;
        state.hpi_remarks = hpi_remarks;
        state.present_illness = present_illness;
        state.chief_complaints = presenting_complaint;
        var arr = [];
        provisional_diagnosis?.forEach((item) => {
          arr.push({
            id: item?.id,
            icd_code: item?.icd_code,
            icd_description: item?.icd_description,
            status: {
              type: item?.type,
            },
          });
        });
        state.provisional_diagnosis = arr;
      }
    },
    ['clinical/GetClinicalPresentComplaintPrintView/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const { body_sites, hpi_remarks, present_illness, presenting_complaint, provisional_diagnosis } = data?.data;
        state.body_sites_view_print = body_sites;
        state.hpi_remarks_view_print = hpi_remarks;
        state.present_illness_view_print = present_illness;
        state.chief_complaints_view_print = presenting_complaint;
        var arr = [];
        provisional_diagnosis?.forEach((item) => {
          arr.push({
            icd_code: item?.icd_code,
            icd_description: item?.icd_description,
            status: item?.diagnosis_status,
          });
        });
        state.provisional_diagnosis_view_print = arr;
      }
    },

    ['clinical/GetClinicalFinalDiagosis/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        var arr = [];
        data?.data?.forEach((item) => {
          arr.push({
            id: item?.id,
            icd_code: item?.icd_code,
            icd_description: item?.icd_description,
            status: {
              type: item?.type,
            },
          });
        });
        state.final_diagnosis = arr;
      }
    },
    ['clinical/GetClinicalFinalDiagosisViewPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.final_diagnosis_view_print = data?.data;
      }
    },

    ['clinical/CreateAptNotes/fulfilled']: (state, { payload: { status, data }, meta: { arg } }) => {
      if (status === 200) {
        if (arg.status === 'Finalize') {
          state.SingleAptClinicObj.clinic_note_status = arg.status;
        }
        toast.success(data?.message);
      }
    },
    ['clinical/GetAptNursingNotes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.vital_sign = data?.data?.vital_sign;
      }
    },
    ['clinical/PreviousSoapHistory/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },
    ['clinical/getDoctorClinicCommentPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.doctor_clinic_comments_print = data.data;
      }
    },
    ['clinical/getDoctorClinicComment/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.doctor_clinic_comments = data.data;
      }
    },
    ['clinical/GetCchpi/fulfilled']: (
      state,
      {
        payload: {
          status,
          data: { data },
        },
      }
    ) => {
      if (status === 200) {
        state.cchpiList = data;
        state.chief_complaints = data?.chief_complaints;
        state.present_illness = data?.present_illness;
        state.body_sites = data?.body_sites;
        state.hpi_remarks = data?.hpi_remarks;
      }
    },
    ['clinical/GetDiseasesClinicNotes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.diseasesClinicNotesList = data?.data;
      }
    },
    ['clinical/GetServicesClinicNotes/fulfilled']: (
      state,
      {
        payload: {
          status,
          data: { data },
        },
      }
    ) => {
      if (status === 200) {
        state.selectedServicesPackages = data?.billing;
      }
    },
    ['clinical/GetPhysicalExamNotes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.physicalExamNotesList = data?.data;
      }
    },
    ['clinical/GetServicesPackages/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.servicesPackagesList = data?.data;
      }
    },
    ['clinical/TemplateNoteSearch/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.templateNoteSearchList = data?.data;
      }
    },
    ['clinical/SinglePatientApt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singlePatientAptList = data?.data;
      }
    },
    ['clinical/GetSingleTreatmentNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.singleTreatmentNoteObj = data?.data;
      }
    },
    ['clinical/DeleteClinicalTreatmentNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['clinical/DeleteTreatmentNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['clinical/GetTreatmentNotes/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.treatmentNotesList = data?.data;
      }
    },
    ['clinical/GetPrevTreatmentNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.prevTreatmentNoteObj = data?.data;
      }
    },
    ['clinical/GetSingleServiceOrderAppointment/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const { draft_services, approved_services } = data?.data;
        const newArrOfAprvdS = approved_services.map((data) => {
          return { ...data, deliverd_quantities: 0 };
        });
        state.selectedServicesAndPackages = [...(draft_services || []), ...(newArrOfAprvdS || [])];
      }
    },
    ['clinical/GetSingleServiceOrderAppointmentViewPrint/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const { draft_services, approved_services } = data?.data;
        const newArrOfAprvdS = approved_services.map((data) => {
          return { ...data, deliverd_quantities: 0 };
        });
        state.selectedServicesAndPackagesViewPrint = [...(draft_services || []), ...(newArrOfAprvdS || [])];
      }
    },
    ['clinical/GetRecordSingleServiceOrderAppointment/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        const { draft_services, approved_services } = data?.data;
        const newArrOfAprvdS = approved_services.map((data) => {
          return { ...data, deliverd_quantities: 0 };
        });
        state.recordServicesAndPackages = [...(draft_services || []), ...(newArrOfAprvdS || [])];
      }
    },
    ['clinical/ChangeStatusAppointmentDeliveryNote/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        state.selectedServicesAndPackages = state.selectedServicesAndPackages.map((value) => {
          const newValue = { ...value };
          if (meta?.arg?.reference_id === value.id && value.status === 'Approved') {
            newValue.invoice_status = 'Completed';
            newValue.delivery_note_quantity =
              Number(newValue.delivery_note_quantity) + Number(newValue.deliverd_quantities);
            newValue.deliverd_quantities = 0;
          }

          return newValue;
        });
        toast.success(data.message);
      }
    },

    ['clinical/storeAppointmentTemplateNote/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/UpdateAppointmentTemplateNote/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/UploadClinicDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/EditClinicalDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/DeleteClinicDocument/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/GetClinicDocumentView/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.ClinicDocumentView = data?.data;
      }
    },
    ['clinical/GetClinicDocument/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.clinicDocuments = data?.data;
      }
    },
    ['clinical/ReferralList/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.referralObject.referralList = data?.data;
      }
    },
    ['clinical/ReferralListPrintView/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.referralListPrintView = data?.data;
      }
    },
    ['clinical/ViewAppointmentReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.referralObject.referralServicesAndPackages = [
          ...(data?.data?.services || []),
          ...(data?.data?.packages || []),
        ];
        state.referralObject.speciality_id = {
          id: data?.data?.speciality_information?.id,
          speciality_name: data?.data?.speciality_information?.name,
        };
        state.referralObject.sub_speciality_id = data?.data?.sub_speciality_information;
        state.referralObject.business_unit_id = data?.data?.to_business_unit_information;
        state.referralObject.staff_id = data?.data?.to_staff_information;
        state.referralObject.note = data?.data?.note;
        state.referralObject.id = data?.data?.id;
      }
    },
    ['clinical/SendAppointmentReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/DeleteReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/UpdateAppointmentReferral/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/viewAppointmentTemplateNote/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.bodyCharts = data?.data?.body_chart;
      }
    },
    ['clinical/SearchClinicalPatient/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.clinicalPList = data?.data;
      }
    },
    ['clinical/GetMdRptSoapNoteHistory/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.soapNoteObj = {
          subjective_soap: data?.data?.subjective_soap?.title,
          objective_soap: data?.data?.objective_soap?.title,
          assessment_soap: data?.data?.assessment_soap?.title,
          plan_soap: data?.data?.plan_soap?.title,
        };
      }
    },
    ['clinical/handlePinAppr/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['clinical/GetPrintClinicalNote/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['clinical/GetPrintMedicalRecord/fulfilled']: (state, { payload: { status, data }, meta }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
  },
});

export const {
  handleCalendarViewType,
  handleOpenMedicalRecord,
  handleCalendarEvent,
  handleClinicalPatientConfirmed,
  handleClinicalReset,
  handleBodyCharts,
  resetReferral,
  handleVitalSigns,
  handleAllergies,
  handleMedicalHistory,
  handleSoapNote,
  storeAppointmentID,
  handleCheifComplaints,
  handleDiagonisisCode,
  handleHpiRemarks,
  handleBodySiteList,
  handlePresentIllnessList,
  handleFinalDiagonisisCode,
  handleServicePackageList,
  handleTreatmentNote,
  handleTreatmentNoteList,
  handleSelectedServicesAndPackages,
  handleTreatmentSelectedServicesAndPackages,
  removeSelectedServicesAndPackages,
  removeTreatmentSelectedServicesAndPackages,
  handleOpenMedicalHistory,
  removeReferralServicesAndPackages,
  autoFillTreatmentSelectedServicesAndPackages,
  updateDeliverdQuantities,
  handleChangeNote,
  handleChangeDocument,
  handleReferralServicesAndPackages,
  handleReferralObject,
  handleClincalProvisionalDiagnosis,
  handleResetFilter,
  handleFilterObj, handleClinicalActivityLogs, handleResetAllClinical
} = ClinicalSlice.actions;

export default ClinicalSlice.reducer;
