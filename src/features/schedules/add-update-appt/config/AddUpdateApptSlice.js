import { createSlice, current } from '@reduxjs/toolkit';
import moment from 'moment';
import { toast } from 'react-toastify';

const recurWeek = [
  {
    id: 1,
    status: true,
    day: 'Sunday',
  },
  {
    id: 2,
    status: true,
    day: 'Monday',
  },
  {
    id: 3,
    status: true,
    day: 'Tuesday',
  },
  {
    id: 4,
    status: true,
    day: 'Wednesday',
  },
  {
    id: 5,
    status: true,
    day: 'Thursday',
  },
  {
    id: 6,
    status: true,
    day: 'Friday',
  },
  {
    id: 7,
    status: true,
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
  appointment_type: 'New Appt',
  appointment_status: 'Scheduled',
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
  charge_consultation: false,
  patient_confirmed: false,
  recentStaffBreak: null,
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
    // billing state:
    billAssignServicesList: [],
    billAssignPackagesList: [],
    billAllServicesList: [],
    billAllPackagesList: [],
    singlePackageServicesList: [],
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
    aptRecurringweek: recurWeek,
    recurringList: [],
  },
  reducers: {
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
        state.recentStaffBreak = null;
        state.recurringList = [];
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
          // state.appointmentData.charge_consultation = false;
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
        // if (state.apptModalDetails?.charge_consultation) {
        //   state.singlePackageServicesList = [...state.singlePackageServicesList, ...payload?.newList];
        // } else {
        //   state.singlePackageServicesList = payload?.newList;
        // }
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
      } else if (payload?.check === 'empty') {
        state.selectedBulkServices = [];
      }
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
      var arr = [];
      payload?.temp_break?.map((i) => {
        arr.push({
          ...i,
          reason: i?.reason,
        });
      });
      payload?.book_time?.map((i) => {
        arr.push({
          ...i,
          reason: 'There is already an appointment here.',
        });
      });
      payload?.custom_break?.map((i) => {
        arr.push({
          ...i,
          reason: 'The Practitioner is on break.',
        });
      });
      state.recentStaffBreak = arr;
    },
    handleAptFrom: (state, { payload }) => {
      state.aptViewFrom = payload;
    },
    handleAptRecurring: (state, { payload }) => {
      state.aptRecurringweek[payload?.index].status = payload?.newValue;
    },
  },
  extraReducers: {
    ['apptAddUpdate/SearchApptPatient/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptPatientSearchList = data?.data;
      }
    },
    ['apptAddUpdate/CreateAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data?.message);
      }
    },
    ['apptAddUpdate/UpdateAppt/fulfilled']: (_, { payload: { data, status } }) => {
      if (status === 200) {
        toast.success(data.message);
      }
    },
    ['apptAddUpdate/ViewSingleAppt/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.singleApptData = data?.data;
      }
    },
    ['apptAddUpdate/GetApptStaff/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptStaffList = data?.data;
      }
    },
    ['apptAddUpdate/GetApptStaffSp/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.apptSpList = data?.data;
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
    ['apptAddUpdate/GetBillingAppt/fulfilled']: (state, { payload: { status, data } }) => {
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
          // state.singlebillAppointmentList = newArr;
        } else {
          // state.singlebillAppointmentList = data?.data;
        }
      }
    },
    // ['apptCalendar/StaffRosterBreaks/fulfilled']: (state, { payload: { data, status } }) => {
    //   if (status === 200) {
    //   }
    // },
    ['apptCalendar/RecurringApptApi/fulfilled']: (state, { payload: { data, status } }) => {
      if (status === 200) {
        state.recurringList = data?.data;
      }
    },
  },
});

export const {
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
} = AddUpdateApptSlice.actions;

export default AddUpdateApptSlice.reducer;
