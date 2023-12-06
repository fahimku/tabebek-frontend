import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment/moment';
import { toast } from 'react-toastify';
import {
  getDateFormate,
  getToday,
  getDiscountAmount,
  getDiscountPercent,
  toHoursAndMinutes,
  toSeconds,
} from '../../../../../constants/helper';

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
    staffdurationList: [10, 20, 30, 40, 50, 60, 70],
    staffdurCopy: [10, 20, 30, 40, 50, 60, 70],
    singleAppointment: {},
    appointmentStatusList: [],
    searchPatientList: [],
    billServicePackagesList: [],
    singlePackageServicesList: [],
    invoicePackageServicesList: [],
    servicesFromPackagesList: [],
    cheifComplaintList: [],
    icdList: [],
    icdCodeList: [],
    aptDeleteReasonList: [],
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
    patientUsedServicesList: [],
    slotObj: {},
    aptList: [],
    dataSet: [],
    insuranceForCashPatientList: [],
    departmentList: [],
    eligibilityData: {},
    searchAppointmentList: [],
    aptDoctorsList: [],
    aptPatientsList: [],
    aptconsentsList: [],
    aptUniqueId: null,
  },
  reducers: {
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
        var t1 = toSeconds(state.slotObj?.start_time);
        var t2 = toSeconds(state.slotObj?.end_time);
        var minsPerRows = Number(5) * 60;
        for (t1; t1 < t2; t1 = t1 + minsPerRows) {
          newArr.push(toHoursAndMinutes(t1));
        }
        state.dataSet = newArr;
      }
    },
    handleAptLoading: (state, { payload }) => {
      state.aptLoading = payload;
    },
    handleAptBillingList: (state, { payload }) => {
      state.singlePackageServicesList = payload;
      state.invoicePackageServicesList = payload;
    },
    handleStaffDurationList: (state, { payload }) => {
      var durList = [...state.staffdurCopy];
      var timeList = [...state.staffTimeSlotList];
      var selectedTime = toSeconds(payload.newValue?.start_time);
      var newduration = 0;
      var check = 0;
      var arr = [];
      timeList?.map((item) => {
        var itemTime = toSeconds(item?.start_time);
        if (selectedTime <= itemTime) {
          if (!item?.status) check = 1;
          else {
            if (check === 0) {
              newduration += Number(5);
            }
          }
        }
      });
      durList?.map((item) => {
        if (item <= newduration) {
          arr.push(item);
        }
      });
      state.staffdurationList = arr;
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
    handleDoctorCount: (state, { payload }) => {
      const arr = [...state.practitionerList];
      // var countIndex = arr?.findIndex((i) => i?.id === payload?.id);
      // arr[countIndex].appointment_count += 1;
      // for (var i = 0; i <= arr.length; i++) {
      //   if (arr[i]?.id === payload?.id) {
      //     arr[countIndex].appointment_count += 1;
      //   }
      // }
      // arr?.forEach((item, index) => {
      //   if (item?.id === payload?.id) {
      //     arr[index].appointment_count += 1;
      //   }
      // });
      // state.practitionerList = arr;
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
        var d1 = Number(payload?.value) * 60;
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
      } else if (payload?.check === 'comment') {
        state.appointmentData.comment = payload?.value;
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
        };
        state.singleAppointment = [];
        state.cheifComplaintList = [];
        state.icdCodeList = [];
        state.searchPatientList = [];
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
      var arr = [...state.singlePackageServicesList];
      if (payload?.check === 'default') {
        arr.push(payload?.item);
        state.singlePackageServicesList = arr;
        state.invoicePackageServicesList = arr;
      } else if (payload?.check === 'add') {
        // const index = arr.findIndex((item) => item?.id === payload?.item?.id);
        const index = arr.findIndex(
          (item) =>
            item?.service_code === payload?.item?.service_code &&
            item?.service_type_information?.title === payload?.item?.service_type_information?.title
        );
        if (index === -1) {
          if (payload?.listType === 'Package') {
            state?.servicesFromPackagesList?.map((packageItem) => {
              // const index1 = arr.findIndex((item) => item?.id === packageItem?.id);
              const index1 = arr.findIndex(
                (item) =>
                  item?.service_code === packageItem?.service_code &&
                  item?.type === packageItem?.type &&
                  item?.package_id === packageItem?.package_id
              );
              if (index1 === -1) {
                arr.push({
                  ...packageItem,
                  dummyDisc: packageItem?.discount,
                  dummyDiscAmt: packageItem?.discount_amount,
                  service_id: packageItem?.id,
                  package_id: packageItem?.package_id,
                  checkbox_status: true,
                  service_type: 'Package',
                });
              } else {
                arr[index1].quantity = arr[index1].quantity + Number(packageItem?.quantity);
                const newDiscountAmt = getDiscountAmount(
                  arr[index1].discount || 0,
                  arr[index1].quantity,
                  arr[index1].price || 0
                );

                arr[index1].discount_amount = newDiscountAmt;
              }
            });
          } else {
            arr.push({
              ...payload?.item,
              dummyDisc: payload?.item?.discount,
              dummyDiscAmt: payload?.item?.discount_amount,
              service_id: payload?.item?.id,
              package_id: payload?.item?.package_id,
              checkbox_status: true,
              service_type: 'Service',
              classification: payload?.item?.classification_information?.name,
            });
          }
        } else {
          arr[index].quantity++;
          const newDiscountAmt = getDiscountAmount(arr[index].discount, arr[index].quantity, arr[index].price);

          arr[index].discount_amount = newDiscountAmt;
        }

        state.singlePackageServicesList = arr;
        state.invoicePackageServicesList = arr;
      } else if (payload?.check === 'remove') {
        if (payload?.item?.service_type === 'Consultation') {
          state.appointmentData.charge_consultation = false;
        }
        var newArr = arr?.filter((item) => item?.id !== payload?.item?.id);

        state.singlePackageServicesList = newArr;
        state.invoicePackageServicesList = newArr;
      } else if (payload?.check === 'removeConst') {
        var newArr = arr?.filter((item) => item?.type !== 'consultation');

        state.singlePackageServicesList = newArr;
        state.invoicePackageServicesList = newArr;
      } else if (payload?.check === 'empty') {
        state.singlePackageServicesList = [];
        state.invoicePackageServicesList = [];
      } else if (payload?.check === 'qty') {
        if (payload?.value > 0) {
          const newDiscountAmt = getDiscountAmount(payload?.item?.discount, payload?.value, payload?.item.price);

          const newDiscount = getDiscountPercent(newDiscountAmt, payload?.value, payload.item.price);

          arr[payload?.index].discount_amount = newDiscountAmt;
          arr[payload?.index].discount = newDiscount;
          arr[payload?.index].quantity = payload?.value;
        } else {
          const newDiscountAmt = getDiscountAmount(payload?.item?.discount, 1, payload?.item.price);

          const newDiscount = getDiscountPercent(newDiscountAmt, 1, payload.item.price);

          arr[payload?.index].discount_amount = newDiscountAmt;
          arr[payload?.index].discount = newDiscount;
          arr[payload?.index].quantity = 1;
        }

        state.singlePackageServicesList = arr;
        state.invoicePackageServicesList = arr;
      }
    },
    handleAptList: (state, { payload }) => {
      const prevArr = [...state.aptList];
      if (payload.type === 'addUpdate') {
        const { newList } = payload;
        const indexCheck = prevArr.findIndex((item) => item?.id === newList?.id);
        if (indexCheck > -1) {
          prevArr[indexCheck] = newList;
        } else {
          var date1 = new Date(newList?.appointment_date).toLocaleDateString('en-CA');
          var date2 = new Date(state.aptFilters?.date).toLocaleDateString('en-CA');
          if (date1 === date2) {
            prevArr.push(newList);
          }
        }
        const res = prevArr?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        state.aptList = res;
      }
      // else if (payload.type === 'aptAccToDoc') {
      // }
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
          status: true,
        };
        payload?.doctor?.break_time?.map((breakTime) => {
          if (
            t1 >= toSeconds(breakTime?.start_time) &&
            t1 < toSeconds(breakTime?.end_time) &&
            payload?.doctor?.roster?.available_status
          ) {
            newObj.status = false;
          }
        });
        newArr.push(newObj);
      }
      state.staffTimeSlotList = newArr;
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
  },
  extraReducers: {
    ['appointment/AptInfo/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const res = data?.data?.slice(0).sort((a, b) => a.start_time.localeCompare(b.start_time));
        state.aptList = res;
        // const arr = [...state.practitionerList];
        // for (var i = 0; i <= arr.length; i++) {
        //   for (var j = 0; j <= data?.data.length; j++) {
        //     if (arr[j]?.staff_information?.id === arr[i]?.id) {
        //       arr[i].appointment_count += 1;
        //     }
        //   }
        // }
        // arr?.forEach((staffItem, index) => {
        //   data?.data?.forEach((item) => {
        //     if (item?.staff_information?.id === staffItem?.id) {
        //       arr[index].appointment_count += 1;
        //     }
        //   });
        // });
        // state.practitionerList = arr;
      }
    },
    ['appointment/GetPractitioner/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.subspecialitiesList = data?.data;
        var arr = [];
        // if (data !== undefined) {
        //   data[0]?.doctorInfo?.map((subItem) => {
        //     arr.push(subItem);
        //   });
        //   state.practitionerList = arr;
        //   if (!state?.singleAppointment?.id) {
        //     state.appointmentData.sub_specialty_id = data[0]?.id;

        //     state.appointmentData.staff_id = arr[0];
        //   }
        // }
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
    ['appointment/AppointmentConsCharges/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data?.message);
      }
    },
    ['appointment/BillServicePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billServicePackagesList = data;
      }
    },
    ['appointment/BillAssignedServicePackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billServicePackagesList = data;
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
    ['appointment/AptSpecialities/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var arrList = data?.data;
        state.slotObj = data?.slot_info;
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
    ['appointment/GetAptPractitioners/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.practitionerList = data?.data;
        state.businessUnitStaffList = data?.data;
        state.createAptStaffList = data?.data;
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
    ['appointment/GetPatientUsedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.patientUsedServicesList = data?.data;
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
        state.searchAppointmentList = data;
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
      }
    },
    ['appointment/SaveSignatureConsent/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
  },
});

export const {
  handleAptLoading,
  handleStaffDurationList,
  handleAptFilters,
  handleVitals,
  openCreateAppointment,
  handleBillPackageService,
  handleCheifComplaint,
  handleIcdCode,
  handleAppointmentData,
  handleAptBillingList,
  handleAptUniqueId,
  handleAptData,
  handleAptList,
  handleAptTimeList,
  handleDoctorCount,
  handleSubSpecList,
} = AppointmentSlice.actions;

export default AppointmentSlice.reducer;

// const currentDayInMilli = new Date(state.aptFilters?.date).getTime();
// const oneDay = 1000 * 60 * 60 * 24;
// const dayInMilli =
//   payload?.type === "next"
//     ? parseInt(currentDayInMilli) + oneDay
//     : parseInt(currentDayInMilli) - oneDay;
// const newDate = new Date(dayInMilli);

// console.log(state.aptFilters?.date, currentDayInMilli, oneDay, dayInMilli, getDateFormate(newDate), newDate)
