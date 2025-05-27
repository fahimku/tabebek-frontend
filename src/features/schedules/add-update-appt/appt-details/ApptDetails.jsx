import { AccordionDetails, AccordionSummary, Box, Button, Divider, Grid, IconButton, Typography } from '@mui/material';
import { setDefaultNamespace, t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import AddIcon from '@mui/icons-material/Add';
import CreateIcon from '@mui/icons-material/Create';
import {
  AppointmentConsCharges,
  CreateAppt,
  CreateTempAppt,
  GetApptStaffSp,
  PatientApptCheck,
  SendRespndioApptMsg,
  StaffRosterBreaks,
  UpdateAppt,
  ViewSingleAppt,
} from '../config/AddUpdateApptApi';
import moment from 'moment';
import ApptPatientSearch from './ApptPatientSearch';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import {
  handleApptBulkServices,
  handleApptData,
  handleAptFrom,
  handleBillPackageService,
  handleCalSlot,
  handleNote,
  handleStaffRosterBreak,
  resetAptRecurringWeek,
  setApptModal,
} from '../config/AddUpdateApptSlice';
import { CreateCashServiceOrder } from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderApi';
import { fTime24, fTimeString, timeToMinutes } from 'src/utils/formatTime';
import CancelApptModal from '../components/CancelApptModal';
import PatientAvailabilityModal from '../components/PatientAvailabilityModal';
import { handleAptBlockList, handleAptList, isRangeBlocked } from '../../appt-calendar/config/ApptCalendarSlice';
import { toast } from 'react-toastify';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import RecurringAppt from '../recurring-appt';
import { fNumber } from 'src/utils/formatNumber';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import ApptTempPatientFields from './ApptTempPatientFields';
import { AccordionStyle, HeadTitle, HtmlTooltip } from 'src/services/shared/sharedStyle';
import { ViewApptInReSchdle } from '../../re-schedule-appt/config/RescheduleApptApi';
import { handleIsReschModal } from '../../re-schedule-appt/config/RescheduleApptSlice';
import EditNotesTable from './EditNotesTable';
import { Add, ExpandMore } from '@mui/icons-material';
import NxtPrevAppts from './NxtPrevAppts';
import { provider_types } from 'src/services/shared/SharedObjects';
import { getGrossAmount } from '../../../../constants/helper';

const ApptDetails = ({ handleSubmit, control, setValue, watch, setError, clearErrors, viewOnly, updateApptApi }) => {
  const dispatch = useDispatch();
  const {
    singleApptData,
    apptStaffList,
    apptSpList,
    consulServiceObj,
    recentStaffBreak,
    singleBlockSlots,
    aptRecurringweek,
    recurringList,
    isRepeatAppt,
    patientApptAvailableObj,
    apptStaffRoster,
    apptStatusList,
    apptTypeList,
    apptServiceTypeList,
    waitingReqData,
  } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { calSlotObj, selectedDay, viewType, apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { cashCustomerObj } = useSelector((state) => state?.ServiceOrderSlice);
  const { appointment_status, patient_advance_balance, patient_due_balance, appointment_notes } = roleHasPermissionList;
  const buObj = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  // console.log({ apptStaffRoster });

  const [isCancelAppt, setCancelAppt] = useState(false);
  const [isPatientAvailable, setPatientAvailable] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [tempPatient, setTempPatient] = useState(false);
  const [data, setData] = useState([]);
  const idsStatusArray = buObj?.allow_appointment_status?.split(',')?.map(Number);
  const filteredStatusArray = apptStatusList?.filter((item) => idsStatusArray?.includes(item?.id));
  console.log({ apptServiceTypeList });

  const idServiceArray = buObj?.allow_service_type?.split(',')?.map(Number);
  const filteredServiceArray = apptServiceTypeList?.filter((item) => idServiceArray?.includes(item?.id));
  // console.log({ id: calSlotObj?.waiting_appt_id });
  var availableBody = {
    start_time: fTime24(watch('start_time')),
    end_time: fTime24(watch('end_time')),
    appointment_id: singleApptData?.id || '',
    appointment_date: moment(watch('date')).format('DD-MM-YYYY'),
    patient_id: watch('patient_id')?.id || '',
    appointment_status: watch('appointment_status')?.id,
    staff_id: watch('staff_id')?.id || '',
  };

  const isSelectedDay = aptRecurringweek?.some((item) => item.status === true);

  const isPatientavailed = () => {
    if (watch('date') && watch('start_time') && watch('patient_id')?.id) {
      dispatch(PatientApptCheck(availableBody));
    }
  };

  const handleTypeOfPatient = (newValue) => {
    // insurance case
    var current_date = new Date(watch('date')).getTime();
    var exp_date = new Date(selectedPatientInsurance?.expiry_date).getTime();

    if (newValue === 'Insurance') {
      if (current_date > exp_date) {
        setValue('patient_type', 'Cash');
        toast.warn('Insurance expired.');
      } else {
        setValue('patient_type', newValue);
        dispatch(SinglePatientInsurance(watch('patient_id')?.id));
      }
    } else if (newValue === 'Credit') {
      setValue('patient_type', newValue || '');
      dispatch(PatientCredit(watch('patient_id')?.id));
    } else {
      setValue('patient_type', newValue);
    }

    setValue('patient_type', newValue);
    dispatch(
      handleBillPackageService({
        check: 'empty',
        item: consulServiceObj,
      })
    );
    setValue('charge_consultation', false);
  };

  const handleApptPractitioner = (newValue) => {
    setBtnLoading(true);
    dispatch(
      handleBillPackageService({
        check: 'empty',
      })
    );
    dispatch(
      handleApptBulkServices({
        check: 'empty',
      })
    );
    dispatch(
      GetApptStaffSp({
        date: moment(watch('date')).format('DD-MM-YYYY'),
        practitioner_id: newValue?.id,
        doc_name: newValue?.name,
        allow_multiple_appointments: newValue?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then((response) => {
        const data = response?.result?.data || null;
        if (data?.success && data?.data?.length > 0) {
          setValue('speciality_id', data?.data[0]);

          // dispatch(
          //   handleStaffRosterBreak({
          //     type: 'breakArr',
          //     obj: data?.roster_info,
          //   })
          // );
          // const newObj = {
          //   id: singleApptData?.id,
          // };
          if (newValue?.allow_multiple_appointments === 0 && singleApptData?.id) {
            // dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
            // dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
            // dispatch(
            //   handleStaffRosterBreak({
            //     type: 'list',
            //     blockSlots: newBlockArr,
            //     obj: selectedRoster?.roster_info,
            //   })
            // );
          }
          setBtnLoading(false);

          // dispatch(
          //   StaffRosterBreaks({
          //     practitioner_id: newValue?.id,
          //     date: moment(watch('date')).format('DD-MM-YYYY'),
          //     allow_multiple_appointments: newValue?.allow_multiple_appointments,
          //   })
          // )
          //   .unwrap()
          //   .then(({ data }) => {
          //     if (data?.success) {
          //       dispatch(
          //         handleStaffRosterBreak({
          //           type: 'breakArr',
          //           obj: data?.roster_info,
          //         })
          //       );
          //       const newObj = {
          //         id: singleApptData?.id,
          //       };
          //       if (newValue?.allow_multiple_appointments === 0 && singleApptData?.id) {
          //         dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
          //         dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
          //       }
          //       setBtnLoading(false);
          //     } else {
          //       toast.warn('something went wrong.');
          //     }
          //   });
        } else {
          toast.warn('something went wrong.');
        }
      });
  };

  const handleApptDate = (newValue) => {
    setBtnLoading(true);
    availableBody.appointment_date = moment(newValue).format('DD-MM-YYYY');
    isPatientavailed();

    dispatch(
      StaffRosterBreaks({
        practitioner_id: watch('staff_id')?.id,
        date: moment(newValue).format('DD-MM-YYYY'),
        allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleStaffRosterBreak({
              type: 'breakArr',
              obj: data?.roster_info,
            })
          );
        } else {
          toast.warn('something went wrong.');
        }
        setBtnLoading(false);
      });
  };

  const handleStartTime = (newValue) => {
    setValue('start_time', newValue);

    var durationMinutes = watch('duration');
    var startTime = moment(newValue, 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');

    // Check if endTime is exactly 12:00 AM
    if (endTime.format('hh:mm A') === '12:00 AM' && startTime.format('A') === 'PM') {
      endTime = endTime.clone().set({ hour: 23, minute: 59 }); // Set to 11:59 PM
    }

    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleDuration = (newValue) => {
    setValue('duration', newValue);
  };

  const handleDurationBlur = (newValue) => {
    const numberValue = Number(newValue);
    if (numberValue % 5 === 0) {
      setValue('duration', numberValue);
      var startTime = moment(watch('start_time'), 'h:mm A');
      var endTime = startTime.clone().add(newValue, 'minutes');
      // Check if endTime is exactly 12:00 AM
      if (endTime.format('hh:mm A') === '12:00 AM' && startTime.format('A') === 'PM') {
        endTime = endTime.clone().set({ hour: 23, minute: 59 }); // Set to 11:59 PM
      }
      var endTimeStr = endTime.format('hh:mm A');
      setValue('end_time', endTimeStr);
    } else {
      setValue('duration', '');
      setValue('end_time', '');
    }
  };

  const handleServiceSubType = (newValue) => {
    if (newValue) {
      var dString = timeToMinutes(newValue?.service_duration);
      handleDurationBlur(dString);
    } else {
      handleDurationBlur('15');
    }
  };

  const handleChargeConsultation = (newValue) => {
    if (!watch('patient_id')?.id) {
      setError('patient_id', true);
    } else if (newValue) {
      dispatch(AppointmentConsCharges(watch('staff_id')?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleBillPackageService({
                check: 'addService',
                item: data?.data,
              })
            );
            setValue('charge_consultation', true);
            setValue('service_type', 'Consultation');
            clearErrors('patient_id');
          } else {
            setValue('charge_consultation', false);
          }
        });
    } else {
      dispatch(
        handleBillPackageService({
          check: 'removeConst',
        })
      );
    }
  };

  const handleApptServiceOrder = (apptID, apptObj) => {
    var nObj = watch('service_sub_type');
    var grossAmt = getGrossAmount(1, nObj?.price);
    const isExempt = apptObj?.patient_id?.id_type === 'ID';
    const taxValue = parseFloat(nObj?.tax_information?.precentage);
    const discAmt = grossAmt * (Number(nObj?.discount) / 100);
    var sDiscAmt = nObj?.discount_type === 'AMT' ? nObj?.discount_amount : parseFloat(discAmt?.toFixed(2));
    var beforeVatAmt = grossAmt - sDiscAmt;
    var vatAmount = (beforeVatAmt / 100) * taxValue;
    var vatExmpt = isExempt ? vatAmount : 0;
    var netAmt = beforeVatAmt + vatAmount - vatExmpt;

    var servicePkgObj = {
      id: nObj?.id,
      code: nObj?.code || '',
      other_code: nObj?.other_code || '',
      nphies_code: nObj?.nphies_code || '',
      english_description: nObj?.english_description || '',
      arabic_description: nObj?.arabic_description || '',
      classification: nObj?.classification_information?.name || nObj?.classification,
      sub_classification: nObj?.sub_classification_information?.name || nObj?.sub_classification,
      price: nObj?.price,
      gross_amount: grossAmt,
      vat: vatAmount,
      patient_referral_id: null,
      tax: nObj?.tax_information?.precentage || nObj?.tax || '',
      quantity: 1,
      discount: nObj?.discount || 0,
      discount_amount: nObj?.discount_amount || 0,
      discount_type: nObj?.discount_type || '%',
      before_vat: beforeVatAmt || 0,
      net_amount: netAmt,
      vat_exemption: vatExmpt,
      approval: nObj?.approval || '',
      approval_status: nObj?.approval_status || '',
      allow_bulk: true,
      ins_credit_vat_exempt: 0,
      staff_id: apptObj?.staff_id || '',
      bill_type: 'Cash',
      no_of_session: nObj?.no_of_session,
      service_duration: nObj?.service_duration,
      type: 'Service',
      order_item_id: nObj?.order_item_id || '',
      service_order_id: nObj?.service_order_id || '',
      service_type: nObj?.service_type || '',
      allow_bulk: true,
      appt_qty: nObj?.appt_qty || 0,
      template_ids: nObj?.template_note_id || nObj?.template_ids || [],
    };
    var billArr = [servicePkgObj];

    const staffObj = {
      staff_id: apptObj?.staff_id || '',
      specialty_id: apptObj?.specialty_id,
      sub_specialty_id: apptObj?.sub_specialty_id,
      type: provider_types?.length > 0 ? provider_types[0]?.value : '',
    };
    const body = {
      appointment_id: apptID || '',
      patient_id: apptObj?.patient_id?.id,
      patient_type: apptObj?.patient_id?.bill_type,
      practitioners: [staffObj],
      bill_type: apptObj?.bill_type,
      patient_referral: null,
      business_unit_id: apptObj?.business_unit_id,
      comment: '',
      create_date: apptObj?.appointment_date ? moment(apptObj?.appointment_date).format('DD-MM-YYYY') : '',
      delivery_date: apptObj?.appointment_date ? moment(apptObj?.appointment_date).format('DD-MM-YYYY') : '',
      create_time: apptObj?.start_time || '',
      allow_bulk: buObj?.setting?.allow_bulk,
      gross_amt: grossAmt,
      discount_amt: nObj?.discount_amount,
      before_vat_amt: beforeVatAmt,
      vat_amt: vatAmount || 0,
      vat_exempt_amt: vatExmpt,
      grand_total: netAmt,
      quantity: 1,
      service_type: 'Service',
      so_type: 'Cash',
      paid_status: 'Unpaid',
      pending_total: netAmt,
      paid_total: 0,
      credit_invoice_id: '', //singleCreditSOObj?.creidt_so_information?.id,
      so_section: 'Single',
      cash_customer_id: cashCustomerObj?.id || '', //singleCreditSOObj?.cash_customer_information?.id
      ins_credit_customer_id: '',
      expiry_date: '',
      so_information: {
        net_before_vat: beforeVatAmt,
        tax: vatAmount || 0,
        citizen_vat_exemption: vatExmpt,
        net_amount: netAmt,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: netAmt,
        // patient obj
        co_insurance: beforeVatAmt,
        vat_on_co_insurance: vatAmount,
        // credit obj
        insurance_credit_receivable: '',
        vat_on_insurance_credit_receivable: '',
        citizen_vat_exemption_insurance_credit_receivable: '',
        net_insurance_credit_receivable: '',
        coInsurance: 0,
        coInsuranceMax: 0,
        credit_id: '',
        insurance_id: '',
        policy_id: '',
        class_id: '',
        credit_by_id: '',
        credit_company_id: '',
      },
      advance_use: 0,
      bill_services: billArr,
      is_so: false,
    };
    // console.log({ body });
    // return;
    dispatch(CreateCashServiceOrder(body));
  };

  const handleRecurringArr = () => {
    var dayArr = [];
    aptRecurringweek?.map((item) => {
      if (item?.status) dayArr.push(item?.day);
    });
    const arr = [];
    recurringList?.map((i) => {
      arr.push({
        id: i?.id || '',
        date: moment(i?.date).format('DD-MM-YYYY'),
        start_time: fTime24(watch('start_time')),
        duration: watch('duration'),
        end_time: fTime24(watch('end_time')),
        practitioner_id: i?.practitioner_id,
        appointment_status: i?.appointment_status || watch('appointment_status')?.id,
      });
    });
    const newRecurrObj = {
      recurring_id: singleApptData?.recuring_appointment?.id,
      days: dayArr,
      week_count: arr?.length,
      appointments: arr,
      end_date: moment(watch('till_date')).format('DD-MM-YYYY') || '',
    };
    return newRecurrObj;
  };

  const convertTimeToISO = (timeString) => {
    const todayDate = moment(watch('date')).format('YYYY-MM-DD');
    const fullDateTime = `${todayDate} ${timeString}`;
    const dateWithTime = moment(fullDateTime, 'YYYY-MM-DD hh:mmA');
    // console.log({ fullDateTime, dateWithTime });
    return dateWithTime;
  };

  // const convertTimeToISO = (timeString) => {
  //   const todayDate = moment(watch('date')).format('YYYY-MM-DD');
  //   const fullDateTime = `${todayDate} ${timeString}`;
  //   const dateWithTime = moment(fullDateTime, 'YYYY-MM-DD HH:mm'); // Use HH for 24-hour format
  //   console.log({ fullDateTime, dateWithTime: dateWithTime.toISOString() });
  //   return dateWithTime.toISOString(); // Ensure consistent ISO format
  // };
  // const convertTimeToISO = (timeString) => {
  //   const todayDate = moment(watch('date')).format('YYYY-MM-DD');
  //   const fullDateTime = `${todayDate} ${timeString}`;
  //   const dateWithTime = moment(fullDateTime, 'YYYY-MM-DD hh:mm A').local(); // Ensures local time
  //   console.log({ fullDateTime, dateWithTime: dateWithTime.format() }); // Check local time
  //   return dateWithTime.toISOString(); // Convert without shifting
  // };

  const handleAppointment = (data) => {
    const apptDataObj = data;
    if (!apptStaffRoster?.roster?.available_status) {
      toast.warn('Practitioner not available.');
      return;
    }
    // console.log(
    //   convertTimeToISO(watch('start_time')),
    //   convertTimeToISO(watch('end_time')),
    //   data?.staff_id?.id,
    //   singleBlockSlots
    // );
    // return;
    const isBlocked = isRangeBlocked(
      convertTimeToISO(watch('start_time')),
      convertTimeToISO(watch('end_time')),
      data?.staff_id?.id,
      singleBlockSlots
    );
    // console.log(
    //   { isBlocked },
    //   convertTimeToISO(watch('start_time')),
    //   convertTimeToISO(watch('end_time')),
    //   data?.staff_id?.id,
    //   singleBlockSlots
    // );
    // return;
    if (isBlocked?.status) {
      toast.warn(`This slot is not available. Reason: ${isBlocked?.reason}`);
      return;
    }
    if (watch('repeat_appt') && (recurringList?.length === 0 || !isSelectedDay)) {
      toast.warn('Please, select recurring appointment');
      return;
    }
    var startTime = moment(data?.start_time, 'h:mm A');
    var endTime = moment(data?.end_time, 'h:mm A');

    // // Case 1: Allow appointments starting and ending on the same day
    // if (startTime.format('A') === 'AM' && endTime.format('A') === 'AM') {
    //   console.log('Valid appointment (AM to AM)');
    // } else if (startTime.format('A') === 'PM' && endTime.format('A') === 'PM') {
    //   console.log('Valid appointment (PM to PM)');
    // }
    // // Case 2: Allow appointments that start at 12:00 AM and go into AM hours
    // else if (startTime.format('hh:mm A') === '12:00 AM' && endTime.format('A') === 'AM') {
    //   console.log('Valid appointment (12:00 AM to AM)');
    // }
    // Case 3: Block appointments that go from PM into the next day (e.g., 11:50 PM - 12:15 AM)
    if (
      startTime.format('A') === 'PM' &&
      endTime.format('A') === 'AM'
      // endTime.format('A') === 'AM' && endTime.hour() === 0 && endTime.minute() > 0
    ) {
      toast.warn('End time cannot be on the next day!');
      return;
    }
    const isRecurringUnAvailable = recurringList?.find((i) => !i?.isAvailable);
    // console.log(isBlock, 'isBlock');

    // const endTimeHours = e2.hours() === 0 ? 23 : e2.hours();
    // const endTimeMinutes = e2.minutes() === 0 ? 59 : e2.minutes();
    // const isNextDate = endTimeHours * 60 + endTimeMinutes <= startTimeHours * 60 + startTimeMinutes;
    // console.log({ endTimeHours, endTimeMinutes, startTimeHours, startTimeMinutes });

    // var endTime = `${endTimeHours}:${endTimeMinutes}`;

    // else if (isNextDate) {
    //   toast.warn('Midnight appointment not allowed.');
    // }
    if (patientApptAvailableObj) {
      setPatientAvailable(true);
      return;
    }
    if (isRecurringUnAvailable) {
      toast.warn('Recurring schedule is unavailable.');
      return;
    }

    var apptDate = moment(data?.date).format('YYYY-MM-DD');
    var filterDate = moment(new Date(selectedDay)).format('YYYY-MM-DD');
    const date1 = moment(apptDate);
    const date2 = moment(filterDate);
    var recurringObj = null;
    if (recurringList?.length > 0) {
      recurringObj = watch('repeat_appt') ? handleRecurringArr() : null;
    }
    const subSpValue =
      data?.speciality_id?.sub_specialities?.length > 0 ? data?.speciality_id?.sub_specialities[0]?.id : '';

    const body = {
      id: singleApptData?.id,
      apptObj: {
        appointment_id: '',
        patient_id:
          {
            ...data?.patient_id,
            register_type: 'Permanent',
          } || null,
        patient_type: data?.patient_type || '',
        bill_type: 'Cash',
        visit_type: data?.visit_type || visitTypeList[0],
        appointment_status: data?.appointment_status?.id || '',
        appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
        start_time: fTime24(data?.start_time) || '',
        duration: data?.duration || '',
        end_time: fTime24(data?.end_time) || '',
        service_type: data?.service_type?.id || '',
        service_sub_type: data?.service_sub_type?.service_sub_type_id || '',
        appointment_type: data?.appointment_type?.id || '',
        reminder_profile: '',
        staff_id: data?.staff_id?.id || '',
        specialty_id: data?.speciality_id?.id || '',
        sub_specialty_id: subSpValue,
        comment: data?.comment || '',
        visit_id: data?.visit_id || '',
        allow_sms: data?.allow_sms || false,
        request_id: '',
        appointment_unique_id: '',
        charge_consultation: data?.charge_consultation,
        patient_confirmed: data?.patient_confirmed || false,
        recuring_appointment: recurringObj,
        telehealth_status: data?.staff_id?.allow_tele_health_appointment === 1 ? data?.telehealth_status : 'In Person',
        business_unit_id: buObj?.id,
        send_email: data?.send_email || false,
        allow_whatsapp: data?.send_whatsapp || false,
      },
    };

    if (singleApptData?.id) {
      dispatch(UpdateAppt(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // if (apptDataObj?.service_sub_type?.id) {
            //   handleApptServiceOrder(singleApptData?.id, body?.apptObj);
            // }
            dispatch(ViewSingleAppt(singleApptData?.id))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setData(data?.data);

                  setValue('comment', '');
                }
              });

            if (watch('staff_id')?.allow_multiple_appointments === 0) {
              dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              dispatch(handleStaffRosterBreak({ type: 'add', newAptObj: data?.data }));
            }
            if (date1.isSame(date2, 'day') || viewType === 'week') {
              dispatch(
                handleAptList({
                  type: 'addUpdate',
                  newAptObj: data?.data,
                })
              );
            } else {
              dispatch(
                handleAptList({
                  type: 'aptDelete',
                  newAptObj: {
                    ...data?.data,
                    staff_id: {
                      id: data?.data?.staff_id?.id,
                    },
                  },
                  prevStartTime: singleApptData?.start_time?.start_time,
                })
              );
            }
            // handleClose();
          }
        });
    } else {
      if (tempPatient) {
        var tempObj = {
          iqama_id_no: watch('iqama_id_no') || '',
          name: watch('name') || '',
          phone: watch('phone') || '',
          country_id: watch('country_id')?.value || '',
          visit_type: data?.visit_type || visitTypeList[0],
          appointment_status: data?.appointment_status?.id || '',
          appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
          start_time: fTime24(data?.start_time) || '',
          duration: data?.duration || '',
          end_time: fTime24(data?.end_time) || '',
          service_type: data?.service_type?.id || '',
          appointment_type: data?.appointment_type?.id || '',
          staff_id: data?.staff_id?.id || '',
          specialty_id: data?.speciality_id?.id || '',
          sub_specialty_id: subSpValue,
          comment: '',
          appointment_unique_id: '',
          patient_confirmed: data?.patient_confirmed || false,
          telehealth_status:
            data?.staff_id?.allow_tele_health_appointment === 1 ? data?.telehealth_status : 'In Person',
        };

        dispatch(CreateTempAppt(tempObj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setValue('comment', '');
              if (watch('staff_id')?.allow_multiple_appointments === 0) {
                dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              }
              if (date1.isSame(date2, 'day') || viewType === 'week') {
                dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
              }
              // handleClose();
            }
          });
      } else {
        const cbody = {
          ...body.apptObj,
          business_unit_id: buObj?.id,
          waiting_appt_id: waitingReqData?.id || '',
        };
        dispatch(CreateAppt(cbody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (apptDataObj?.service_sub_type?.id) {
                handleApptServiceOrder(data?.data?.id, cbody);
              }
              setValue('comment', '');
              dispatch(ViewSingleAppt(data?.data?.id));

              if (watch('staff_id')?.allow_multiple_appointments === 0) {
                dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              }
              if (date1.isSame(date2, 'day') || viewType === 'week') {
                dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
              }
              // handleClose();
              // if (window.location.origin === 'https://earthy.tabebek.com') {
              //   const apptData = data?.data;
              //   const body = {
              //     phone: data?.data?.patient_information?.phone,
              //     respioObj: {
              //       channelId: 175566,
              //       message: {
              //         type: 'whatsapp_template',
              //         template: {
              //           id: 43305471,
              //           name: 'confirmation_en',
              //           components: [
              //             {
              //               type: 'header',
              //               format: 'location',
              //               parameters: [
              //                 {
              //                   type: 'location',
              //                   location: {
              //                     name: buObj?.name,
              //                     address: 'Riyadh, Saudi arabia',
              //                     latitude: '24.75786646133495',
              //                     longitude: '46.7188503110314',
              //                   },
              //                 },
              //               ],
              //             },
              //             {
              //               type: 'body',
              //               text: 'Welcome to Earthy Center 🌿\n\nYour appointment for {{1}}  with Dr. {{2}} on {{3}} in {{4}} branch. \n\nHave A Good Day!',
              //               parameters: [
              //                 {
              //                   type: 'text',
              //                   text: apptData?.speciality_information?.speciality_name,
              //                 },
              //                 {
              //                   type: 'text',
              //                   text: apptData?.staff_id?.name,
              //                 },
              //                 {
              //                   type: 'text',
              //                   text: `${moment(apptData?.appointment_date).format('DD-MM-YYYY')} at ${fTimeString(apptData?.start_time)}`,
              //                 },
              //                 {
              //                   type: 'text',
              //                   text: buObj?.name,
              //                 },
              //               ],
              //             },
              //           ],
              //           bundle: {},
              //           channelId: 175566,
              //           botId: 184285,
              //           languageCode: 'en',
              //           namespace: null,
              //           category: 'UTILITY',
              //           status: 'approved',
              //           statusDetail: null,
              //           templateId: '513623157714958',
              //           label: null,
              //           qualityScore: 'UNKNOWN',
              //         },
              //       },
              //     },
              //   };
              //   dispatch(SendRespndioApptMsg(body));
              // }
            }
          });
      }
    }
  };

  const handleClose = () => {
    dispatch(handleAptFrom(''));
    dispatch(
      handleApptData({
        check: 'reset',
      })
    );
    dispatch(setApptModal(false));
  };

  const handleApptStatus = (newValue) => {
    if (newValue?.is_reschedule && singleApptData?.id) {
      if (singleApptData?.id) dispatch(ViewApptInReSchdle(singleApptData?.id));
      dispatch(handleIsReschModal(true));
    } else {
      setValue('appointment_status', newValue);
    }
  };

  const pAdvance = watch('patient_id')?.advance_amount;
  const pDue = watch('patient_id')?.due_amount;

  const matchedStaff = apptStaffList?.find((staff) => staff?.id === watch('staff_id')?.id);
  const showTeleHealthField = matchedStaff?.allow_tele_health_appointment === 1;

  return (
    <>
      <Box sx={detailStyle} component="form" noValidate onSubmit={handleSubmit(handleAppointment)}>
        <Box className="section1">
          <Grid container spacing={2}>
            <Grid item xs={12} md={8}>
              <ApptPatientSearch tempPatient={tempPatient} control={control} setValue={setValue} watch={watch} />
            </Grid>
            <Grid item xs={12} md={4} sx={apptPatientStyle}>
              {watch('patient_id')?.id ? (
                <HtmlTooltip
                  title={
                    <Typography color="inherit" variant="caption">
                      {t('Update Patient')}
                    </Typography>
                  }
                >
                  <IconButton
                    sx={addPatientStyle}
                    size="small"
                    onClick={() => window.open(`/patient/update/${watch('patient_id')?.id}`, '_blank')}
                  >
                    <CreateIcon />
                  </IconButton>
                </HtmlTooltip>
              ) : (
                <HtmlTooltip
                  title={
                    <Typography color="inherit" variant="caption">
                      {t('Create Temporary Patient')}
                    </Typography>
                  }
                >
                  <IconButton sx={addPatientStyle} onClick={() => setTempPatient(!tempPatient)}>
                    <AddIcon />
                  </IconButton>
                </HtmlTooltip>
              )}
              <Box className="pType">
                <MuiAutoComplete
                  name="patient_type"
                  label={t('Bill Type')}
                  disableClearable={true}
                  isRequired={true}
                  disabled={singleApptData?.id}
                  list={pTypeList}
                  isOptionEqualToValue={(option, value) => option === value}
                  getOptionLabel={(option) => option}
                  changehandler={(newValue) => handleTypeOfPatient(newValue)}
                  control={control}
                  rules={{
                    required: true,
                  }}
                />
              </Box>
            </Grid>
            {tempPatient && <ApptTempPatientFields control={control} setValue={setValue} watch={watch} />}
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="staff_id"
                label={t('practitioner')}
                disableClearable={true}
                isRequired={true}
                disabled={viewOnly}
                list={apptStaffList}
                getOptionLabel={(option) => option?.name || ''}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                changehandler={(newValue) => handleApptPractitioner(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="speciality_id"
                label={t('speciality')}
                isRequired={true}
                disabled={viewOnly}
                disableClearable={true}
                list={apptSpList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.speciality_name || ''}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              {/* <CustomDatePicker
              label={t('date')}
              selected={watch('date')}
              onChange={(date) => {
                handleApptDate(date);
              }}
            /> */}
              <MuiDatePicker
                name="date"
                label={t('date')}
                disabled={viewOnly}
                inputFormat="dd-MM-yyyy"
                isRequired={true}
                handleChange={(newValue) => handleApptDate(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="visit_type"
                label={t('visit_type')}
                disabled={viewOnly}
                disableClearable={true}
                placeholder="Choose"
                isOptionEqualToValue={(option, value) => option === value}
                list={visitTypeList}
                getOptionLabel={(option) => option}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="appointment_type"
                label={t('appointment_type')}
                isRequired={true}
                disableClearable={true}
                disabled={viewOnly}
                placeholder="Choose"
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={apptTypeList}
                getOptionLabel={(option) => option?.name || ''}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="appointment_status"
                label={t('appointment_status')}
                isRequired={true}
                disableClearable={true}
                disabled={viewOnly || !appointment_status?.edit}
                getOptionDisabled={(option) => {
                  if (filteredStatusArray?.length === 0) {
                    return true;
                  }
                  return (
                    !filteredStatusArray.some((status) => status.id === option.id) ||
                    (option?.is_reschedule && singleApptData?.id)
                  );
                }}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                list={apptStatusList}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => handleApptStatus(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <CustomTimePicker
                label={t('from')}
                timeValue={watch('start_time')}
                getValue={handleStartTime}
                disabled={viewOnly}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="duration"
                label={t('duration')}
                placeholder="Enter multiple of 5"
                isRequired={true}
                type="number"
                changehandler={(newValue) => handleDuration(newValue)}
                handleBlur={(newValue) => handleDurationBlur(newValue)}
                control={control}
                rules={{
                  required: true,
                  validate: (value) => value % 5 === 0 || 'Must be a multiple of 5',
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <CustomTimePicker label={t('to')} disabled={true} timeValue={watch('end_time')} />
            </Grid>
            <Grid item xs={12} md={4} display="none">
              <MuiTextField
                name="resource"
                label={t('resource')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiAutoComplete
                name="service_type"
                label={t('service_type')}
                isRequired={true}
                disableClearable={true}
                disabled={viewOnly}
                list={apptServiceTypeList}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => {
                  if (newValue?.services?.length === 0) {
                    setValue('service_sub_type', null);
                    handleDurationBlur('15');
                  } else {
                    setValue('service_sub_type', newValue?.services[0]);
                  }
                }}
                // getOptionDisabled={(option) => {
                //   if (filteredServiceArray?.length === 0) {
                //     return true;
                //   }
                //   return !filteredServiceArray.some((status) => status.id === option.id);
                // }}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            {watch('service_type')?.services?.length > 0 && (
              <Grid item xs={12} md={4}>
                <MuiAutoComplete
                  name="service_sub_type"
                  label={t('Service Sub Type')}
                  disabled={!watch('service_type')?.id || viewOnly}
                  list={watch('service_type')?.services || []}
                  isOptionEqualToValue={(option, value) => option?.id === value?.id}
                  getOptionLabel={(option) => option?.service_sub_type_information?.name || ''}
                  changehandler={(newValue) => handleServiceSubType(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            )}
            {showTeleHealthField && (
              <Grid item xs={12} md={4}>
                <MuiAutoComplete
                  name="telehealth_status"
                  label={'Tele-Health'}
                  disabled={viewOnly}
                  disableClearable={true}
                  placeholder="Choose"
                  isOptionEqualToValue={(option, value) => option === value}
                  list={teleHealthList}
                  getOptionLabel={(option) => option}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            )}
            {(!singleApptData || singleApptData?.notes?.length === 0) && appointment_notes?.view && (
              <Grid item xs={12}>
                <MuiTextField
                  name="comment"
                  label={t('notes')}
                  multiline={true}
                  disabled={viewOnly}
                  rows={2}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            )}
          </Grid>
          {singleApptData && singleApptData?.notes && appointment_notes?.view && singleApptData?.notes?.length > 0 && (
            <EditNotesTable />
          )}
        </Box>
        <Divider orientation="vertical" variant="middle" flexItem className="ddStyle" />
        <Box className="section2">
          <Grid container spacing={2}>
            <Grid item xs={12}>
              {watch('patient_id')?.id && (
                <>
                  {patient_due_balance?.view && (
                    <Box sx={apptPatientStyle}>
                      <Typography className="balanceText">{t('Debit')}:</Typography>
                      <Typography className="balanceText">
                        <span
                          style={{
                            color: 'red',
                          }}
                        >{`(${fNumber(pDue)})`}</span>
                      </Typography>
                    </Box>
                  )}
                  {patient_advance_balance?.view && (
                    <Box sx={apptPatientStyle}>
                      <Typography className="balanceText">{t('Credit')}:</Typography>
                      <Typography className="balanceText">
                        <span
                          style={{
                            color: 'green',
                          }}
                        >
                          {fNumber(pAdvance)}
                        </span>
                      </Typography>
                    </Box>
                  )}
                </>
              )}
              <MuiCheckBox
                name="allow_sms"
                label={t('send_sms')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="send_whatsapp"
                label={t('send_whatsapp')}
                disabled={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="call"
                label={t('Call')}
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="send_email"
                label={t('send_email')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <MuiCheckBox
                name="patient_confirmed"
                label={t('patient_confirmed')}
                disabled={viewOnly}
                control={control}
                rules={{
                  required: false,
                }}
              />
              {watch('visit_type') !== 'Followup' && (
                <MuiCheckBox
                  name="charge_consultation"
                  label={t('charge_consultation')}
                  changehandler={(e) => handleChargeConsultation(e.target.checked)}
                  disabled={viewOnly || singleApptData?.patient_file_type === 'Temporary'}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              <MuiCheckBox
                name="repeat_appt"
                label={t('repeate_this_Appt')}
                disabled={isRepeatAppt?.id || viewOnly}
                changehandler={(e) => {
                  if (!e.target.checked && recurringList?.length === 0) {
                    dispatch(resetAptRecurringWeek());
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Box>
        {watch('repeat_appt') && <RecurringAppt control={control} watch={watch} />}
        <Box className="footerBtnStyle">
          {singleApptData?.id && !viewOnly && (
            <Button
              variant="outlined"
              color="error"
              type="button"
              disabled={singleApptData?.appt_status_information?.is_cancelled}
              sx={{
                width: '6rem',
                height: '2.2rem',
              }}
              onClick={() => setCancelAppt(true)}
            >
              {t('cancel')}
            </Button>
          )}
          {!viewOnly && (
            <Button
              variant="outlined"
              disabled={btnLoading || singleApptData?.appt_status_information?.is_cancelled}
              type="submit"
              sx={{
                width: '6rem',
                height: '2.2rem',
                marginLeft: '12px',
              }}
            >
              {t('save')}
            </Button>
          )}
        </Box>
      </Box>
      <NxtPrevAppts />
      {isCancelAppt && <CancelApptModal open={isCancelAppt} close={() => setCancelAppt(false)} />}
      {isPatientAvailable && (
        <PatientAvailabilityModal open={isPatientAvailable} close={() => setPatientAvailable(false)} />
      )}
    </>
  );
};

export default ApptDetails;

const pTypeList = ['Cash', 'Insurance', , 'Credit'];

const visitTypeList = ['Standard', 'Followup'];

const teleHealthList = ['In Person', 'Audio', 'Video'];

export const appointmentTypeList = [
  'Standard Appt',
  'First Appt',
  'New Appt',
  'Walk-in',
  // 'Teleconsult New Appt',
  // 'Teleconsult Follow-up Appt',
  // 'Vaccination New Appt',
  // 'Vaccination New Walk-in',
  // 'Vaccination Follow-up Appt',
  // 'Vaccination Follow-up Walk-in',
  // 'Lab Appt',
  // 'Lab Walk-in',
  // 'Radio Appt',
  // 'Radio Walk-in',
  // 'Emergency Walk-in',
  // 'Emergency Ambulance',
];

export const appointmentStatusList = [
  'Scheduled',
  'Confirmed',
  'No Show',
  'Arrived',
  'In Progress',
  'Completed',
  // 'Visited',
  // 'Cancelled',
  // 'Walk In',
];

const detailStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  flexWrap: 'wrap',
  marginTop: '1.5rem',
  '.section1': {
    width: {
      sm: '100%',
      md: '76%',
    },
  },
  '.ddStyle': {
    mx: '1rem',
    my: '0px',
    marginTop: '-24px',
    marginBottom: '-24px',
  },
  '.section2': {
    width: {
      sm: '100%',
      md: '19%',
    },
    '.MuiFormControlLabel-root': {
      marginRight: '0px',
      width: '100%',
    },
  },
  '.footerBtnStyle': {
    display: 'flex',
    justifyContent: 'flex-end',
    alignItems: 'end',
    marginTop: '2rem !important',
    marginBottom: '2rem !important',
    width: '100%',
  },
};

export const apptPatientStyle = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  '.pType': {
    width: '81%',
  },
  // '.addPatient': {
  //   // padding: '8px 8px',
  //   // borderRadius: '5px',
  //   // marginRight: '5px',
  //   backgroundColor: (t) => t.palette.grey[300],
  //   // backgroundColor: (t) => t.palette.grey[300],
  //   // color: (t) => t.palette.primary.main,
  // },
  '.balanceText': {
    fontSize: '14px',
    fontSize: '12px',
    textTransform: 'capitalize',
  },
};

const addPatientStyle = {
  marginRight: '5px',
  backgroundColor: (t) => t.palette.grey[300],
};

// inside update appt if condition
// if (tempAptData?.id) {
//   dispatch(
//     handleOnlineRequestList({
//       id: tempAptData?.id,
//       status: 'Approved',
//       type: 'update',
//     })
//   );
// }

// if (watch('staff_id')?.allow_multiple_appointments === 0) {
//   console.log(data?.data);
//   dispatch(
//     handleAptBlockList({
//       type: 'update',
//       eventId: data?.data?.id,
//       newObj: {
//         start_time: data?.data?.start_time,
//         end_time: data?.data?.end_time,
//       },
//     })
//   );
// }
