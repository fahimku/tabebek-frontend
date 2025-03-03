import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment/moment';
import { toast } from 'react-toastify';
import {
  getDateFormate,
  getGrossAmount,
  getNetAmount,
  getToday,
  toHoursAndMinutes,
  toSeconds,
} from '../../../../../constants/helper';
import { removeDuplicates } from 'src/utils/removeDuplicateValue';

const spAllObj = {
  id: '',
  name: 'All',
};

const subSpAllObj = {
  id: -1,
  name: 'All',
  sub_specialities: [],
};

const fObj = {
  staff_id: [],
  sp_id: spAllObj,
  sub_sp_id: subSpAllObj,
  appt_date: new Date(),
  patient_id: null,
  appt_status: '',
  appointment_id: '',
  start_date: getToday(),
  end_date: getToday(),
};

const AppointmentSlice = createSlice({
  name: 'appointment',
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
    staffdurationList: [],
    singleAppointment: {},
    appointmentStatusList: [],
    searchPatientList: [],
    billServicePackagesList: [],
    billAssignServicesList: [],
    billAssignPackagesList: [],
    billAllServicesList: [],
    billAllPackagesList: [],
    patientServiceOrder: [],
    singlePackageServicesList: [],
    servicesFromPackagesList: [],
    cheifComplaintList: [],
    icdList: [],
    icdCodeList: [],
    aptDeleteReasonList: [],
    activityLogs: [],
    consulServiceObj: null,
    appointmentData: {
      appointment_id: '',
      patient_type: '',
      visit_type: 'Standard',
      appointment_status: 'Scheduled',
      resource: '',
      appointment_date: getDateFormate(getToday()),
      start_time: '',
      duration: '',
      end_time: '',
      service_type: 'Consultation',
      appointment_type: 'New Appt',
      consent_form: '',
      reminder_profile: '',
      staff_id: {},
      specialty_id: '',
      sub_specialty_id: '',
      patient_id: {},
      chief_complaints: [],
      diagnosis: [],
      billing: [],
      invoice_information: {},
      invoice_service: [],
      charge_consultation: false,
      comment: '',
    },
    vitalDateList: ['', '', '24 Dec, 2022 11:35 AM'],
    vitalList: [
      {
        label: 'Temperature(F)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Pluse(bpm)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Blood Pressure(mmHg)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Respiratory Rate(rpm)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Oxygen Saturation(%)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Height(inch)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Weight(lbs)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'BMI(kg/m2',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Pain(1-10)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Head Circumference(in)',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
      {
        label: 'Smoking Status',
        inputValue: '',
        vitalsArr: ['tem1'],
      },
    ],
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
    slotObj: {},
    aptList: [],
    classAppts: [],
    dataSet: [],
    insuranceForCashPatientList: [],
    departmentList: [],
    eligibilityData: {},
    searchAppointmentList: [],
    aptDoctorsList: [],
    aptPatientsList: [],
    aptconsentsList: [],
    aptUniqueId: null,
    isConsentApiCall: false,
    bulkAptsServicesList: [],
    selectedBulkServices: [],
    isCalendarView: 'Calendar',
    selectedStaffPrice: 0,
    calendarSpList: [],
    searchApptFilterObj: fObj,
    isPatientApptAvailable: false,
    patientApptAvailableObj: null,
    singlebillAppointmentList: [],
    singlebillApptLockList: [],
    singlebillApptUsedList: [],
    deletedBulkItems: [],
    appointmentReferralFilters: {
      to_staff_id: '',
      bill_type: '',
      patient_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      status: '',
      start_date: '',
      end_date: '',
      from_staff_id: '',
    },
    apptReferralObject: {
      referralServicesAndPackages: [],
      patientList: [],
      patientAptList: [],
      apptReferralSingleObject: null,
    },
    futureClassAppt: [],
  },
  reducers: {
    handleReferralServicesAndPackagesApt: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.apptReferralObject.referralServicesAndPackages];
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
        state.apptReferralObject.referralServicesAndPackages = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.apptReferralObject.referralServicesAndPackages];
        const pIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
          });
        }
        state.apptReferralObject.referralServicesAndPackages = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.apptReferralObject.referralServicesAndPackages];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.apptReferralObject.referralServicesAndPackages = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.apptReferralObject.referralServicesAndPackages];
        if (payload?.item?.type === 'Consultation') {
          state.appointmentData.charge_consultation = false;
        }
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.apptReferralObject.referralServicesAndPackages = newArr;
      } else if (payload?.check === 'removeConst') {
        var arr = [...state?.apptReferralObject.referralServicesAndPackages];
        var newArr = arr?.filter((item) => item?.type !== 'consultation');

        state.apptReferralObject.referralServicesAndPackages = newArr;
      } else if (payload?.check === 'empty') {
        state.apptReferralObject.referralServicesAndPackages = [];
      } else if (payload?.check === 'list') {
        state.apptReferralObject.referralServicesAndPackages = payload?.newList;
      }
    },

    removeReferralServicesAndPackagesApt: (state, { payload }) => {
      if (payload.isReset) {
        state.apptReferralObject.referralServicesAndPackages = [];
        return;
      }
      state.apptReferralObject.referralServicesAndPackages =
        state.apptReferralObject.referralServicesAndPackages.filter((_, index) => index !== payload.index);
    },
    handleAppointmentReferralFilters: (state, { payload }) => {
      state.appointmentReferralFilters[payload.check] = payload.value;
    },
    handleLockServices: (state, { payload }) => {
      state.singlebillApptLockList = [];
      state.singlebillApptUsedList = [];
      state.deletedBulkItems = [];
    },
    handlePatientApptAvailability: (state, { payload }) => {
      if (payload?.check === 'okay') {
        state.isPatientApptAvailable = payload.newValue;
      } else {
        state.isPatientApptAvailable = false;
        state.patientApptAvailableObj = null;
      }
    },
    handleSearchApptFilters: (state, { payload }) => {
      if (payload.check === 'staff') {
        if (payload?.newValue) {
          state.searchApptFilterObj.staff_id = payload?.newValue;
          state.searchApptFilterObj.sp_id = spAllObj;
          state.searchApptFilterObj.sub_sp_id = subSpAllObj?.id;
          state.isFilterChanged = true;
        } else {
          state.searchApptFilterObj.staff_id = payload?.newValue;
          state.calendarSpList = [];
        }
      } else if (payload?.check === 'appointment_id') {
        state.searchApptFilterObj.appointment_id = payload?.newValue;
      } else if (payload.check === 'sp') {
        state.searchApptFilterObj.sp_id = payload?.newValue;
        state.searchApptFilterObj.sub_sp_id = payload?.subSpValue;
        state.isFilterChanged = true;
      } else if (payload.check === 'subSp') {
        state.searchApptFilterObj.sub_sp_id = payload?.newValue;
      } else if (payload.check === 'patient_id') {
        state.searchApptFilterObj.patient_id = payload?.newValue;
        state.isFilterChanged = true;
      } else if (payload.check === 'appt_status') {
        state.searchApptFilterObj.appt_status = payload?.newValue;
        state.isFilterChanged = true;
      } else if (payload.check === 'apptDate') {
        state.searchApptFilterObj.appt_date = new Date(payload?.newValue);
        state.isFilterChanged = true;
      } else if (payload.check === 'filterCheck') {
        state.isFilterChanged = payload.newValue;
      } else if (payload?.check === 'start_date') {
        state.searchApptFilterObj.start_date = payload?.newValue;
      } else if (payload?.check === 'end_date') {
        state.searchApptFilterObj.end_date = payload?.newValue;
      } else if (payload?.check === 'reset') {
        state.searchApptFilterObj = fObj;
      }
    },
    handleApptList: (state, { payload }) => {
      if (payload?.check === 'apptFilter') {
        var newArr = [...state.searchAppointmentList];
        newArr[payload.index].appt_status_information = payload?.value;
        state.searchAppointmentList = newArr;
      } else if (payload?.check === 'apptConfirm') {
        var newArr = [...state.searchAppointmentList];
        newArr[payload.index].appointment_information.patient_confirmed = payload?.newValue;
        state.searchAppointmentList = newArr;
      } else {
        state.searchAppointmentList = payload;
      }
    },
    handleCalendarView: (state, { payload }) => {
      state.isCalendarView = payload;
    },
    handleConsentApiCall: (state, { payload }) => {
      state.isConsentApiCall = payload;
    },
    handleAptUniqueId: (state, { payload }) => {
      state.aptUniqueId = payload;
    },
    handleAptData: (state, { payload }) => {
      const { check } = payload;
      if (check === '0') {
        state.dataSet = [];
      } else if (check === '1') {
        state.dataSet = [];
        var newArr = [];
        var pracArr = [...state.practitionerList];
        var t1 = toSeconds(state.slotObj?.start_time);
        var t2 = toSeconds(state.slotObj?.end_time);
        var minsPerRows = Number(5) * 60;
        // console.log(current(state.practitionerList), pracArr);
        for (t1; t1 < t2; t1 = t1 + minsPerRows) {
          var docArr = [];

          pracArr?.map((docItem) => {
            var aptArr = state.aptList?.filter((a) => a?.staff_id === docItem?.id && toSeconds(a?.start_time) === t1);
            var classArr = state.classAppts?.filter(
              (c) => c?.staff_id === docItem?.id && toSeconds(c?.start_time) === t1
            );
            // aptArr.push(...classArr);
            // console.log({ aptArr, classArr });
            var findOne = null;
            var findTwo = null;
            var statusCheck = true;
            if (docItem?.roster?.available_status) {
              findOne = docItem?.break_time?.find(
                (breakTime) => t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)
              );
              findTwo = docItem?.temp_break?.find(
                (tempBreak) => t1 >= toSeconds(tempBreak?.start_time) && t1 < toSeconds(tempBreak?.end_time)
              );

              statusCheck =
                toSeconds(docItem?.roster?.start_time) <= t1 &&
                toSeconds(docItem?.roster?.end_time) >= t1 &&
                !findOne?.start_time &&
                !findTwo?.start_time;
              // console.log(1, statusCheck);
            } else {
              statusCheck = false;
              // console.log(2, statusCheck);
            }

            docArr.push({
              staff_id: docItem,
              statusCheck,
              findOne,
              findTwo,
              aptArr,
              classArr,
            });
          });
          newArr.push({
            time: toHoursAndMinutes(t1)?.slice(0, 5),
            docArr,
          });
        }
        state.dataSet = newArr;
      }
    },
    handleAptLoading: (state, { payload }) => {
      state.aptLoading = payload;
    },
    handleStaffDurationList: (state, { payload }) => {
      var durList = state.slotObj?.duration?.split(',');
      var timeList = [...state.staffTimeSlotList];
      var selectedTime = toSeconds(payload.newValue?.start_time);
      var newduration = 0;
      var check = false;
      var arr = [];
      timeList?.map((item) => {
        var itemTime = toSeconds(item?.start_time);
        if (selectedTime <= itemTime) {
          if (!check) {
            newduration += Number(5);
          }
          check = item?.status;
        }
      });
      durList?.map((item) => {
        if (item <= newduration) {
          arr.push(item);
        }
      });
      state.staffdurationList = arr;
      // handleAppointmentData({
      //   check: 'duration',
      //   value: arr[0],
      // });
    },
    handleAptFilters: (state, { payload }) => {
      switch (payload.check) {
        case 'date':
          state.aptFilters = {
            ...state.aptFilters,
            date: payload?.newValue,
          };
          break;
        case 'calDate':
          state.aptFilters = { ...state.aptFilters, date: payload?.newValue };
          break;
        case 'sp':
          var arr0 = state.aptSpecialitiesList;
          var arr1 = [];

          arr0?.map((item) => {
            if (item?.id === payload?.newValue) {
              item?.sub_specialities?.map((subItem, index) => {
                arr1.push(subItem);
              });
            }
          });
          state.subspecialitiesWithIdList = arr1;

          state.aptFilters = {
            ...state.aptFilters,
            speciality_id: payload?.newValue,
            sub_speciality_id: arr1[0]?.id,
            staff_id: [],
          };
          // for create apt
          state.appointmentData.sub_specialty_id = arr0[0]?.sub_specialities[0]?.id;
          break;
        case 'sub':
          state.aptFilters.sub_speciality_id = payload?.newValue;
          // for create apt
          state.appointmentData.sub_specialty_id = payload?.newValue;
          break;
        case 'doc':
          state.aptFilters = {
            ...state.aptFilters,
            staff_id: payload?.newValue,
          };

          if (payload?.newValue?.length !== 0) {
            state.practitionerList = payload?.newValue;
            state.createAptStaffList = payload?.newValue;
          } else {
            var arr = [...state.businessUnitStaffList];
            state.practitionerList = arr;
            state.createAptStaffList = arr;
          }
          break;
      }
    },
    handleSubSpecList: (state, { payload }) => {
      state.subspecialitiesWithIdList = payload;
    },
    handleVitals: (state, { payload }) => {
      var arr = [...state.vitalList];
      if (payload?.check === 'input') {
        arr[payload?.index].inputValue = payload?.value;
        state.vitalList = arr;
      } else if (payload?.check === 'save') {
        var arr1 = [...state.vitalDateList];
        const currentDay = moment(new Date()).format('YYYY-MM-DD HH:mm');
        arr1.push(currentDay);

        arr?.map((item, index) => {
          item?.vitalsArr.push(item?.inputValue);
          arr[index].inputValue = '';
        });

        state.vitalList = arr;
        state.vitalDateList = arr1;
      }
    },
    handleAppointmentData: (state, { payload }) => {
      if (payload?.check === 'aptID') {
        state.appointmentData.appointment_id = payload?.value;
      } else if (payload?.check === 'date') {
        state.appointmentData.appointment_date = payload?.value;
      } else if (payload?.check === 'spec') {
        state.appointmentData.specialty_id = payload?.value;
      } else if (payload?.check === 'subspec') {
        state.appointmentData.sub_specialty_id = payload?.value;
      } else if (payload?.check === 'patient') {
        state.appointmentData.patient_id = payload?.value;
        // state.appointmentData.patient_type = payload?.value?.bill_type;
        state.cheifComplaintList = [];
        state.icdCodeList = [];
      } else if (payload?.check === 'patientBillType') {
        state.appointmentData.patient_type = payload?.value;
        // if (payload.value === "Insurance") {
        //   state.appointmentData.visit_type = "Followup";
        // }
      } else if (payload?.check === 'visitType') {
        state.appointmentData.visit_type = payload?.value;
      } else if (payload?.check === 'doctor') {
        state.appointmentData.staff_id = payload?.value;
      } else if (payload?.check === 'aptType') {
        state.appointmentData.appointment_type = payload?.value;
      } else if (payload?.check === 'aptStatus') {
        state.appointmentData.appointment_status = payload?.value;
      } else if (payload?.check === 'startTime') {
        state.appointmentData.start_time = payload?.value;
      } else if (payload?.check === 'duration') {
        state.appointmentData.duration = payload?.value;
        var t1 = toSeconds(state.appointmentData.start_time?.start_time);
        var d1 = parseFloat(payload?.value || 0) * 60;
        state.appointmentData.end_time = toHoursAndMinutes(t1 + d1);
      } else if (payload?.check === 'resource') {
        state.appointmentData.resource = payload?.value;
      } else if (payload?.check === 'serviceType') {
        state.appointmentData.service_type = payload?.value;
      } else if (payload?.check === 'consentForm') {
        state.appointmentData.consent_form = payload?.value;
      } else if (payload?.check === 'reminderProfile') {
        state.appointmentData.reminder_profile = payload?.value;
      } else if (payload?.check === 'chargeConsultation') {
        state.appointmentData.charge_consultation = payload?.value;
      } else if (payload?.check === 'allowSms') {
        state.appointmentData.allow_sms = payload?.value;
      } else if (payload?.check === 'patientConfirm') {
        state.appointmentData.patient_confirmed = payload?.value;
      } else if (payload?.check === 'comment') {
        state.appointmentData.comment = payload?.value;
      } else if (payload?.check === 'fill') {
        state.appointmentData = payload?.newObj;
      } else if (payload?.check === 'reset') {
        state.appointmentData = {
          appointment_id: '',
          patient_type: '',
          visit_type: 'Standard',
          appointment_status: 'Scheduled',
          resource: '',
          appointment_date: getToday(),
          start_time: '',
          duration: '',
          end_time: '',
          service_type: '',
          appointment_type: 'New Appt',
          consent_form: '',
          reminder_profile: '',
          staff_id: {},
          sub_specialty_id: '',
          patient_id: {},
          chief_complaints: [],
          diagnosis: [],
          billing: [],
          invoice_information: {},
          invoice_service: [],
          charge_consultation: false,
          comment: '',
          allow_sms: 0,
          patient_confirmed: false,
        };
        state.singleAppointment = [];
        state.cheifComplaintList = [];
        state.icdCodeList = [];
        state.searchPatientList = [];
        state.aptconsentsList = [];
        state.isConsentApiCall = false;
        state.selectedBulkServices = [];
        state.selectedStaffPrice = 0;
        state.patient_confirmed = false;
        state.deletedBulkItems = [];
      }
    },
    openCreateAppointment: (state, action) => {
      state.isCreateAppointment = action?.payload;
    },
    handleCheifComplaint: (state, { payload }) => {
      var arr = [...state.cheifComplaintList];
      if (payload?.check === 'add') {
        arr.push({
          chief_complaint: payload?.item,
        });
        state.cheifComplaintList = arr;
      } else if (payload?.check === 'remove') {
        let newArr = arr.filter((item) => item?.chief_complaint !== payload?.item?.chief_complaint);
        state.cheifComplaintList = newArr;
      }
    },
    handleIcdCode: (state, { payload }) => {
      var arr = [...state.icdCodeList];
      if (payload?.check === 'add') {
        const index = arr.findIndex((item) => item?.icd_code === payload?.item?.icd_code);

        if (index === -1) {
          arr.push(payload?.item);
        }

        state.icdCodeList = arr;
      } else if (payload?.check === 'remove') {
        let newArr = arr.filter((item) => item?.icd_code !== payload?.item?.icd_code);
        state.icdCodeList = newArr;
      }
    },
    handleBillPackageService: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.singlePackageServicesList];
        const sIndex = arr.findIndex((item) => !item?.service_order_id && item?.code === payload?.item?.code);
        //&& item?.type === 'Service'
        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            type: 'Service',
          });
        }
        state.singlePackageServicesList = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.singlePackageServicesList];
        const pIndex = arr.findIndex(
          (item) => !item?.service_order_id && item?.code === payload?.item?.code && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          state?.servicesFromPackagesList?.map((si) => {
            serviceArr.push({ ...si, actual_quantity: si?.quantity });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
          });
        }
        state.singlePackageServicesList = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.singlePackageServicesList];
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        arr[payload?.index].quantity = qtyValue;
        state.singlePackageServicesList = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.singlePackageServicesList];
        if (payload?.item?.type === 'Consultation') {
          state.appointmentData.charge_consultation = false;
        }
        var newArr = arr?.filter((_, index) => index !== payload?.index);

        state.singlePackageServicesList = newArr;
      } else if (payload?.check === 'removeConst') {
        var arr = [...state?.singlePackageServicesList];
        var newArr = arr?.filter((item) => item?.id !== state.consulServiceObj?.id);
        state.singlePackageServicesList = newArr;
        state.consulServiceObj = null;
      } else if (payload?.check === 'empty') {
        state.singlePackageServicesList = [];
      } else if (payload?.check === 'list') {
        state.singlePackageServicesList = payload?.newList;
      }
    },
    handleAptList: (state, { payload }) => {
      if (payload.type === 'addUpdate') {
        const apptArr = [...state.aptList];
        const staffArr = [...state.practitionerList];
        const findOne = apptArr?.findIndex((i) => i?.id === payload?.newAptObj?.id);
        if (findOne > -1) {
          const fintStaff = staffArr?.find((i) => i?.id === payload?.newAptObj?.staff_information?.id);
          const staffIndex = staffArr?.findIndex((i) => i?.id === payload?.newAptObj?.staff_information?.id);

          var newBreak = [];
          fintStaff?.break_time?.map((bItem) => {
            if (toSeconds(bItem?.start_time) !== toSeconds(payload?.prevStartTime)) {
              newBreak.push(bItem);
            }
          });
          fintStaff.break_time = newBreak;
          staffArr[staffIndex] = fintStaff;
          state.practitionerList = staffArr;
          apptArr[findOne] = payload?.newAptObj;
        } else {
          apptArr.push(payload?.newAptObj);
        }
        state.aptList = apptArr;
      } else if (payload.type === 'aptDelete') {
        const apptArr = [...state.aptList];
        const staffArr = [...state.practitionerList];
        const findOne = apptArr?.findIndex((i) => i?.id === payload?.newAptObj?.id);
        const filterArr = apptArr?.filter((i) => i?.id !== payload?.newAptObj?.id);
        if (findOne > -1) {
          const fintStaff = staffArr?.find((i) => i?.id === payload?.newAptObj?.staff_id?.id);
          const staffIndex = staffArr?.findIndex((i) => i?.id === payload?.newAptObj?.staff_id?.id);

          if (fintStaff) {
            var newBreak = [];
            fintStaff?.break_time?.map((bItem) => {
              if (toSeconds(bItem?.start_time) !== toSeconds(payload?.prevStartTime)) {
                newBreak.push(bItem);
              }
            });
            fintStaff.break_time = newBreak;
          }
          staffArr[staffIndex] = fintStaff;
          state.practitionerList = staffArr;
          // apptArr[findOne] = payload?.newAptObj;
          state.aptList = filterArr;
        }
      }
    },
    handleAptTimeList: (state, { payload }) => {
      var newArr = [];
      var t1 = toSeconds(payload?.doctor?.roster?.start_time);
      var t2 = toSeconds(payload?.doctor?.roster?.end_time);
      var minsPerRows = Number(5) * 60;

      for (t1; t1 < t2; t1 = t1 + minsPerRows) {
        var t1Time = toHoursAndMinutes(t1);
        var newObj = {
          start_time: t1Time?.slice(0, 5),
          status: false,
        };

        if (payload?.doctor?.roster?.available_status) {
          payload?.doctor?.break_time?.map((breakTime) => {
            if (t1 >= toSeconds(breakTime?.start_time) && t1 < toSeconds(breakTime?.end_time)) {
              newObj.status = true;
            }
          });
          payload?.doctor?.temp_break?.map((tempTime) => {
            if (t1 >= toSeconds(tempTime?.start_time) && t1 < toSeconds(tempTime?.end_time)) {
              newObj.status = true;
            }
          });
        } else {
          newObj.status = true;
        }
        newArr.push(newObj);
      }
      state.staffTimeSlotList = newArr;
      state.appointmentData.start_time = newArr[0];
      // handleStaffDurationList({ newValue: newArr[0] });
      // if (newArr?.length !== 0) {
      //   state.appointmentData.start_time = newArr[0];
      //   state.appointmentData.duration = state.staffdurationList[0];
      //   var t1 = toSeconds(newArr[0]?.start_time);
      //   var d1 = Number(state.staffdurationList[0]) * 60;
      //   state.appointmentData.end_time = toHoursAndMinutes(t1 + d1);
      // } else {
      //   console.log("sdf")
      //   state.appointmentData.start_time = '';
      //   state.appointmentData.duration = '';
      //   state.appointmentData.end_time = '';
      // }
    },
    handleReferralsLogs: (state, { payload }) => {
      const arr = [...state.activityLogs];
      if (payload?.check === 'addUpdate') {
        const addOrReplace = (arr, newObj) => [...arr.filter((o) => o.id !== newObj.id), { ...newObj }];
        state.activityLogs = addOrReplace(arr, payload);
      } else {
        state.activityLogs = [];
      }
    },
    handleApptBulkServices: (state, { payload }) => {
      const bulkArr = [...state.selectedBulkServices];
      if (payload?.check === 'addBulkService') {
        const findOne = bulkArr?.find((i) => i?.id === payload?.item?.id);
        // if (bulkArr?.length <= 1) {
        if (findOne?.id) {
          if (findOne.quantity < findOne.actual_quantity) {
            const index = bulkArr?.findIndex((i) => i?.id === payload?.item?.id);
            findOne.quantity = findOne?.quantity + 1;
            bulkArr[index] = findOne;
          } else {
            toast.warn('Reached to max. qty limit.');
          }
        } else {
          bulkArr.push({
            ...payload?.item,
            code: payload?.item?.service_information?.code,
            english_description: payload?.item?.service_information?.english_description,
            quantity: 1,
            actual_quantity: payload?.item?.service_information?.quantity,
          });
        }
        // } else {
        //   toast.warn('Only one service allowed.');
        // }
        state.selectedBulkServices = bulkArr;
      } else if (payload?.check === 'bulkRemove') {
        var newArr = bulkArr?.filter((_, index) => index !== payload?.index);
        var obj1 = bulkArr?.find((_, index) => index === payload?.index);
        if (obj1?.consume_quantity > 0) {
          const newObj = { ...obj1, quantity: obj1?.consume_quantity };
          state.deletedBulkItems = [...state.deletedBulkItems, newObj];
        }
        state.selectedBulkServices = newArr;
      } else if (payload?.check === 'bulkQty') {
        var qtyValue = payload?.value > 0 ? Number(payload?.value) : 1;

        bulkArr[payload?.index].quantity = qtyValue;
        state.selectedBulkServices = bulkArr;
      } else if (payload?.check === 'list') {
        var lsArr = [];
        var usArr = [];
        var deleteArr = [];
        payload?.newList?.map((i) => {
          if (i?.type === 'Service') {
            var remQty = Number(i?.consume_quantity) - Number(i?.credit_note_qty);
            if (Number(i?.quantity) - remQty > 0) {
              lsArr.push({
                ...i,
                quantity: Number(i?.quantity) - remQty,
              });
            } else if (remQty > 0) {
              deleteArr.push({
                ...i,
                quantity: remQty,
              });
            }
            if (remQty > 0) {
              usArr.push({
                ...i,
                quantity: remQty,
              });
            }
          } else {
            var arr1 = [];
            var arr2 = [];
            var arr3 = [];
            i?.services?.map((j) => {
              var remQty = Number(j?.consume_quantity) - Number(j?.credit_note_qty);
              if (Number(j?.quantity) - remQty > 0) {
                arr1.push({
                  ...i,
                  quantity: Number(j?.quantity) - remQty,
                });
              } else if (remQty > 0) {
                arr3.push({
                  ...i,
                  quantity: remQty,
                });
              }
              if (remQty > 0) {
                arr2.push({
                  ...i,
                  quantity: remQty,
                });
              }
            });
            lsArr.push({
              ...i,
              services: arr1,
            });
            if (arr3.length > 0) {
              deleteArr.push({
                ...i,
                services: arr3,
              });
            }
            if (arr2.length > 0) {
              usArr.push({
                ...i,
                services: arr2,
              });
            }
          }
        });
        state.selectedBulkServices = lsArr;
        state.singlebillApptUsedList = state.singlebillApptUsedList.concat(usArr);
        state.deletedBulkItems = deleteArr;
      }
    },
  },
  extraReducers: {
    ['appointment/AptInfo/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const res1 = data?.data?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        const res2 = data?.class_appointment?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        state.aptList = res1;
        state.classAppts = res2;
      }
    },
    ['appointment/GetPractitioner/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.subspecialitiesList = data?.data;
      }
    },
    ['appointment/GetAppointmentType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.appointmentTypeList = data?.data;
      }
    },
    ['appointment/GetStaffTimeSlot/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        // state.staffTimeSlotList = data?.data;
      }
    },
    ['apptCalendar/CalendarSpStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var newSpList = [...state.calendarSpList, ...data?.data];
        state.calendarSpList = removeDuplicates(newSpList);
      }
    },
    ['appointment/SearchPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchPatientList = data?.data;
        state.aptLoading = false;
      }
    },
    ['appointment/CreateAppointment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['appointment/UpdateAppointment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['appointment/ViewSingleAppointment/fulfilled']: (
      state,
      {
        payload: {
          data: { data },
          status,
        },
      }
    ) => {
      if (status === 200) {
        state.singleAppointment = data;
        state.appointmentData = {
          appointment_id: data?.appointment_id,
          patient_type: data?.patient_type,
          visit_type: data?.visit_type,
          appointment_status: data?.appointment_status,
          resource: data?.resource,
          appointment_date: data?.appointment_date,
          start_time: data?.start_time,
          duration: data?.duration?.duration,
          end_time: data?.end_time,
          service_type: data?.service_type,
          appointment_type: data?.appointment_type,
          consent_form: data?.consent_form,
          reminder_profile: data?.reminder_profile,
          staff_id: data?.staff_id,
          sub_specialty_id: data?.sub_specialty_id?.id,
          patient_id: {
            ...data?.patient_id,
            patient_mrn: data?.patient_mrn,
          },
          chief_complaints: data?.chief_complaints,
          diagnosis: data?.diagnosis,
          billing: data?.billing,
          invoice_information: data?.invoice_information,
          invoice_service: data?.invoice_service,
          charge_consultation: data?.charge_consultation,
          comment: data?.comment,
          // allow_sms: Number(data?.patient_id?.allow_sms) || 0,
          patient_confirmed: data?.appointment_information?.patient_confirmed,
        };
      }
    },
    ['appointment/DeleteAppointment/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['appointment/AppointmentStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['appointment/AppointmentDeleteReason/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aptDeleteReasonList = data?.data;
      }
    },
    ['appointment/AppointmentConsCharges/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.consulServiceObj = data?.data;
      }
    },
    ['appointment/ApptServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAllServicesList = data;
      }
    },
    ['appointment/ApptPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAllPackagesList = data;
      }
    },
    ['appointment/DeletePatientNote/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['appointment/ApptAssignedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAssignServicesList = data;
      }
    },
    ['appointment/ApptAssignedPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAssignPackagesList = data;
      }
    },
    ['appointment/SingleBillingPackageServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.servicesFromPackagesList = data?.data;
      }
    },
    ['appointment/GetICDCode/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.icdList = data?.data;
      }
    },
    ['appointment/ViewApptReferral/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptReferralObject.apptReferralSingleObject = data?.data;
        state.apptReferralObject.referralServicesAndPackages = [
          ...(data?.data.services || []),
          ...(data?.data.packages || []),
        ];
      }
    },
    ['appointment/AptSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arrList = data?.data;
        state.slotObj = data?.slot_info;
        state.staffdurationList = data?.slot_info?.duration?.split(',');
        state.aptSpecialitiesList = arrList;
        state.subspecialitiesWithIdList = arrList[0]?.sub_specialities;
        state.subspecialitiesList = arrList[0]?.sub_specialities;
        state.aptFilters.speciality_id = arrList[0]?.id;
        state.aptFilters.sub_speciality_id = arrList[0]?.sub_specialities[0]?.id;

        // for create apt
        state.appointmentData.specialty_id = arrList[0]?.id;
        state.appointmentData.sub_specialty_id = arrList[0]?.sub_specialities[0]?.id;
      }
    },
    ['appointment/AptSpFromFilter/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arrList = data?.data;
        state.slotObj = data?.slot_info;
        state.staffdurationList = data?.slot_info?.duration?.split(',');
        // state.aptSpecialitiesList = arrList;
        // state.subspecialitiesWithIdList = arrList[0]?.sub_specialities;
        // state.subspecialitiesList = arrList[0]?.sub_specialities;
        // state.aptFilters.speciality_id = arrList[0]?.id;
        // state.aptFilters.sub_speciality_id = arrList[0]?.sub_specialities[0]?.id;

        // for create apt
        // state.appointmentData.specialty_id = arrList[0]?.id;
        // state.appointmentData.sub_specialty_id = arrList[0]?.sub_specialities[0]?.id;
      }
    },
    ['appointment/GetAptPractitioners/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.practitionerList = data?.data; // for calendar
        state.businessUnitStaffList = data?.data; // for appt filters
        state.createAptStaffList = data?.data; // for create appt modal
      }
    },
    ['appointments/CalendarReferralPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptReferralObject.patientList = data?.data;
      }
    },
    ['appointment/PatientApptSearch/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptReferralObject.patientAptList = data?.data;
      }
    },
    ['appointment/GetCreateAptStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.createAptStaffList = data?.data;
      }
    },
    ['appointment/PatientInsurancePolicy/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.PatientInsurancePolicyObj = data?.data;
      }
    },
    ['appointment/GetCodeAndComplaints/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.cheifComplaintList = data?.chief_complaint;
        state.icdCodeList = data?.diagnos;
      }
    },
    ['appointment/GetPaidByCreditCompany/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.paidByCreditCompanyList = data?.data;
      }
    },
    ['appointment/GetAptInvoices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aptInvoicesList = data;
      }
    },
    ['appointment/GetAptBills/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.aptBillsList = data;
      }
    },
    ['appointment/WaseelInsurance/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.insuranceForCashPatientList = data?.data;
      }
    },
    ['appointment/DepartmentList/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.departmentList = data?.data;
      }
    },
    ['appointment/CheckEligibility/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.eligibilityData = data?.data;
      }
    },
    ['appointment/SearchAppointment/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchAppointmentList = data?.data;
      }
    },
    ['appointment/loadingAppts/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.searchAppointmentList = [...state.searchAppointmentList, ...data?.data];
      }
    },
    ['appointment/AptDoctors/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.aptDoctorsList = data?.data;
      }
    },
    ['appointment/AptPatients/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.aptPatientsList = data?.data;
      }
    },
    ['appointment/AptconsentForms/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.aptconsentsList = data?.data;
        state.isConsentApiCall = true;
      }
    },
    ['appointment/SendConsentMailSms/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['appointment/GetBulkAptsServices/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        // data?.data?.filter(i=>{

        // })
        state.bulkAptsServicesList = data?.data;
      }
    },
    ['appointment/ApptStaffPrice/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.selectedStaffPrice = data?.data;
      }
    },
    ['appointment/PatientApptCheck/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.patientApptAvailableObj = data?.data;
      }
    },
    ['appointment/SearchPatientServiceOrder/fulfilled']: (state, { payload: { status, data } }) => {
      state.patientServiceOrder = data?.data;
    },

    ['appointment/GetBillingAppt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        var newArr = [];
        var lsArr = [];
        var usArr = [];
        data?.data?.lock_services?.map((i) => {
          if (i?.type === 'Service') {
            var remQty = Number(i?.consume_quantity) - Number(i?.credit_note_qty);
            if (Number(i?.quantity) - remQty > 0) {
              lsArr.push({
                ...i,
                quantity: Number(i?.quantity) - remQty,
              });
            }
            if (remQty > 0) {
              usArr.push({
                ...i,
                quantity: remQty,
              });
            }
          } else {
            var arr1 = [];
            var arr2 = [];
            i?.services?.map((j) => {
              var remQty = Number(j?.consume_quantity) - Number(j?.credit_note_qty);
              if (Number(j?.quantity) - remQty > 0) {
                arr1.push({
                  ...i,
                  quantity: Number(j?.quantity) - remQty,
                });
              }
              if (remQty > 0) {
                arr2.push({
                  ...i,
                  quantity: remQty,
                });
              }
            });
            lsArr.push({
              ...i,
              services: arr1,
            });
            if (arr2.length > 0) {
              usArr.push({
                ...i,
                services: arr2,
              });
            }
          }
        });
        state.singlebillApptLockList = lsArr;
        state.singlebillApptUsedList = state.singlebillApptUsedList.concat(usArr);
        if (data?.data?.draft_services?.length > 0) {
          data?.data?.draft_services?.map((item) => {
            newArr.push({
              ...item,
              dummyDisc: item?.discount,
              dummyDiscAmt: item?.discount_amount,
            });
          });
          state.singlebillAppointmentList = newArr;
        } else {
          state.singlebillAppointmentList = data?.data;
        }
      }
    },
    ['appointment/FutureClassAppointment/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.futureClassAppt = data?.data;
      }
    },
    ['appointment/AssignPatientClassRecurring/fulfilled']: (_, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  handleLockServices,
  handleAppointmentReferralFilters,
  handlePatientApptAvailability,
  handleSearchApptFilters,
  handleApptList,
  handleCalendarView,
  handleAptLoading,
  handleStaffDurationList,
  handleAptFilters,
  handleVitals,
  openCreateAppointment,
  handleBillPackageService,
  handleCheifComplaint,
  handleIcdCode,
  handleAppointmentData,
  handleAptUniqueId,
  handleConsentApiCall,
  handleAptData,
  handleAptList,
  handleAptTimeList,
  handleSubSpecList,
  handleReferralsLogs,
  handleApptBulkServices,
  handleReferralServicesAndPackagesApt,
  removeReferralServicesAndPackagesApt,
} = AppointmentSlice.actions;

export default AppointmentSlice.reducer;
