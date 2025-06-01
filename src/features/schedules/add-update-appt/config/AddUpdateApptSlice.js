import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';
import { serviceOrderCreditCalc } from 'src/features/billing-new/service-orders/credit-service-order/credit-service-order-detail/utils';
import { serviceOrderInsCalc } from 'src/features/billing-new/service-orders/insurance-service-order/utils';
import { fTimeString } from 'src/utils/formatTime';
import { computeBlockedSlots, dateFormate } from '../../appt-calendar/config/ApptCalendarSlice';

const recurWeek = [
  {
    id: 1,
    status: false,
    day: 'Sunday',
  },
  {
    id: 2,
    status: false,
    day: 'Monday',
  },
  {
    id: 3,
    status: false,
    day: 'Tuesday',
  },
  {
    id: 4,
    status: false,
    day: 'Wednesday',
  },
  {
    id: 5,
    status: false,
    day: 'Thursday',
  },
  {
    id: 6,
    status: false,
    day: 'Friday',
  },
  {
    id: 7,
    status: false,
    day: 'Saturday',
  },
];

const apptInitialObj = {
  appt_id: '',
  date: moment(new Date()),
  speciality_id: '',
  sub_speciality_id: '',
  patient_id: '',
  patient_name: '',
  patient_mrn: '',
  patient_type: 'Cash',
  visit_type: 'Standard',
  appointment_type: '',
  appointment_status: '',
  staff_id: '',
  start_time: '00:00 AM',
  duration: '15',
  end_time: '00:15 AM',
  resource: '',
  service_type: '',
  consent_form: '',
  reminder_profile: '',
  comment: '',
  allow_sms: false,
  send_email: false,
};

const AddUpdateApptSlice = createSlice({
  name: 'apptAddUpdate',
  initialState: {
    apptModal: false,
    apptModalDetails: apptInitialObj,
    singleApptData: null,
    apptPatientSearchList: [],
    apptStaffList: [],
    apptSpList: [],
    notes: [],
    // billing state:
    billAssignServicesList: [],
    billAssignPackagesList: [],
    billAllServicesList: [],
    billAllPackagesList: [],
    singlePackageServicesList: [],
    apptCalcFooter: null,
    cheifComplaintList: [],
    icdCodeList: [],
    selectedBulkServices: [],
    singlebillApptLockList: [],
    singlebillApptUsedList: [],
    deletedBulkItems: [],
    servicesFromPackagesList: [],
    classificationList: [],
    bulkAptsServicesList: [],
    selectedStaffPrice: 0,
    consulServiceObj: null,
    isPatientApptAvailable: false,
    patientApptAvailableObj: null,
    aptUniqueId: null,
    calSlotObj: null,
    aptViewFrom: '',
    appointmentAvaliablity: [],
    aptRecurringweek: recurWeek,
    recurringList: [],
    isRepeatAppt: false,
    minTillDate: null,
    singleApptLogs: [],
    recentStaffBreak: [],
    apptStaffRoster: null,
    icdList: [],
    apptInsServicesList: [],
    apptCreditServicesList: [],
    apptStatusList: [],
    apptTypeList: [],
    apptServiceTypeList: [],
    apptSubServiceTypeList: [],
    apptSoList: [],
    waitingReqData: null,
    singleBlockSlots: null,
    isApptHover: false,
    hoveredEvent: null,
  },
  reducers: {
    handleDeleteUsedServiceInAppt: (state, { payload }) => {
      state.singlebillApptUsedList = state.singlebillApptUsedList?.filter((_, index) => index !== payload);
    },
    resetAptRecurringWeek: (state, payload) => {
      state.aptRecurringweek = recurWeek;
    },
    handleApptServiceType: (state, { payload }) => {
      if (payload?.check === 'list') {
        state.apptServiceTypeList = payload.newList;
      }
    },
    handleNote: (state, { payload }) => {
      var arr = [...state.notes];
      if (payload?.check === 'EDIT_NOTE') {
        arr[payload?.index].note = payload?.newValue;
      } else if (payload?.check === 'ADD_NOTE') {
        arr.push({ id: null, note: '' });
      }
      state.notes = arr;
    },
    handleApptType: (state, { payload }) => {
      state.singlebillApptLockList = [];
      state.singlebillApptUsedList = [];
      state.deletedBulkItems = [];
    },
    setApptModal: (state, { payload }) => {
      state.apptModal = payload;
    },
    handleApptStaff: (state, { payload }) => {
      if (payload?.check === 'list') {
        state.apptStaffList = payload?.dList;
        state.apptSpList = payload?.sList;
      }
    },
    handleCalSlot: (state, { payload }) => {
      if (payload?.check === 'time') {
        const slotArr = payload?.sObj?.slots;
        const t1 = slotArr[0];
        const t2 = slotArr[slotArr?.length - 1];

        const sTime = moment(t1).format('LT');
        const eTime = moment(t2).format('LT');
        const diff = moment(t2).diff(moment(t1), 'minute');

        state.apptModalDetails.staff_id = payload?.sObj?.selectedDocObj;
        state.apptModalDetails.start_time = sTime;
        state.apptModalDetails.duration = diff;
        state.apptModalDetails.end_time = eTime;
        state.apptModalDetails.date = payload?.sObj?.start;
      } else if (payload?.check === 'event') {
        state.calSlotObj = payload?.sObj;
      }
    },
    handleApptData: (state, { payload }) => {
      if (payload?.check === 'fillData') {
        state.apptModalDetails = payload?.newData;
      } else if (payload?.check === 'reset') {
        state.apptModalDetails = apptInitialObj;
        state.singleApptData = null;
        state.cheifComplaintList = [];
        state.icdCodeList = [];
        state.apptPatientSearchList = [];
        // state.aptconsentsList = [];
        // state.isConsentApiCall = false;
        state.selectedBulkServices = [];
        state.selectedStaffPrice = 0;
        state.deletedBulkItems = [];
        state.singlebillApptLockList = [];
        state.singlebillApptUsedList = [];
        state.isPatientApptAvailable = false;
        state.patientApptAvailableObj = null;
        state.singlePackageServicesList = [];
        state.calSlotObj = null;
        state.recentStaffBreak = [];
        state.apptStaffRoster = null;
        state.recurringList = [];
        state.aptRecurringweek = recurWeek;
        state.recurringList = [];
        state.minTillDate = null;
        state.isRepeatAppt = false;
        state.singleApptLogs = [];
        state.apptSoList = [];
        state.waitingReqData = null;
        state.bulkAptsServicesList = [];
      }
    },
    handleChangeAppointmentStatus: (state, { payload }) => {
      const { index, newValue, check } = payload;
      var arr = [...state.recurringList];
      if (check === 'CHANGE_APPT_STATUS') {
        arr[index].appointment_status = newValue?.id;
        arr[index].appt_status_information = newValue;
      }
      state.recurringList = arr;
    },
    handleBillPackageService: (state, { payload }) => {
      if (payload?.check === 'addService') {
        var arr = [...state?.singlePackageServicesList];
        const sIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.item?.code && item?.bill_type === payload?.bill_type && item?.type === 'Service'
        );

        if (sIndex > -1) arr[sIndex].quantity++;
        else {
          arr.push({
            ...payload?.item,
            quantity: 1,
            actual_quantity: 1,
            discount_type: '%',
            appt_qty: 0,
            type: 'Service',
            diagnosis: [],
            vat_exemption: 0,
            before_vat: 0,
            bill_type: payload?.bill_type,
            approval: payload?.item?.approval_status,
            approval_status: payload?.item?.approval_status === 'Yes' ? 'Pending' : 'Not Required',
          });
        }
        state.singlePackageServicesList = arr;
      } else if (payload?.check === 'addPackage') {
        var arr = [...state?.singlePackageServicesList];
        const pIndex = arr.findIndex(
          (item) =>
            item?.code === payload?.item?.code && item?.bill_type === payload?.bill_type && item?.type === 'Package'
        );
        if (pIndex > -1) {
          arr[pIndex].quantity++;
        } else {
          var serviceArr = [];
          payload?.packageServices?.map((si) => {
            serviceArr.push({
              ...si,
              actual_quantity: si?.quantity,
              appt_qty: 0,
              type: 'Service',
              bill_type: payload?.bill_type,
              discount_type: '%',
              max_discount: si?.discount,
              max_discount_amount: si?.discount_amount,
            });
          });
          arr.push({
            ...payload?.item,
            quantity: 1,
            type: 'Package',
            services: serviceArr,
            bill_type: payload?.bill_type,
            diagnosis: [],
            approval: payload?.item?.approval_status,
            approval_status: payload?.item?.approval_status === 'Yes' ? 'Pending' : 'Not Required',
          });
        }
        state.singlePackageServicesList = arr;
      } else if (payload?.check === 'qty') {
        var arr = [...state?.singlePackageServicesList];
        arr[payload?.index].quantity = payload?.value;
        state.singlePackageServicesList = arr;
      } else if (payload?.check === 'remove') {
        var arr = [...state?.singlePackageServicesList];
        var newArr = arr?.filter((_, index) => index !== payload?.index);
        state.singlePackageServicesList = newArr;
      } else if (payload?.check === 'removeConst') {
        var arr = [...state?.singlePackageServicesList];
        var newArr = arr?.filter((item) => item?.id !== state.consulServiceObj?.id);
        state.singlePackageServicesList = newArr;
        state.consulServiceObj = null;
      } else if (payload?.check === 'calc') {
        const arr = [...state.singlePackageServicesList];
        var coInsMax = parseFloat(payload?.coInsMax) || 0;
        var coInsPatientShare = payload?.coInsPatientShare || 0;

        if (payload?.pType === 'Insurance') {
          const {
            newArr,
            totalGrossAmount,
            totalDiscountAmount,
            totalBeforeVat,
            totalVatAmount,
            totalVatExmpt,
            totalQty,

            totalPatientShare,
            totalPatientVat,
            totalInsuranceReceivable,
            totalInsuranceVatExmpt,
            totalInsuranceReceivableVat,
          } = serviceOrderInsCalc(arr, coInsPatientShare, coInsMax, payload?.pIDType);
          // console.log({
          //   newArr,
          //   totalGrossAmount,
          //   totalDiscountAmount,
          //   totalBeforeVat,
          //   totalVatAmount,
          //   totalVatExmpt,
          //   totalQty,

          //   totalPatientShare,
          //   totalPatientVat,
          //   totalInsuranceReceivable,
          //   totalInsuranceReceivableVat,
          // });

          var coInsWithVat = totalPatientShare + totalPatientVat;
          var netAmt = coInsWithVat - totalVatExmpt;
          var netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;

          state.apptCalcFooter = {
            ...state.apptCalcFooter,
            gross_amount: parseFloat(totalGrossAmount),
            discount_amount: parseFloat(totalDiscountAmount),
            net_before_vat: parseFloat(totalBeforeVat),
            tax: parseFloat(totalVatAmount),
            // ..................
            citizen_vat_exemption: parseFloat(totalVatExmpt),
            net_amount: parseFloat(netAmt),
            quantity: totalQty,
            receipt_amount: parseFloat(netAmt),
            co_insurance_with_vat: parseFloat(coInsWithVat),
            co_insurance: parseFloat(totalPatientShare),
            vat_on_co_insurance: parseFloat(totalPatientVat),
            //...................
            care_points: 0,
            availabe_credit: 0,
            use_credit: 0,
            insurance_credit_receivable: parseFloat(totalInsuranceReceivable),
            vat_on_insurance_credit_receivable: parseFloat(totalInsuranceReceivableVat),
            vat_exmpt_ins_credit_receivable: totalInsuranceVatExmpt,
            net_insurance_credit_receivable: parseFloat(netInsReceivable),
          };
          state.singlePackageServicesList = newArr;
        } else {
          var coInsWithVat = 0;
          var netAmount = 0;
          var net_credit_receivable = 0;

          const {
            newArr,
            totalGrossAmount,
            totalDiscountAmount,
            totalBeforeVat,
            totalVatAmount,
            totalPatientShare,
            totalVatExmpt,
            totalQty,

            totalCreditReceivable,
            totalCreditVatExmpt,
            totalCreditReceivableVat,
            totalPatientVat,
          } = serviceOrderCreditCalc(arr, coInsPatientShare, coInsMax, payload?.pIDType);
          // console.log({
          //   newArr,
          //   totalGrossAmount,
          //   totalDiscountAmount,
          //   totalBeforeVat,
          //   totalVatAmount,
          //   totalPatientShare,
          //   totalVatExmpt,
          //   totalQty,

          //   totalCreditReceivable,
          //   totalCreditVatExmpt,
          //   totalCreditReceivableVat,
          //   totalPatientVat,
          // });

          coInsWithVat = totalPatientShare + totalPatientVat;
          netAmount = Number(coInsWithVat) - Number(totalVatExmpt);
          net_credit_receivable = totalCreditReceivable + (totalCreditReceivableVat - totalCreditVatExmpt);
          state.apptCalcFooter = {
            ...state.apptCalcFooter,
            gross_amount: totalGrossAmount,
            discount_amount: totalDiscountAmount,
            net_before_vat: totalBeforeVat,
            tax: totalVatAmount,
            // cash_invoice_information
            citizen_vat_exemption: totalVatExmpt,
            net_amount: netAmount,
            quantity: totalQty,
            co_insurance_with_vat: coInsWithVat,
            co_insurance: totalPatientShare,
            vat_on_co_insurance: totalPatientVat,
            // credit invoice info
            insurance_credit_receivable: totalCreditReceivable,
            vat_on_insurance_credit_receivable: totalCreditReceivableVat,
            vat_exmpt_ins_credit_receivable: totalCreditVatExmpt,
            net_insurance_credit_receivable: net_credit_receivable,
          };
          state.singlePackageServicesList = newArr;
        }
      } else if (payload?.check === 'empty') {
        state.singlePackageServicesList = [];
        state.apptCalcFooter = [];
      } else if (payload?.check === 'list') {
        state.singlePackageServicesList = payload?.newList;
      }
    },
    handleApptBulkServices: (state, { payload }) => {
      const bulkArr = [...state.selectedBulkServices];
      if (payload?.check === 'addBulkService') {
        const findOne = bulkArr?.find((i) => i?.id === payload?.item?.id || i?.id === payload?.item?.id);
        if (findOne?.id) {
          if (findOne.quantity < findOne.unallocate_qty) {
            const index = bulkArr?.findIndex((i) => i?.id === payload?.item?.id);
            findOne.quantity = findOne?.quantity + 1;
            bulkArr[index] = findOne;
          } else {
            toast.warn('Reached to max. qty limit.');
          }
        } else {
          bulkArr.push({
            ...payload?.item,
            // code: payload?.item?.service_information?.code,
            // english_description: payload?.item?.service_information?.english_description,
            code: payload?.item?.code,
            english_description: payload?.item?.english_description,
            quantity: 1,
            unallocate_qty: payload?.item?.unallocate_qty,
          });
        }
        state.selectedBulkServices = bulkArr;
      } else if (payload?.check === 'bulkRemove') {
        var newArr = bulkArr?.filter((_, index) => index !== payload?.index);
        var obj1 = bulkArr?.find((_, index) => index === payload?.index);
        if (obj1?.inv_qty > 0) {
          const newObj = { ...obj1, quantity: obj1?.inv_qty };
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
            // var remQty = Number(i?.consume_quantity) - Number(i?.credit_note_qty);
            // consume_quantity ab inv_qty h replace krna h inshAllah
            var remQty = Number(i?.inv_qty);
            if (Number(i?.quantity) - remQty > 0) {
              lsArr.push({
                ...i,
                quantity: Number(i?.quantity) - remQty,
                enteredQty: Number(i?.quantity) - remQty,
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
              // var remQty = Number(j?.consume_quantity) - Number(j?.credit_note_qty);
              var remQty = Number(j?.inv_qty);
              if (Number(j?.quantity) - remQty > 0) {
                arr1.push({
                  ...i,
                  quantity: Number(j?.quantity) - remQty,
                  enteredQty: Number(j?.quantity) - remQty,
                });
              } else if (remQty > 0) {
                arr3.push({
                  ...i,
                  quantity: remQty,
                });
              }
              // if (remQty > 0) {
              if (Number(j?.quantity) - remQty === 0) {
                // when user consume all qty's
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
        state.singlebillApptUsedList = usArr;
        // state.singlebillApptUsedList = state.singlebillApptUsedList.concat(usArr);
        state.deletedBulkItems = deleteArr;
      } else if (payload?.check === 'empty') {
        state.selectedBulkServices = [];
      }
    },
    handleAppointmentRepeatSaving: (state, { payload }) => {
      state.recurringList = payload?.data;
    },
    handlePatientApptAvailability: (state, { payload }) => {
      if (payload?.check === 'okay') {
        state.isPatientApptAvailable = payload.newValue;
      } else {
        state.isPatientApptAvailable = false;
        state.patientApptAvailableObj = null;
      }
    },
    handleAptUniqueId: (state, { payload }) => {
      state.aptUniqueId = payload;
    },
    handleStaffRosterBreak: (state, { payload }) => {
      if (payload.type === 'add') {
        // Ensure recentStaffBreak exists and is an array
        state.recentStaffBreak = [
          ...(state.recentStaffBreak || []), // Fallback to empty array if undefined
          {
            id: payload?.newAptObj?.id,
            start_time: payload?.newAptObj?.start_time,
            end_time: payload?.newAptObj?.end_time,
            reason: 'There is already an appointment here.',
          },
        ];
      } else if (payload.type === 'delete') {
        var arr = state.recentStaffBreak?.filter((i) => i?.id !== payload.event?.id);
        state.recentStaffBreak = arr;
      } else if (payload.type === 'update') {
        const apptBreakArr = [...state.recentStaffBreak];
        const fIndex = apptBreakArr?.findIndex((i) => i?.id === payload?.eventId);
        if (fIndex > -1) {
          const newBreakObj = {
            ...apptBreakArr[fIndex],
            start_time: payload?.newObj?.start_time,
            end_time: payload?.newObj?.end_time,
          };
          apptBreakArr[fIndex] = newBreakObj;
          state.recentStaffBreak = apptBreakArr;
        }
      } else if (payload.type === 'breakArr') {
        var arr = [];
        payload?.obj?.temp_break?.map((i) => {
          arr.push({
            ...i,
            reason: i?.reason,
          });
        });
        payload?.obj?.book_time?.map((i) => {
          arr.push({
            ...i,
            reason: 'There is already an appointment here.',
          });
        });
        payload?.obj?.class_time?.map((i) => {
          arr.push({
            ...i,
            reason: 'There is already a class here.',
          });
        });
        payload?.obj?.custom_break?.map((i) => {
          arr.push({
            ...i,
            reason: 'The Practitioner is on break.',
          });
        });
        state.recentStaffBreak = arr;
        state.apptStaffRoster = payload?.obj;
      } else if (payload.type === 'list') {
        state.recentStaffBreak = payload.breakList;
        state.apptStaffRoster = payload?.obj;
        state.singleBlockSlots = payload?.blockSlots;
      }
    },
    handleAptFrom: (state, { payload }) => {
      state.aptViewFrom = payload;
    },
    handleAptRecurring: (state, { payload }) => {
      if (payload.check === 'WEEKDAYS') {
        state.aptRecurringweek = payload?.list;
      } else if (payload.check === 'CHECKEDLIST') {
        state.recurringList = payload?.list;
      } else if (payload.check === 'DELETE') {
        var arr = state.recurringList?.filter((_, index) => index !== payload.dIndex);
        state.recurringList = arr;
      }
    },
    handleApptCheifComplaint: (state, { payload }) => {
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
    handleApptIcdCode: (state, { payload }) => {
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
    handleApptBulk: (state, { payload }) => {
      state.apptSoList = state.apptSoList?.filter((i) => i?.id !== payload);
    },
  },
  extraReducers: {
    ['apptAddUpdate/SearchApptPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptPatientSearchList = data?.data;
      }
    },
    ['apptAddUpdate/CreateAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleApptData = data?.data;
        // toast.success(data?.message);
      }
    },
    ['apptAddUpdate/UpdateAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        // toast.success(data.message);
      }
    },
    ['apptAddUpdate/ViewSingleAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleApptData = data?.data;
        state.notes = data?.data?.notes;

        var recurappts = data?.data?.recuring_appointment?.appointments;
        state.appointmentAvaliablity = data?.data?.recuring_appointment?.appointments;

        if (recurappts?.length > 0) {
          var arr1 = [];
          var arr2 = [];
          var selectedDays = data?.data?.recuring_appointment?.days;
          state.aptRecurringweek?.map((i) => {
            var findDay = selectedDays?.find((j) => j === i?.day);
            if (i?.day === findDay) {
              i.status = true;
              arr1.push(i);
            } else {
              i.status = false;
              arr1.push(i);
            }
          });
          recurappts?.map((i, index) => {
            arr2.push({
              ...i,
              start_time: fTimeString(i?.start_time),
              end_time: fTimeString(i?.end_time),
              practitioner_name: i?.staff_information?.name,
              isAvailable: true,
            });
          });
          var maxDate = null;
          var dateArr = [];
          recurappts.map((d) => {
            if (d?.so_transaction || d?.package_transaction) {
              dateArr.push(moment(d?.date));
            }
          });
          if (dateArr?.length > 0) {
            maxDate = moment.max(dateArr);
          }
          const findOne = recurappts?.find((i) => i?.so_transaction || i?.package_transaction);
          state.minTillDate = maxDate;
          state.isRepeatAppt = findOne;
          state.aptRecurringweek = arr1;
          state.recurringList = arr2;
        }
      }
    },
    ['apptAddUpdate/GetApptStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptStaffList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptStaffSp/fulfilled']: (state, { payload }) => {
      const { result, body } = payload;
      // console.log({ body });
      if (result?.status === 200) {
        state.apptSpList = result?.data?.data;
        var newDocArr = [
          {
            id: body?.practitioner_id,
            name: body?.doc_name,
            resourceId: body?.practitioner_id,
            roster_info: result?.data?.roster_info,
          },
        ];
        state.apptStaffRoster = result?.data?.roster_info;
        const newBlockObj = computeBlockedSlots(
          {
            practitioner: newDocArr,
          },
          dateFormate(body?.date)
        );
        console.log({ newBlockObj, newDocArr, date: body?.date });
        state.singleBlockSlots = newBlockObj;
      }
    },
    // billing apis
    ['apptAddUpdate/ApptServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAllServicesList = data;
      }
    },
    ['apptAddUpdate/ApptPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAllPackagesList = data;
      }
    },
    ['apptAddUpdate/ApptAssignedServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAssignServicesList = data;
      }
    },
    ['apptAddUpdate/ApptAssignedPackages/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.billAssignPackagesList = data;
      }
    },
    ['apptAddUpdate/SingleServiceFromPackage/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.servicesFromPackagesList = data?.data;
      }
    },
    ['apptAddUpdate/GetClassifications/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.classificationList = data?.data;
      }
    },
    ['apptAddUpdate/GetBulkAptsServices/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.bulkAptsServicesList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptMyServices/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        // state.bulkAptsServicesList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptMyPackages/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        // state.bulkAptsServicesList = data?.data;
      }
    },
    ['apptAddUpdate/ApptStaffPrice/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.selectedStaffPrice = data?.data;
      }
    },
    ['apptAddUpdate/AppointmentConsCharges/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.consulServiceObj = data?.data;
      }
    },
    ['apptAddUpdate/PatientApptCheck/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        state.patientApptAvailableObj = data?.data;
      }
    },
    ['apptAddUpdate/GetApptLogs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleApptLogs = data?.data;
      }
    },
    ['apptAddUpdate/WhatsAppPatientTemplate/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptAddUpdate/GetBillingAppt/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        var newArr = [];
        var lsArr = [];
        var usArr = [];
        data?.data?.assign_services?.map((i) => {
          if (i?.type === 'Service') {
            // var remQty = Number(i?.consume_quantity) - Number(i?.credit_note_qty);
            var remQty = Number(i?.inv_qty);
            if (Number(i?.quantity) - remQty > 0) {
              lsArr.push({
                ...i,
                quantity: Number(i?.quantity) - remQty,
                enteredQty: Number(i?.quantity) - remQty,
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
              // var remQty = Number(j?.consume_quantity) - Number(j?.credit_note_qty);
              var remQty = Number(j?.inv_qty);
              if (Number(j?.quantity) - remQty > 0) {
                arr1.push({
                  ...i,
                  quantity: Number(j?.quantity) - remQty,
                  enteredQty: Number(j?.quantity) - remQty,
                });
              }
              // if (remQty > 0) {
              if (Number(j?.quantity) - remQty === 0) {
                // when user consume all qty's
                arr2.push({
                  ...i,
                  quantity: remQty,
                });
              }
            });
            if (arr1.length > 0) {
              lsArr.push({
                ...i,
                services: arr1,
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
        state.singlebillApptLockList = lsArr;
        state.singlebillApptUsedList = usArr;
        // state.singlebillApptUsedList = state.singlebillApptUsedList.concat(usArr);
        if (data?.data?.draft_services?.length > 0) {
          data?.data?.draft_services?.map((item) => {
            newArr.push({
              ...item,
              dummyDisc: item?.discount,
              dummyDiscAmt: item?.discount_amount,
            });
          });
          // state.singlebillAppointmentList = newArr;
        } else {
          // state.singlebillAppointmentList = data?.data;
        }
      }
    },
    // ['apptAddUpdate/StaffRosterBreaks/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //   }
    // },
    ['apptAddUpdate/RecurringApptApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        const prevData = [...state.recurringList];
        const newData = data?.data;
        var apptData = state.singleApptData?.id ? state.singleApptData : state.apptModalDetails;
        var st = fTimeString(apptData?.start_time);
        var et = fTimeString(apptData?.end_time);

        if (state.singleApptData?.id) {
          const res = [];

          newData.map((i, index) => {
            const prevObj = prevData?.find((a) => moment(a?.date).isSame(i?.date));

            if (prevObj?.id) {
              if (prevObj?.so_transaction || prevObj?.package_transaction) {
                res.push(prevObj);
              } else {
                var availableStatus = i?.roster_info?.book_time?.find(
                  (j) => j?.recurring_appt_id === state.singleApptData?.recuring_appointment?.id
                );
                var newBook = i?.roster_info?.book_time?.filter((j) => j?.id !== prevObj?.id);
                res.push({
                  ...i,
                  id: prevObj?.id,
                  isAvailable: availableStatus?.id ? true : false,
                  roster_info: {
                    ...i?.roster_info,
                    book_time: newBook,
                  },
                });
              }
            } else {
              var newBook = i?.roster_info?.book_time?.filter((j) => j?.id !== prevData[index]?.id);
              res.push({
                ...i,
                id: prevData[index]?.id,
                isAvailable: true,
                roster_info: {
                  ...i?.roster_info,
                  book_time: newBook,
                },
              });
            }
          });

          const newArr = handleRecurringData(res, st, et);
          var maxDate = null;
          var dateArr = [];
          newArr.map((d) => {
            if (d?.so_transaction || d?.package_transaction) {
              dateArr.push(moment(d?.date));
            }
          });
          if (dateArr?.length > 0) {
            maxDate = moment.max(dateArr);
          }
          const findOne = newArr?.find((z) => z?.so_transaction || z?.package_transaction);
          state.minTillDate = maxDate;
          state.isRepeatAppt = findOne;
          if (state?.singleApptData?.recuring_appointment?.appointments?.length > newArr?.length) {
            state.recurringList = (state.appointmentAvaliablity || []).map((item) => ({
              ...item,
              isAvailable: true,
              start_time: fTimeString(item?.start_time),
              end_time: fTimeString(item?.end_time),
              practitioner_name: item?.staff_information?.name || 'Unknown', // Default if name is missing
            }));
          } else if (
            state?.singleApptData?.recuring_appointment?.appointments?.length <= newArr?.length &&
            state?.singleApptData?.recuring_appointment?.appointments?.length > 0
          ) {
            state.recurringList = newArr.map((item, index) => {
              return {
                ...item,
                appointment_status:
                  state.appointmentAvaliablity?.length > 0 && state.appointmentAvaliablity[index]?.appointment_status,
                appt_status_information:
                  state.appointmentAvaliablity?.length > 0 &&
                  state.appointmentAvaliablity?.[index]?.appt_status_information,
              };
            });
          } else {
            state.recurringList = newArr;
          }
        } else {
          const newArr = handleRecurringData(data?.data, st, et);
          state.recurringList = newArr;
        }
      }
    },
    ['apptAddUpdate/GetCodeAndComplaints/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.cheifComplaintList = data?.chief_complaint;
        state.icdCodeList = data?.diagnos;
      }
    },
    ['apptAddUpdate/GetApptICDCode/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.icdList = data?.data;
      }
    },
    ['apptAddUpdate/ApptInsServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptInsServicesList = data?.data;
      }
    },
    ['apptAddUpdate/ApptCreditServices/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptCreditServicesList = data?.data;
      }
    },
    ['apptAddUpdate/DeleteApptAttachedItem/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['apptAddUpdate/GetApptStatus/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptStatusList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptTypeList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptServiceType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptServiceTypeList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptSubServiceType/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptSubServiceTypeList = data?.data;
      }
    },
    ['apptAddUpdate/CancelApptUsedService/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['apptAddUpdate/CreateTempAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['apptAddUpdate/GetapptSos/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptSoList = data?.data;
      }
    },
    ['apptAddUpdate/AssignApptMyPkgs/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['apptAddUpdate/GetAssignedMyPkgs/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        var lsArr = [];
        var usArr = [];
        data?.data?.map((i) => {
          if (i?.type === 'Service') {
            // var remQty = Number(i?.consume_quantity) - Number(i?.credit_note_qty);
            var remQty = Number(i?.inv_qty);
            if (Number(i?.quantity) - remQty > 0) {
              lsArr.push({
                ...i,
                quantity: Number(i?.quantity) - remQty,
                enteredQty: Number(i?.quantity) - remQty,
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
              // var remQty = Number(j?.consume_quantity) - Number(j?.credit_note_qty);
              var remQty = Number(j?.inv_qty);
              if (Number(j?.quantity) - remQty > 0) {
                arr1.push({
                  ...i,
                  quantity: Number(j?.quantity) - remQty,
                  enteredQty: Number(j?.quantity) - remQty,
                });
              }
              // if (remQty > 0) {
              if (Number(j?.quantity) - remQty === 0) {
                // when user consume all qty's
                arr2.push({
                  ...i,
                  quantity: remQty,
                });
              }
            });
            if (arr1.length > 0) {
              lsArr.push({
                ...i,
                services: arr1,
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
        // state.singlebillApptLockList = lsArr;
        state.selectedBulkServices = lsArr;
        state.singlebillApptUsedList = usArr;
        // state.singlebillApptUsedList = state.singlebillApptUsedList.concat(usArr);
      }
    },
    ['apptAddUpdate/CreateApptFromWaiting/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.waitingReqData = data?.data;
      }
    },
    ['apptAddUpdate/SendEmailToPatient/fulfilled']: (state, { payload: { status, data } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
  },
});

export const {
  handleDeleteUsedServiceInAppt,
  handleApptType,
  setApptModal,
  handleApptStaff,
  handleCalSlot,
  handleApptData,
  handleBillPackageService,
  handleApptBulkServices,
  handlePatientApptAvailability,
  handleStaffRosterBreak,
  handleAptFrom,
  handleAptRecurring,
  handleApptCheifComplaint,
  handleApptIcdCode,
  handleApptBulk,
  handleAppointmentRepeatSaving,
  resetAptRecurringWeek,
  handleApptServiceType,
  handleChangeAppointmentStatus,
  handleNote,
} = AddUpdateApptSlice.actions;

export default AddUpdateApptSlice.reducer;

const checkBlockTime = (breakList, sTime, eTime) => {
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

const handleRecurringData = (data, startTime, endTime) => {
  var newRecurrArr = [];
  data?.map((item) => {
    var newList = [];
    if (item?.roster_info) {
      newList = [
        ...item?.roster_info?.temp_break,
        ...item?.roster_info?.book_time,
        ...item?.roster_info?.custom_break,
        ...item?.roster_info?.class_time,
      ];
    }
    if (item?.roster_info?.roster?.available_status) {
      var isTrue = checkBlockTime(newList, startTime, endTime);
      if (isTrue) {
        newRecurrArr.push({
          ...item,
          start_time: startTime,
          end_time: endTime,
          isAvailable: false,
        });
      } else {
        newRecurrArr.push({
          ...item,
          start_time: startTime,
          end_time: endTime,
          isAvailable: true,
        });
      }
    } else {
      newRecurrArr.push({
        ...item,
        start_time: startTime,
        end_time: endTime,
        isAvailable: item?.so_transaction || item?.package_transaction ? true : false,
      });
    }
  });
  return newRecurrArr;
};
