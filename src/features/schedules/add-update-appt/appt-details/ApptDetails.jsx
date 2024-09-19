import { Box, Button, Divider, Grid, IconButton, Typography } from '@mui/material';
import { t } from 'i18next';
import React, { useState } from 'react';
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
  StaffRosterBreaks,
  UpdateAppt,
} from '../config/AddUpdateApptApi';
import moment from 'moment';
import ApptPatientSearch from './ApptPatientSearch';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import {
  handleApptBulkServices,
  handleApptData,
  handleAptFrom,
  handleBillPackageService,
  handleStaffRosterBreak,
  setApptModal,
} from '../config/AddUpdateApptSlice';
import { fTime24 } from 'src/utils/formatTime';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import CancelApptModal from '../components/CancelApptModal';
import MoveToServiceOrderModal from '../components/MoveToServiceOrderModal';
// import MoveToInvoiceModal from '../components/MoveToInvoiceModal';
import MoveToApprovalModal from '../components/MoveToApprovalModal';
import PatientAvailabilityModal from '../components/PatientAvailabilityModal';
import { handleAptBlockList, handleAptList } from '../../appt-calendar/config/ApptCalendarSlice';
import { toast } from 'react-toastify';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import RecurringAppt from '../recurring-appt';
import { fNumber } from 'src/utils/formatNumber';
import { PatientCredit, SinglePatientInsurance } from 'src/features/patients/config/PatientApi';
import ApptTempPatientFields from './ApptTempPatientFields';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const ApptDetails = ({
  handleSubmit,
  control,
  reset,
  setValue,
  watch,
  getValues,
  setError,
  clearErrors,
  isapptEdit,
}) => {
  const dispatch = useDispatch();
  const {
    apptModalDetails,
    singleApptData,
    apptStaffList,
    apptSpList,
    singlePackageServicesList,
    selectedBulkServices,
    consulServiceObj,
    deletedBulkItems,
    recentStaffBreak,
    aptViewFrom,
    aptRecurringweek,
    recurringList,
    isRepeatAppt,
    patientApptAvailableObj,
    apptStaffRoster,
    cheifComplaintList,
    icdCodeList,
    apptStatusList,
    apptTypeList,
    apptServiceTypeList,
  } = useSelector((state) => state.AddUpdateApptSlice);
  const { selectedPatientInsurance, selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { apptFilterObj, calSlotObj, selectedDay, viewType } = useSelector((state) => state.ApptCalendarSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment, draft_invoice, appointment_status, patient_advance_balance, patient_due_balance } =
    roleHasPermissionList;
  const statusObj = apptStatusList?.find((i) => i?.id === singleApptData?.appointment_status);
  const viewOnly = statusObj?.is_cancelled || statusObj?.no_edit || isapptEdit;

  const [isCancelAppt, setCancelAppt] = useState(false);
  const [isServiceOrderOpen, setServiceOrderOpen] = useState(false);
  const [isApprovalOpen, setApprovalOpen] = useState(false);
  const [isPatientAvailable, setPatientAvailable] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  // const [isConsultOpen, setConsultOpen] = useState(false);
  const [newApt, setNewApt] = useState(null);
  const [tempPatient, setTempPatient] = useState(false);

  var availableBody = {
    start_time: fTime24(watch('start_time')),
    end_time: fTime24(watch('end_time')),
    appointment_id: singleApptData?.id || '',
    appointment_date: moment(watch('date')).format('DD-MM-YYYY'),
    patient_id: watch('patient_id')?.id,
  };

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
        allow_multiple_appointments: newValue?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success && data?.data?.length > 0) {
          setValue('speciality_id', data?.data[0]);

          dispatch(
            StaffRosterBreaks({
              practitioner_id: newValue?.id,
              date: moment(watch('date')).format('DD-MM-YYYY'),
              allow_multiple_appointments: newValue?.allow_multiple_appointments,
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
                const newObj = {
                  id: singleApptData?.id,
                };
                if (newValue?.allow_multiple_appointments === 0 && singleApptData?.id) {
                  dispatch(handleAptBlockList({ type: 'delete', event: newObj }));
                  dispatch(handleStaffRosterBreak({ type: 'delete', event: newObj }));
                }
                setBtnLoading(false);
              } else {
                toast.warn('something went wrong.');
              }
            });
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
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleDuration = (newValue) => {
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(newValue, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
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

  const handleBillingArrToSend = () => {
    var sArr = [];
    var grandQty = 0;
    var grossTotal = 0;
    var discAmtTotal = 0;
    var beforeVatAmtTotal = 0;
    var vatAmtTotal = 0;
    var vatExmptAmtTotal = 0;
    var grandTotal = 0;
    singlePackageServicesList?.map((i) => {
      if (i?.service_type !== 'Consultation') {
        var taxCountryId = i?.tax_information?.exclude_nationality
          ?.split(',')
          ?.find((x) => x == watch('patient_id')?.country_id);
        var servicePkgObj = { ...i };
        var iPrice = parseFloat(i?.price);
        var iQty = parseFloat(i?.quantity);
        var iDisc = parseFloat(i?.discount || 0);
        // var iDiscAmt = parseFloat(i?.discount_amount);
        var iTax = parseFloat(i?.tax_information?.precentage);

        var sGrossAmt = getGrossAmount(iQty, iPrice);
        var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
        var sNetBeforeVat = sGrossAmt - sDiscAmt;
        var sVatAmt = (sNetBeforeVat / 100) * iTax;
        var sVatExmpt = taxCountryId ? sVatAmt : 0;
        var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

        var servicePkgObj = {
          id: i?.id,
          code: i?.code,
          nphies_code: i?.nphies_code,
          other_code: i?.other_code || '',
          service_type: i?.service_type,
          english_description: i?.english_description,
          arabic_description: i?.arabic_description,
          classification: i?.classification_information?.name,
          sub_classification: i?.sub_classification_information?.name,
          price: i?.price,
          gross_amount: sGrossAmt,
          discount: i?.discount || 0,
          discount_amount: sDiscAmt,
          before_vat: sNetBeforeVat,
          vat: sVatAmt,
          vat_exemption: sVatExmpt,
          net_amount: sNetAmt,
          service_duration: i?.service_duration || '',
          tax: i?.tax_information?.precentage || '',
          no_of_session: i?.no_of_session || '',
          quantity: i?.quantity,
          type: i?.type || '',
          approval: i?.approval_status || 'NO',
          allow_bulk: i?.quantity <= 1 ? false : i?.inventory_setting_information?.allow_bulk || false,
          ins_credit_vat_exempt: '',
        };
        if (i?.type === 'Service') {
          servicePkgObj.service_type = i?.service_type;
          grandQty += i?.quantity;
          grossTotal += sGrossAmt;
          discAmtTotal += sDiscAmt;
          beforeVatAmtTotal += sNetBeforeVat;
          vatAmtTotal += sVatAmt;
          vatExmptAmtTotal += sVatExmpt;
          grandTotal += sNetAmt;
        } else {
          var pkgPrice = 0;
          var pkgNetAmt = 0;
          var pkgGross = 0;
          var pkgBeforeVat = 0;
          var pkgDiscAmt = 0;
          var pkgVatExmpt = 0;
          var pkgVatAmt = 0;
          var pkgServices = [];
          var orderTypeList = i?.services?.map((sI) => {
            var taxCountryId = sI?.tax_information?.exclude_nationality
              ?.split(',')
              ?.find((x) => x == watch('patient_id')?.country_id);
            var sIPrice = parseFloat(sI?.price || 0);
            var sIQty = parseFloat(sI?.quantity || 0);
            var sIDisc = parseFloat(sI?.discount || 0);
            var iTax = parseFloat(sI?.tax_information?.precentage);

            var newQty = iQty * sIQty;
            var newGrossAmount = getGrossAmount(newQty, sIPrice);
            var newDiscAmt = getDiscountAmount(sIDisc, newQty, sIPrice);
            // var newDiscAmt = iQty * sI?.discount_amount;
            var newBeforeVat = newGrossAmount - newDiscAmt;
            var newVatAmount = (newBeforeVat / 100) * iTax;
            var newVatExmpt = taxCountryId ? newVatAmount : 0;
            var newNetAmt = newBeforeVat + newVatAmount - newVatExmpt;

            var innerServiceObj = {
              id: sI?.id,
              code: sI?.code,
              nphies_code: sI?.nphies_code,
              other_code: sI?.other_code || '',
              service_type: sI?.service_type,
              english_description: sI?.english_description,
              arabic_description: sI?.arabic_description,
              classification: sI?.classification_information?.name,
              sub_classification: sI?.sub_classification_information?.name,
              price: sIPrice,
              gross_amount: newGrossAmount,
              discount: sI?.discount || 0,
              discount_amount: newDiscAmt,
              before_vat: newBeforeVat,
              vat: newVatAmount,
              vat_exemption: newVatExmpt,
              net_amount: newNetAmt,
              service_duration: sI?.service_duration || '',
              tax: sI?.tax_information?.precentage || '',
              no_of_session: sI?.no_of_session || '',
              quantity: newQty,
              type: sI?.type || '',
              approval: 'No',
              allow_bulk: sI?.inventory_setting_information?.allow_bulk || false,
            };

            pkgServices.push(innerServiceObj);

            pkgPrice += sIPrice;
            pkgNetAmt += newNetAmt;
            pkgGross += newGrossAmount;
            pkgBeforeVat += newBeforeVat;
            pkgDiscAmt += newDiscAmt;
            pkgVatExmpt += newVatExmpt;
            pkgVatAmt += newVatAmount;

            grandQty += newQty;
            grossTotal += newGrossAmount;
            discAmtTotal += newDiscAmt;
            beforeVatAmtTotal += newBeforeVat;
            vatAmtTotal += newVatAmount;
            vatExmptAmtTotal += newVatExmpt;
            grandTotal += newNetAmt;
            return sI?.service_type;
          });
          const uniqueArray = [...new Set(orderTypeList)];
          servicePkgObj.price = pkgPrice;
          servicePkgObj.net_amount = pkgNetAmt;
          servicePkgObj.gross_amount = pkgGross;
          servicePkgObj.before_vat = pkgBeforeVat;
          servicePkgObj.discount_amount = pkgDiscAmt;
          servicePkgObj.vat_exemption = pkgVatExmpt;
          servicePkgObj.vat = pkgVatAmt;
          servicePkgObj.services = pkgServices;
          servicePkgObj.start_date = i?.start_date;
          servicePkgObj.end_date = i?.end_date;
          servicePkgObj.service_type = uniqueArray?.toString();
        }
        sArr.push(servicePkgObj);
      }
    });

    var mainOrderTypeList = sArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];
    const billingObj = {
      quantity: grandQty,
      gross_amt: grossTotal,
      discount_amt: discAmtTotal,
      before_vat_amt: beforeVatAmtTotal,
      vat_amt: vatAmtTotal,
      vat_exempt_amt: vatExmptAmtTotal,
      grand_total: grandTotal,
      service_type: getUniqueOrderArr?.toString(),
      so_type: watch('patient_type'),
      cash_customer_id: '',
      ins_credit_customer_id: selectedPatientCredit?.customer_id,
      so_information: {
        net_before_vat: beforeVatAmtTotal,
        tax: vatAmtTotal,
        citizen_vat_exemption: vatExmptAmtTotal,
        net_amount: grandTotal,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: 0,
        // ins obj
        citizen_vat_exemption_insurance_credit_receivable: '',
        insurance_credit_receivable: 0,
        vat_on_insurance_credit_receivable: 0,
        net_insurance_credit_receivable: 0,
        coInsurance: 0,
        coInsuranceMax: 0,
        credit_id: selectedPatientCredit?.credit_id || '',
        policy_id: selectedPatientInsurance?.policy_id || '',
        class_id: selectedPatientInsurance?.class_id || '',
        insurance_id: selectedPatientInsurance?.insurance_id || '',
        credit_by_id: '',
        credit_company_id: '',
        co_insurance: '',
        vat_on_co_insurance: '',
      },
      bill_services: sArr,
    };

    return sArr?.length > 0 ? billingObj : null;
  };

  const handleBillingConsultArr = () => {
    var sArr = [];
    var grandQty = 0;
    var grandTotal = 0;
    var grossTotal = 0;
    var discAmtTotal = 0;
    var beforeVatAmtTotal = 0;
    var vatAmtTotal = 0;
    var vatExmptAmtTotal = 0;
    singlePackageServicesList?.map((i) => {
      if (i?.service_type === 'Consultation') {
        var taxCountryId = i?.tax_information?.exclude_nationality
          ?.split(',')
          ?.find((x) => x == watch('patient_id')?.country_id);
        var servicePkgObj = { ...i };
        var iPrice = parseFloat(i?.price);
        var iQty = parseFloat(i?.quantity);
        var iDisc = parseFloat(i?.discount || 0);
        // var iDiscAmt = parseFloat(i?.discount_amount);
        var iTax = parseFloat(i?.tax_information?.precentage);

        var sGrossAmt = getGrossAmount(iQty, iPrice);
        var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
        var sNetBeforeVat = sGrossAmt - sDiscAmt;
        var sVatAmt = (sNetBeforeVat / 100) * iTax;
        var sVatExmpt = taxCountryId ? sVatAmt : 0;
        var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

        var servicePkgObj = {
          id: i?.id,
          code: i?.code,
          nphies_code: i?.nphies_code,
          other_code: i?.other_code || '',
          service_type: i?.service_type,
          english_description: i?.english_description,
          arabic_description: i?.arabic_description,
          classification: i?.classification_information?.name,
          sub_classification: i?.sub_classification_information?.name,
          price: i?.price,
          gross_amount: sGrossAmt,
          discount: i?.discount || 0,
          discount_amount: sDiscAmt,
          before_vat: sNetBeforeVat,
          vat: sVatAmt,
          vat_exemption: sVatExmpt,
          net_amount: sNetAmt,
          service_duration: i?.service_duration || '',
          tax: i?.tax_information?.precentage || '',
          no_of_session: i?.no_of_session || '',
          quantity: i?.quantity,
          type: i?.type || '',
          approval: 'No',
          allow_bulk: i?.inventory_setting_information?.allow_bulk || false,
          ins_credit_vat_exempt: '',
        };
        servicePkgObj.service_type = i?.service_type;
        grandQty = grandQty + i?.quantity;
        grandTotal = grandTotal + sNetAmt;

        grossTotal = grossTotal + sGrossAmt;
        discAmtTotal = discAmtTotal + sDiscAmt;
        beforeVatAmtTotal = beforeVatAmtTotal + sNetBeforeVat;
        vatAmtTotal = vatAmtTotal + sVatAmt;
        vatExmptAmtTotal = vatExmptAmtTotal + sVatExmpt;
        // grandTotal = grandTotal + sNetAmt;

        sArr.push(servicePkgObj);
      }
    });

    var mainOrderTypeList = sArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];
    const billingObj = {
      grand_total: grandTotal,
      quantity: grandQty,
      service_type: getUniqueOrderArr?.toString(),

      gross_amt: grossTotal,
      discount_amt: discAmtTotal,
      before_vat_amt: beforeVatAmtTotal,
      vat_amt: vatAmtTotal,
      vat_exempt_amt: vatExmptAmtTotal,
      so_type: watch('patient_type'),

      so_information: {
        net_before_vat: beforeVatAmtTotal,
        tax: vatAmtTotal,
        citizen_vat_exemption: vatExmptAmtTotal,
        net_amount: grandTotal,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: 0,
        // ins obj
        insurance_credit_receivable: 0,
        vat_on_insurance_credit_receivable: 0,
        net_insurance_credit_receivable: 0,
        coInsurance: 0,
        coInsuranceMax: 0,
        citizen_vat_exemption_insurance_credit_receivable: '',
        insurance_id: selectedPatientInsurance?.insurance_id || '',
        policy_id: selectedPatientInsurance?.policy_id || '',
        class_id: selectedPatientInsurance?.class_id || '',
        credit_by_id: '',
        credit_company_id: '',
        credit_id: selectedPatientCredit?.credit_id || '',
      },
      bill_services: sArr,
    };

    return sArr?.length > 0 ? billingObj : null;
  };

  const handleBulkSToSend = () => {
    var bArr = [];
    selectedBulkServices?.map((item) => {
      // var rs =
      //   item?.section === 'Service Order' || item?.section === 'Service Order Item'
      //     ? 'Service Order Item'
      //     : item?.section === 'Invoice' || item?.section === 'Branch Invioce Item'
      //       ? 'Branch Invioce Item'
      //       : '';
      var invQty = item?.inv_qty ? item?.inv_qty : 0;
      var pendingQty = item?.pending_inv_qty ? item?.pending_inv_qty : item?.quantity;

      bArr.push({
        id: singleApptData?.id ? item?.bulk_service_id || item?.id : item?.id,
        service_order_id: item?.service_order_information?.id || item?.service_order_id || '',
        appt_class_id: item?.service_order_information?.appt_class_id || item?.appt_class_id || '',
        net_qty: item?.service_information?.net_qty || item?.net_qty || '',
        reference_id: item?.reference_id || '',
        reference_section: item?.section,
        quantity: item?.quantity + Number(item?.consume_quantity || 0),
        inv_qty: invQty,
        pending_inv_qty: pendingQty,
        appt_service_id: item?.appt_service_id || '',
      });
    });
    // if (singleApptData?.id) {
    //   var concatArr = bArr.concat(deletedBulkItems);
    //   return concatArr?.length > 0 ? concatArr : null;
    // } else {
    //   return bArr?.length > 0 ? bArr : null;
    // }
    return bArr?.length > 0 ? bArr : null;
  };

  const checkBlockTime = () => {
    var s1 = moment(watch('start_time'), 'h:mm A').clone().add(1, 'minutes');
    var e1 = moment(watch('end_time'), 'h:mm A').clone().subtract(1, 'minutes');
    const startTime = moment(s1, 'HH:mm');
    const endTime = moment(e1, 'HH:mm');

    // console.log({
    //   startTime,
    //   endTime,
    // });

    const isBlock = recentStaffBreak?.find((i) => {
      const sTime = moment(i?.start_time, 'HH:mm');
      const eTime = moment(i?.end_time, 'HH:mm');
      // console.log({
      //   s: i?.start_time,
      //   e: i?.end_time,
      //   sTime,
      //   eTime,
      // });
      const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
      const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
      const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
      const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
      // console.log({ isStart, isEnd, isStart1, isEnd1 });
      return isStart || isEnd || isStart1 || isEnd1;
    });
    return isBlock;
  };

  // console.log({ apptStaffRoster });

  const handleAppointment = (data) => {
    const isBlock = checkBlockTime();
    const isRecurringUnAvailable = recurringList?.find((i) => !i?.isAvailable);
    // console.log(isBlock, 'isBlock');

    const s1 = moment(fTime24(apptStaffRoster?.roster?.start_time), 'h:mm A');
    const e1 = moment(fTime24(apptStaffRoster?.roster?.end_time), 'h:mm A');
    // console.log({ apptStaffRoster });

    const s2 = moment(fTime24(data?.start_time), 'h:mm A');
    const e2 = moment(fTime24(data?.end_time), 'h:mm A');
    // console.log({ s1, e1, s2, e2 });
    // const startTimeHours = s2.hours();
    // const startTimeMinutes = s2.minutes();

    // const endTimeHours = e2.hours() === 0 ? 23 : e2.hours();
    // const endTimeMinutes = e2.minutes() === 0 ? 59 : e2.minutes();
    // const isNextDate = endTimeHours * 60 + endTimeMinutes <= startTimeHours * 60 + startTimeMinutes;
    // console.log({ endTimeHours, endTimeMinutes, startTimeHours, startTimeMinutes });

    // var endTime = `${endTimeHours}:${endTimeMinutes}`;
    if (!apptStaffRoster?.roster?.available_status) {
      toast.warn('Practitioner not available.');
    } else if (s2.isBefore(s1) || e1.isBefore(e2)) {
      toast.warn('This time is out of schedule.');
    } else if (isBlock?.reason) {
      toast.warn(isBlock?.reason);
    }
    // else if (isNextDate) {
    //   toast.warn('Midnight appointment not allowed.');
    // }
    else if (patientApptAvailableObj) return setPatientAvailable(true);
    else if (isRecurringUnAvailable) {
      toast.warn('Recurring schedule is unavailable.');
    } else {
      var apptDate = moment(data?.date).format('YYYY-MM-DD');
      var filterDate = moment(new Date(selectedDay)).format('YYYY-MM-DD');
      const date1 = moment(apptDate);
      const date2 = moment(filterDate);
      const consultArr = handleBillingConsultArr();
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
          visit_type: data?.visit_type || '',
          appointment_status: data?.appointment_status?.id || '',
          resource: data?.resource || '',
          appointment_date: moment(data?.date).format('DD-MM-YYYY') || '',
          start_time: fTime24(data?.start_time) || '',
          duration: data?.duration || '',
          end_time: fTime24(data?.end_time) || '',
          service_type: data?.service_type?.id || '',
          appointment_type: data?.appointment_type?.id || '',
          consent_form: '',
          reminder_profile: '',
          staff_id: data?.staff_id?.id || '',
          specialty_id: data?.speciality_id?.id || '',
          sub_specialty_id: subSpValue,
          chief_complaints: cheifComplaintList,
          diagnosis: icdCodeList,
          comment: data?.comment || '',
          visit_id: data?.visit_id || '',
          allow_sms: data?.allow_sms || false,
          request_id: '',
          appointment_unique_id: '',
          charge_consultation: data?.charge_consultation,
          patient_confirmed: data?.patient_confirmed || false,
          consent_form_service: [],
          billing: handleBillingArrToSend(),
          bulk_service: handleBulkSToSend(),
          consultation_billing: consultArr,
          recuring_appointment: recurringObj,
        },
      };
      // console.log({ recentStaffBreak });
      if (singleApptData?.id) {
        dispatch(UpdateAppt(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setNewApt(data?.data);
              if (watch('staff_id')?.allow_multiple_appointments === 0) {
                dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
              }
              if (singlePackageServicesList?.length !== 0 && draft_invoice?.add) {
                if (watch('patient_type') === 'Insurance') setApprovalOpen(true);
                else if (!consultArr) setServiceOrderOpen(true);
                // else if (consultArr?.bill_services?.length > 0) {
                //   setConsultOpen(true);
                // }
                else handleReset();
              } else {
                handleReset();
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
                        id: data?.data?.staff_id,
                      },
                    },
                    prevStartTime: singleApptData?.start_time?.start_time,
                  })
                );
              }
            }
          });
      } else {
        if (tempPatient) {
          var tempObj = {
            iqama_id_no: watch('iqama_id_no') || '',
            name: watch('name') || '',
            phone: watch('phone') || '',
            country_id: watch('country_id')?.value || '',
            visit_type: data?.visit_type || '',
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
            comment: data?.comment || '',
            appointment_unique_id: '',
            patient_confirmed: data?.patient_confirmed || false,
          };
          dispatch(CreateTempAppt(tempObj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setNewApt(data?.data);
                if (watch('staff_id')?.allow_multiple_appointments === 0) {
                  dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
                }
                if (singlePackageServicesList?.length !== 0 && draft_invoice?.add) {
                  if (watch('patient_type') === 'Insurance') setApprovalOpen(true);
                  else if (!consultArr) setServiceOrderOpen(true);
                  // else if (consultArr?.bill_services?.length > 0) {
                  //   setConsultOpen(true);
                  // }
                  else handleReset();
                } else {
                  handleReset();
                }

                if (date1.isSame(date2, 'day') || viewType === 'week') {
                  dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
                }
              }
            });
        } else {
          dispatch(CreateAppt(body.apptObj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setNewApt(data?.data);
                if (watch('staff_id')?.allow_multiple_appointments === 0) {
                  dispatch(handleAptBlockList({ type: 'add', newAptObj: data?.data }));
                }
                if (singlePackageServicesList?.length !== 0 && draft_invoice?.add) {
                  if (watch('patient_type') === 'Insurance') setApprovalOpen(true);
                  else if (!consultArr) setServiceOrderOpen(true);
                  // else if (consultArr?.bill_services?.length > 0) {
                  //   setConsultOpen(true);
                  // }
                  else handleReset();
                } else {
                  handleReset();
                }

                if (date1.isSame(date2, 'day') || viewType === 'week') {
                  dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
                }
              }
            });
        }
      }
    }
  };

  const handleReset = () => {
    dispatch(handleAptFrom(''));
    dispatch(
      handleApptData({
        check: 'reset',
      })
    );
    dispatch(setApptModal(false));
  };

  const pAdvance = watch('patient_id')?.advance_amount;
  const pDue = watch('patient_id')?.due_amount;

  return (
    <>
      <Box sx={detailStyle} component="form" noValidate onSubmit={handleSubmit(handleAppointment)}>
        <Grid container spacing={2} className="section1">
          <Grid item xs={12} md={8}>
            <ApptPatientSearch
              tempPatient={tempPatient}
              control={control}
              setValue={setValue}
              watch={watch}
              isapptEdit={isapptEdit}
            />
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
                label={t('patient_type')}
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
              //aptViewFrom !== 'apptList' ||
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
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              list={apptStatusList}
              getOptionLabel={(option) => option?.name || ''}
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
            <MuiAutoComplete
              name="duration"
              label={t('duration')}
              isRequired={true}
              disableClearable={true}
              disabled={viewOnly}
              list={calSlotObj?.duration?.split(',')}
              isOptionEqualToValue={(option, value) => option === value}
              getOptionLabel={(option) => option || ''}
              changehandler={(newValue) => handleDuration(newValue)}
              control={control}
              rules={{
                required: true,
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
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          {/* 
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="consent_form"
                label={t('consent_form')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <MuiTextField
                name="reminder_profile"
                label={t('reminder_profile')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>*/}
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
          <Grid item xs={12}></Grid>
        </Grid>
        <Divider orientation="vertical" variant="middle" flexItem className="ddStyle" />
        <Grid container spacing={2} className="section2">
          <Grid item xs={12}>
            {(patient_due_balance?.view || patient_advance_balance?.view) && watch('patient_id')?.id && (
              <Box sx={apptPatientStyle}>
                <Typography className="balanceText">{t('patient_balance')}:</Typography>
                <Typography className="balanceText">
                  {pAdvance > pDue ? (
                    <span
                      style={{
                        color: 'green',
                      }}
                    >{`(${fNumber(pAdvance - pDue)})`}</span>
                  ) : (
                    <span
                      style={{
                        color: 'red',
                      }}
                    >
                      {fNumber(pDue - pAdvance)}
                    </span>
                  )}
                </Typography>
              </Box>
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
              // changehandler={(e) => handleChargeConsultation(e.target.checked)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        </Grid>
        {watch('repeat_appt') && <RecurringAppt control={control} watch={watch} />}
        <Box className="footerBtnStyle">
          {singleApptData?.id && !viewOnly && (
            <Button
              variant="outlined"
              color="error"
              type="button"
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
              disabled={btnLoading}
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

      {isCancelAppt && <CancelApptModal open={isCancelAppt} close={() => setCancelAppt(false)} />}
      {isServiceOrderOpen && (
        <MoveToServiceOrderModal
          open={isServiceOrderOpen}
          close={() => setServiceOrderOpen(false)}
          newApt={newApt}
          type={watch('patient_type')}
          reset={handleReset}
        />
      )}
      {/* {isConsultOpen && (
        <MoveToInvoiceModal
          open={isConsultOpen}
          close={() => setConsultOpen(false)}
          newApt={newApt}
          type={watch('patient_type')}
          reset={handleReset}
        />
      )} */}
      {isApprovalOpen && (
        <MoveToApprovalModal
          open={isApprovalOpen}
          close={() => setApprovalOpen(false)}
          type={watch('patient_type')}
          reset={handleReset}
        />
      )}
      {isPatientAvailable && (
        <PatientAvailabilityModal open={isPatientAvailable} close={() => setPatientAvailable(false)} />
      )}
    </>
  );
};

export default ApptDetails;

const pTypeList = ['Cash', 'Insurance', , 'Credit'];

const visitTypeList = ['Standard', 'Followup'];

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
      sx: '100%',
      md: '80%',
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
      sx: '100%',
      md: '15%',
    },
    '.MuiFormControlLabel-root': {
      marginRight: '0px',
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
