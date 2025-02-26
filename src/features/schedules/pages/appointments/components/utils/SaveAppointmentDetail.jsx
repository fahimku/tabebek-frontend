import React, { useState } from 'react';
import { Button, Grid, IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import { PatientSection } from '../../../../styles';
import AddIcon from '@mui/icons-material/Add';
import CreateIcon from '@mui/icons-material/Create';
import {
  AppointmentConsCharges,
  AptInfo,
  CreateAppointment,
  GetCreateAptStaff,
  PatientApptCheck,
  UpdateAppointment,
} from '../../config/AppointmentApi';
import MuiSelect from 'src/components/form/MuiSelect';
import {
  handleAppointmentData,
  handleAptData,
  handleAptList,
  handleAptTimeList,
  handleBillPackageService,
  handleLockServices,
  handlePatientApptAvailability,
  handleStaffDurationList,
  openCreateAppointment,
} from '../../config/AppointmentSlice';
import AppointmentDeleteModal from './blocks/AppointmentDeleteModal';
import { toast } from 'react-toastify';
import {
  getDateFormate,
  getDiscountAmount,
  getFixedAmount,
  getGrossAmount,
  toHoursAndMinutes,
  toSeconds,
} from 'src/constants/helper';
import SearchAptPatient from './SearchAptPatient';
import { TempRandomMrn } from '../../../temporary-appointments/config/TemporaryAptApi';
import { handleOnlineRequestList } from '../../../temporary-appointments/config/TemporaryAptSlice';
import WantToCreateInvoiceModal from './blocks/WantToCreateInvoiceModal';
import WantToGoApprovalModal from './blocks/WantToGoApprovalModal';
import { useEffect } from 'react';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import CancelApptModal from './blocks/CancelApptModal';
import WantToCreateServiceOrderModal from './blocks/WantToCreateServiceOrderModal';
import moment from 'moment';
import IsPatientAvailabilityModal from './blocks/IsPatientAvailabilityModal';

const SaveAppointmentDetail = ({ setIsTempPatient, tempAptData }) => {
  const dispatch = useDispatch();
  const {
    slotObj,
    staffdurationList,
    createAptStaffList,
    staffTimeSlotList,
    singleAppointment,
    singlePackageServicesList,
    icdCodeList,
    cheifComplaintList,
    appointmentData,
    aptFilters,
    subspecialitiesWithIdList,
    aptSpecialitiesList,
    aptUniqueId,
    aptconsentsList,
    selectedBulkServices,
    patientApptAvailableObj,
    singlebillApptUsedList,
    deletedBulkItems,
  } = useSelector((state) => state.AppointmentSlice);
  const { randomCode } = useSelector((state) => state.SharedSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment, draft_invoice } = roleHasPermissionList;

  let isShowPatientType =
    singleAppointment?.patient_file_type === 'Permanent' || appointmentData?.patient_id?.register_type === 'Permanent';

  const [show1, setShow1] = useState();
  const [show2, setShow2] = useState(false);
  const [show3, setShow3] = useState(false);
  const [show4, setShow4] = useState(false);
  const [consultShow, setconsultShow] = useState(false);
  const [newApt, setNewApt] = useState(null);
  const [consultationService, setConsultationService] = useState();

  const [doctor, setDoctor] = useState();
  const [aptType, setAptType] = useState();
  const [aptStatus, setAptStatus] = useState();
  const [startTime, setStartTime] = useState('');
  const [staffDuration, setStaffDuration] = useState('15');
  const [startTimeLoading, setStartTimeLoading] = useState(false);
  const [isHoliday, setIsHoliday] = useState(false);

  const [apptSubSpList, setApptSubSpList] = useState(subspecialitiesWithIdList);

  // useEffect(() => {
  //   handleSpeciality(aptFilters?.speciality_id);
  // }, [aptFilters?.speciality_id]);

  useEffect(() => {
    if (selectedBulkServices?.length > 0) {
      var serDuration = 0;
      selectedBulkServices?.forEach((item) => {
        if (item?.quantity > 0) {
          serDuration +=
            (Number(item?.quantity) *
              toSeconds(item?.service_information?.service_duration || item?.service_duration)) /
            60;
        }
      });
      setStaffDuration(serDuration);
      dispatch(
        handleAppointmentData({
          check: 'duration',
          value: serDuration,
        })
      );
    }
  }, [selectedBulkServices]);
  // console.log(appointmentData);

  var availableBody = {
    start_time: appointmentData?.start_time?.start_time || appointmentData?.start_time,
    end_time: appointmentData?.end_time,
    appointment_id: singleAppointment?.id || '',
    appointment_date: getDateFormate(new Date(appointmentData?.appointment_date)),
    patient_id: appointmentData?.patient_id?.id,
    staff_id: watch("staff_id")?.id || ""
  };
  const isPatientavailed = () => {
    if (appointmentData?.appointment_date && appointmentData?.start_time && appointmentData?.patient_id?.id) {
      dispatch(PatientApptCheck(availableBody));
    }
  };

  const handleDate = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'date',
        value: newValue,
      })
    );
    availableBody.appointment_date = moment(newValue).format('DD-MM-YYYY');
    isPatientavailed();

    dispatch(
      GetCreateAptStaff({
        sub_speciality_id: appointmentData?.sub_specialty_id,
        appointment_date: moment(newValue).format('DD-MM-YYYY'),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setIsHoliday(false);
          const findOne = data?.data?.find((i) => i?.id === appointmentData.staff_id?.id);
          handlePractitioner(findOne || null);
        } else {
          setIsHoliday(true);
        }
      });
  };

  const handleSpeciality = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'spec',
        value: newValue,
      })
    );
    var index = aptSpecialitiesList?.findIndex((i) => i?.id === newValue);
    setApptSubSpList(aptSpecialitiesList[index]?.sub_specialities);
    dispatch(
      handleAppointmentData({
        check: 'subspec',
        value: aptSpecialitiesList[index]?.sub_specialities[0]?.id,
      })
    );
    dispatch(
      GetCreateAptStaff({
        sub_speciality_id: aptSpecialitiesList[index]?.sub_specialities[0]?.id,
        appointment_date: getDateFormate(new Date(appointmentData?.appointment_date)),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setIsHoliday(false);
          handlePractitioner(data?.data[0]);
        } else {
          setIsHoliday(true);
        }
      });
  };

  const handleSubSpeciality = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'subspec',
        value: newValue,
      })
    );

    dispatch(
      GetCreateAptStaff({
        sub_speciality_id: newValue,
        appointment_date: getDateFormate(new Date(appointmentData?.appointment_date)),
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setIsHoliday(false);
          handlePractitioner(data?.data[0]);
        } else {
          setIsHoliday(true);
        }
      });
  };

  const handleTypeOfPatient = (newValue) => {
    var current_date = new Date(appointmentData?.appointment_date).getTime();
    var exp_date = new Date(appointmentData?.patient_id?.expiry_date).getTime();
    if (current_date > exp_date && newValue === 'Insurance') {
      dispatch(
        handleAppointmentData({
          check: 'patientBillType',
          value: 'Cash',
        })
      );
      toast.warn('Insurance expired.');
    } else {
      dispatch(
        handleAppointmentData({
          check: 'patientBillType',
          value: newValue,
        })
      );
    }

    dispatch(
      handleBillPackageService({
        check: 'empty',
        item: consultationService,
      })
    );

    dispatch(
      handleAppointmentData({
        check: 'chargeConsultation',
        value: false,
      })
    );
  };

  const handleVisitType = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'visitType',
        value: newValue,
      })
    );
  };

  const handlePractitioner = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'doctor',
        value: newValue,
      })
    );

    dispatch(
      handleAptTimeList({
        doctor: newValue,
      })
    );
    dispatch(
      handleStaffDurationList({
        newValue: staffTimeSlotList[0],
      })
    );

    dispatch(
      handleAppointmentData({
        check: 'startTime',
        value: '',
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'duration',
        value: '',
      })
    );

    dispatch(
      handleBillPackageService({
        check: 'remove',
        item: null,
      })
    );
    dispatch(
      handleBillPackageService({
        check: 'empty',
      })
    );
  };

  const handleStartTime = (newValue) => {
    dispatch(
      handleStaffDurationList({
        newValue,
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'startTime',
        value: newValue,
      })
    );
    availableBody.start_time = newValue?.start_time;
    isPatientavailed();
    dispatch(
      handleAppointmentData({
        check: 'duration',
        value: staffdurationList[0],
      })
    );
  };

  const handleChargeConsultation = (newValue) => {
    if (newValue) {
      dispatch(AppointmentConsCharges(appointmentData?.staff_id?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handleAppointmentData({
                check: 'chargeConsultation',
                value: newValue,
              })
            );
            setConsultationService(data?.data);
            dispatch(
              handleBillPackageService({
                check: 'addService',
                item: data?.data,
              })
            );
          }
        });
      dispatch(
        handleAppointmentData({
          check: 'serviceType',
          value: 'Consultation',
        })
      );
    } else {
      dispatch(
        handleBillPackageService({
          check: 'removeConst',
        })
      );
      dispatch(
        handleAppointmentData({
          check: 'chargeConsultation',
          value: newValue,
        })
      );
    }
  };

  const handleBillingArrToSend = () => {
    var sArr = [];
    var grandQty = 0;
    var grandTotal = 0;
    singlePackageServicesList?.map((i) => {
      if (i?.service_type !== 'Consultation') {
        var taxCountryId = i?.tax_information?.exclude_nationality
          ?.split(',')
          ?.find((x) => x == appointmentData?.patient_id?.country_id);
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
          allow_bulk: i?.quantity <= 1 ? false : i?.inventory_setting_information?.allow_bulk || false,
        };
        if (i?.type === 'Service') {
          servicePkgObj.service_type = i?.service_type;
          grandQty += i?.quantity;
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
              ?.find((x) => x == appointmentData?.patient_id?.country_id);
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
      grand_total: grandTotal,
      quantity: grandQty,
      service_type: getUniqueOrderArr?.toString(),
      bill_services: sArr,
    };

    return sArr?.length > 0 ? billingObj : null;
  };

  const handleBillingConsultArr = () => {
    var sArr = [];
    var grandQty = 0;
    var grandTotal = 0;
    singlePackageServicesList?.map((i) => {
      if (i?.service_type === 'Consultation') {
        var taxCountryId = i?.tax_information?.exclude_nationality
          ?.split(',')
          ?.find((x) => x == appointmentData?.patient_id?.country_id);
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
        };
        servicePkgObj.service_type = i?.service_type;
        grandQty += i?.quantity;
        grandTotal += sNetAmt;
        sArr.push(servicePkgObj);
      }
    });

    var mainOrderTypeList = sArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];
    const billingObj = {
      grand_total: grandTotal,
      quantity: grandQty,
      service_type: getUniqueOrderArr?.toString(),
      bill_services: sArr,
    };

    return sArr?.length > 0 ? billingObj : null;
  };

  const handleAllowSMS = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'allowSms',
        value: newValue,
      })
    );
  };

  const handlePatientConfirm = (newValue) => {
    dispatch(
      handleAppointmentData({
        check: 'patientConfirm',
        value: newValue,
      })
    );
  };

  const handleBulkSToSend = () => {
    var bArr = [];
    selectedBulkServices?.map((item) => {
      var rs =
        item?.section === 'Service Order' || item?.section === 'Service Order Item'
          ? 'Service Order Item'
          : item?.section === 'Invoice' || item?.section === 'Branch Invioce Item'
            ? 'Branch Invioce Item'
            : '';

      bArr.push({
        service_order_id: item?.service_order_information?.id || item?.service_order_id,
        appt_class_id: item?.service_order_information?.appt_class_id || item?.appt_class_id,
        net_qty: item?.service_information?.net_qty || item?.net_qty,
        reference_id: item?.reference_id,
        reference_section: rs,
        quantity: item?.quantity + Number(item?.consume_quantity || 0),
      });
    });
    // var deletedArr = findRem();
    if (singleAppointment?.id) {
      var concatArr = bArr.concat(deletedBulkItems);
      return concatArr?.length > 0 ? concatArr : null;
    } else {
      return bArr?.length > 0 ? bArr : null;
    }
  };

  // console.log(selectedBulkServices, '123');

  const handleAppointment = async () => {
    if (!appointmentData?.sub_specialty_id) return toast.warn('Please select sub speciality.');
    else if (!appointmentData?.patient_id?.id) return toast.warn('Please select patient.');
    else if (!appointmentData?.start_time?.start_time || !appointmentData?.duration)
      return toast.warn('Please select time and duration.');
    else if (patientApptAvailableObj) return setShow4(true);
    else if (!appointmentData.service_type) return toast.warn('Please select service type.');
    else {
      const data1 = { ...appointmentData };

      // if (selectedBulkServices?.length > 0) {
      //   const isDur = staffdurationList?.find((i) => i?.toString() === appointmentData?.duration?.toString());
      //   if (!isDur) return alert(`Your duration '${appointmentData?.duration}' is not available in list.`);
      // }
      const consultArr = handleBillingConsultArr();

      data1.duration = appointmentData?.duration;
      data1.start_time = appointmentData?.start_time?.start_time
        ? appointmentData?.start_time?.start_time
        : appointmentData?.start_time;
      data1.staff_id = appointmentData?.staff_id?.id;
      data1.comment = appointmentData?.comment || '';
      data1.reminder_profile = appointmentData?.reminder_profile || '';
      data1.consent_form = appointmentData?.consent_form || '';
      data1.appointment_date = getDateFormate(new Date(appointmentData?.appointment_date));

      data1.diagnosis = icdCodeList;
      data1.chief_complaints = cheifComplaintList;
      data1.billing = handleBillingArrToSend();
      data1.bulk_service = handleBulkSToSend();
      data1.visit_id = singleAppointment?.visit_id || '';
      data1.request_id = tempAptData?.id || '';
      data1.appointment_unique_id = aptUniqueId;
      data1.consent_form_service = aptconsentsList;
      data1.consultation_billing = consultArr;
      data1.allow_sms = appointmentData?.allow_sms ? 1 : 0;
      data1.patient_confirmed = appointmentData?.patient_confirmed;

      const body = {
        id: singleAppointment?.id,
        appointmentObj: data1,
      };
      var apptDate = moment(new Date(appointmentData?.appointment_date)).format('YYYY-MM-DD');
      var filterDate = moment(aptFilters?.date).format('YYYY-MM-DD');

      const date1 = moment(apptDate);
      const date2 = moment(filterDate);

      // console.log({ body });
      if (singleAppointment?.id) {
        dispatch(UpdateAppointment(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setNewApt(data?.data);
              if (singlePackageServicesList?.length !== 0 && draft_invoice?.add) {
                if (appointmentData.patient_type === 'Insurance') setShow3(true);
                else if (!consultArr) setShow2(true);
                else if (consultArr?.bill_services?.length > 0) {
                  setconsultShow(true);
                } else reset();
              } else {
                reset();
              }
              if (date1.isSame(date2, 'day')) {
                dispatch(
                  handleAptList({
                    type: 'addUpdate',
                    newAptObj: data?.data,
                    prevStartTime: singleAppointment?.start_time?.start_time,
                  })
                );
                dispatch(
                  handleAptData({
                    check: '1',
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
                    prevStartTime: singleAppointment?.start_time?.start_time,
                  })
                );
                dispatch(
                  handleAptData({
                    check: '1',
                  })
                );
              }
            }
          });
      } else {
        data1.appointment_id = randomCode;
        dispatch(CreateAppointment(body.appointmentObj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setNewApt(data?.data);
              if (singlePackageServicesList?.length !== 0 && draft_invoice?.add) {
                if (appointmentData.patient_type === 'Insurance') setShow3(true);
                else if (!consultArr) setShow2(true);
                else if (consultArr?.bill_services?.length > 0) {
                  setconsultShow(true);
                } else reset();
              } else {
                reset();
              }

              if (filterDate === apptDate) {
                dispatch(handleAptList({ type: 'addUpdate', newAptObj: data?.data }));
                dispatch(
                  handleAptData({
                    check: '1',
                  })
                );
              }
              if (tempAptData?.id) {
                dispatch(
                  handleOnlineRequestList({
                    id: tempAptData?.id,
                    status: 'Approved',
                    type: 'update',
                  })
                );
              }
            }
          });
      }
    }
  };

  const reset = () => {
    dispatch(
      handleBillPackageService({
        check: 'empty',
      })
    );
    dispatch(handlePatientApptAvailability());
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
    dispatch(handleLockServices());
    dispatch(openCreateAppointment(false));
  };

  let plusButton;
  if (singleAppointment?.id) {
    plusButton = <></>;
  } else {
    plusButton = (
      <IconButton
        className="addPatient"
        onClick={() => {
          dispatch(TempRandomMrn('tem_patient_mrn'));
          setIsTempPatient(true);
        }}
      >
        <AddIcon />
      </IconButton>
    );
  }

  // let patientTypeContent;
  // if (singleAppointment?.id) {
  //   if (singleAppointment?.patient_file_type === 'Permanent') {
  //     patientTypeContent = (
  //       <>
  //         <MuiSelect
  //           label={t('patient_type')}
  //           name="patient_type"
  //           defaultValue={appointmentData?.patient_id?.bill_type}
  //           value={appointmentData.patient_type}
  //           changeHandler={(newValue) => handleTypeOfPatient(newValue)}
  //         >
  //           {patientTypeList.map((item) => (
  //             <MenuItem value={item}>{item}</MenuItem>
  //           ))}
  //         </MuiSelect>
  //       </>
  //     );
  //   } else {
  //     patientTypeContent = (
  //       <>
  //         <MuiTextField
  //           label={t('patient_type')}
  //           name="patient_type"
  //           inputValue={appointmentData.patient_type}
  //           disabled={true}
  //         />
  //       </>
  //     );
  //   }
  // } else {
  //   if (appointmentData?.patient_id?.register_type === 'Permanent') {
  //     patientTypeContent = (
  //       <>
  //         <MuiSelect
  //           label={t('patient_type')}
  //           name="patient_type"
  //           defaultValue={appointmentData?.patient_id?.bill_type}
  //           value={appointmentData.patient_type}
  //           changeHandler={(newValue) => handleTypeOfPatient(newValue)}
  //         >
  //           {patientTypeList.map((item) => (
  //             <MenuItem value={item}>{item}</MenuItem>
  //           ))}
  //         </MuiSelect>
  //       </>
  //     );
  //   } else {
  //     patientTypeContent = (
  //       <>
  //         <MuiTextField
  //           label={t('patient_type')}
  //           name="patient_type"
  //           inputValue={appointmentData.patient_type}
  //           disabled={true}
  //         />
  //       </>
  //     );
  //   }
  // }

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12} md={2}>
          <MuiTextField label={t('ID')} inputValue={appointmentData?.appointment_id || randomCode} disabled={true} />
        </Grid>
        <Grid item xs={12} md={2}>
          {slotObj?.holiday_information === null ? (
            <MuiDatePicker
              label={t('date')}
              value={appointmentData?.appointment_date}
              ispast={singleAppointment?.id ? false : true}
              // readOnly={singleAppointment?.id ? true : false}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleDate(newValue)}
            />
          ) : (
            slotObj?.holiday_information?.description
          )}
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            label={t('Speciality')}
            name="speciality_id"
            defaultValue={aptFilters?.speciality_id}
            value={appointmentData?.specialty_id || aptFilters?.speciality_id}
            changeHandler={(newValue) => handleSpeciality(newValue)}
          >
            {aptSpecialitiesList?.map((item) => (
              <MenuItem value={item?.id}>{item?.speciality_name}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            label={t('Sub Specialty')}
            name="sub_specialty_id"
            defaultValue={aptFilters?.sub_speciality_id}
            value={appointmentData?.sub_specialty_id || aptFilters?.sub_speciality_id}
            changeHandler={(newValue) => handleSubSpeciality(newValue)}
          >
            {apptSubSpList.map((item) => (
              <MenuItem value={item?.id}>{item?.name}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={8}>
          {singleAppointment?.id ? (
            <MuiTextField label={t('patient_name')} inputValue={appointmentData?.patient_id?.name} disabled={true} />
          ) : (
            <SearchAptPatient consultationService={consultationService} />
          )}
        </Grid>
        <PatientSection item xs={12} md={4}>
          {plusButton}
          <IconButton
            className="addPatient"
            onClick={() => {
              if (appointmentData?.patient_id?.id) {
                window.open(`/patient/update/${appointmentData?.patient_id?.id}`, '_blank');
              } else {
                toast.warn('please select patient first');
              }
            }}
          >
            <CreateIcon />
          </IconButton>
          <Typography className="balanceText">balance:</Typography>
          <Typography className="balanceText">
            <span
              className={
                !appointmentData?.patient_id?.pat_balamount?.debit
                  ? 'value1'
                  : !appointmentData?.patient_id?.pat_balamount?.credit
                    ? 'value2'
                    : ''
              }
            >
              {appointmentData?.patient_id?.pat_balamount?.balance || 0}
            </span>
            {/* {appointmentData?.patient_id?.advance_balance !== 0 && (
              <span className="value1">{getFixedAmount(appointmentData?.patient_id?.advance_balance) || 0}</span>
            )}
            {appointmentData?.patient_id?.due_balance !== 0 && (
              <span className="value2">{`(${getFixedAmount(appointmentData?.patient_id?.due_balance) || 0})`}</span>
            )} */}
          </Typography>
        </PatientSection>
        <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('patient_mrn')}
            name="patient_mrn"
            inputValue={appointmentData?.patient_id?.patient_mrn}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          {isShowPatientType && singlePackageServicesList?.length === 0 ? (
            <MuiSelect
              label={t('patient_type')}
              name="patient_type"
              defaultValue={appointmentData?.patient_id?.bill_type}
              value={appointmentData.patient_type}
              changeHandler={(newValue) => handleTypeOfPatient(newValue)}
            >
              {patientTypeList.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          ) : (
            <MuiTextField
              label={t('patient_type')}
              name="patient_type"
              inputValue={appointmentData.patient_type}
              disabled={true}
            />
          )}
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            label={t('visit_type')}
            name="visit_type"
            value={appointmentData.visit_type}
            changeHandler={(newValue) => handleVisitType(newValue)}
          >
            {visitTypeList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('practitioner')}
            name="staff_id"
            disableClearable={true}
            list={createAptStaffList}
            getOptionLabel={(option) => option?.name}
            inputValue={doctor || appointmentData?.staff_id?.name || createAptStaffList[0]?.name}
            onInputChange={(newValue) => setDoctor(newValue)}
            value={appointmentData?.staff_id}
            changehandler={(newValue) => handlePractitioner(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('appointment_type')}
            name="appointment_type"
            disableClearable={true}
            placeholder="select appointment type"
            defaultValue={appointmentTypeList[0]}
            list={appointmentTypeList}
            getOptionLabel={(option) => option || appointmentTypeList[0]}
            inputValue={aptType || appointmentData?.appointment_type}
            onInputChange={(newValue) => setAptType(newValue)}
            value={appointmentData?.appointment_type}
            changehandler={(newValue) =>
              dispatch(
                handleAppointmentData({
                  check: 'aptType',
                  value: newValue,
                })
              )
            }
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('appointment_status')}
            name="appointment_status"
            disabled={appointment?.appointment_status?.add}
            disableClearable={true}
            // defaultValue={appointmentStatusList[0]}
            getOptionDisabled={(option) =>
              option === 'Cancelled' && (singleAppointment?.transaction_status || !singleAppointment?.id)
            }
            list={appointmentStatusList}
            getOptionLabel={(option) => option}
            inputValue={aptStatus || appointmentData?.appointment_status}
            onInputChange={(newValue) => setAptStatus(newValue)}
            value={appointmentData?.appointment_status}
            changehandler={(newValue) =>
              dispatch(
                handleAppointmentData({
                  check: 'aptStatus',
                  value: newValue,
                })
              )
            }
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('Start Time')}
            name="start_time"
            disableClearable={true}
            loading={startTimeLoading}
            list={staffTimeSlotList || []}
            isOptionEqualToValue={(option, value) => option?.start_time === value?.start_time}
            getOptionLabel={(option) => option?.start_time || appointmentData?.start_time || ''}
            getOptionDisabled={(option) => option?.status}
            inputValue={startTime || ''}
            onInputChange={(newValue) => setStartTime(newValue)}
            value={appointmentData?.start_time || null}
            changehandler={(newValue) => handleStartTime(newValue)}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('duration')}
            name="duration"
            disableClearable={true}
            list={staffdurationList || []}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || ''}
            inputValue={staffDuration || ''}
            onInputChange={(newValue) => setStaffDuration(newValue)}
            value={appointmentData?.duration || ''}
            changehandler={(newValue) => {
              dispatch(
                handleAppointmentData({
                  check: 'duration',
                  value: newValue,
                })
              );
              var t1 = toSeconds(appointmentData.start_time?.start_time);
              var d1 = Number(newValue || 0) * 60;
              availableBody.end_time = toHoursAndMinutes(t1 + d1);
              isPatientavailed();
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('End Time')}
            name="end_time"
            inputValue={appointmentData?.end_time?.slice(0, 5)}
            disabled={true}
          />
        </Grid>
        <Grid item xs={12} md={4} display="none">
          <MuiTextField
            label={t('resource')}
            name="resource"
          // inputValue={appointmentData?.resource}
          // changehandler={(newValue) =>
          //   dispatch(
          //     handleAppointmentData({
          //       check: 'resource',
          //       value: newValue,
          //     })
          //   )
          // }
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            label={t('Service Type')}
            name="service_type"
            value={appointmentData?.service_type || ''}
            changeHandler={(newValue) =>
              dispatch(
                handleAppointmentData({
                  check: 'serviceType',
                  value: newValue,
                })
              )
            }
          >
            <MenuItem value="">Choose</MenuItem>
            {serviceTypeList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        {/* <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('consent_form')}
            name="consent_form"
            inputValue={appointmentData?.consent_form}
            changehandler={(newValue) =>
              dispatch(
                handleAppointmentData({
                  check: 'consentForm',
                  value: newValue,
                })
              )
            }
          />
        </Grid> */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          {appointmentData?.visit_type === 'Followup' ? null : (
            <MuiCheckBox
              label={t('charge_consultation')}
              name="charge_consultation"
              disabled={!appointmentData?.patient_id?.id || singleAppointment?.charge_consultation}
              value={appointmentData?.charge_consultation}
              changehandler={(newValue) => handleChargeConsultation(newValue)}
            />
          )}
          {/* {singlePackageServicesList?.length !== 0 && appointmentData?.duration !== '' && !isHoliday ? (
            <sub>
              <CreateInvoiceChip label={t('create invoice')} onClick={() => handleQuickCreateInvoice()} />
            </sub>
          ) : null} */}

          <MuiCheckBox
            name="allow_sms"
            label={t('Allow SMS')}
            disabled={!Number(appointmentData?.patient_id?.allow_sms)}
            value={appointmentData?.allow_sms}
            changehandler={(newValue) => handleAllowSMS(newValue)}
          />
        </Grid>
        {/* <Grid item xs={12} md={4}>
          <MuiTextField
            label={t('reminder_profile')}
            name="reminder_profile"
            inputValue={appointmentData?.reminder_profile}
            changehandler={(newValue) =>
              dispatch(
                handleAppointmentData({
                  check: 'reminderProfile',
                  value: newValue,
                })
              )
            }
          />
        </Grid> */}
        <Grid
          item
          xs={12}
          md={4}
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <MuiCheckBox
            name="patient_confirmed"
            label={t('Patient Confirmed')}
            value={appointmentData?.patient_confirmed}
            changehandler={(newValue) => handlePatientConfirm(newValue)}
          />
        </Grid>
        {/* <Grid item xs={12} md={2}>
        </Grid> */}
        <Grid item xs={12} align="right">
          <MuiTextField
            label={t('Notes')}
            name="comment"
            multiline={true}
            rows={2}
            inputValue={appointmentData?.comment}
            changehandler={(newValue) =>
              dispatch(
                handleAppointmentData({
                  check: 'comment',
                  value: newValue,
                })
              )
            }
          />
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'end',
          }}
        >
          {/* {singleAppointment?.id && !singleAppointment?.transaction_status && (
            <MuiSubmitBtn
              variant="outlined"
              type="button"
              width="6rem"
              height="2.2rem"
              text={t('delete')}
              onClick={() => setShow1(true)}
            />
          )} */}
          {singleAppointment?.id && (
            <Button variant="outlined" color="error" type="button" height="2.2rem" onClick={() => setShow1(true)}>
              Cancel
            </Button>
          )}
          <MuiSubmitBtn
            width="6rem"
            height="2.2rem"
            disabled={isHoliday}
            text={t(singleAppointment?.id ? 'update' : 'save')}
            onClick={() => handleAppointment()}
          />
          {/* <MuiSubmitBtn type="button" text="reset" /> */}
        </Grid>
      </Grid>
      {/* Modal */}
      {/* {show1 && <AppointmentDeleteModal open={show1} close={() => setShow1(false)} />} */}
      {show1 && <CancelApptModal open={show1} close={() => setShow1(false)} />}
      {show2 && (
        <WantToCreateServiceOrderModal
          open={show2}
          close={() => setShow2(false)}
          newApt={newApt}
          type={appointmentData.patient_type}
          reset={reset}
        />
      )}
      {consultShow && (
        <WantToCreateInvoiceModal
          open={consultShow}
          close={() => setconsultShow(false)}
          newApt={newApt}
          type={appointmentData.patient_type}
          reset={reset}
        />
      )}
      {show3 && (
        <WantToGoApprovalModal
          open={show3}
          close={() => setShow3(false)}
          type={appointmentData.patient_type}
          reset={reset}
        />
      )}
      {show4 && <IsPatientAvailabilityModal open={show4} close={() => setShow4(false)} />}
    </>
  );
};

export default SaveAppointmentDetail;

const patientTypeList = ['Cash'];
// 'Insurance',, 'Credit'
const serviceTypeList = [
  'Consultation',
  'Free Consultation',
  'Treatment',
  'Free Treatment',
  'Functional',
  'Home care',
  'Yoga',
  'Pilates',
  'Splint',
];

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

// const closeIcon = {
//   position: 'absolute',
//   right: '0',
//   top: '3.8rem',
//   border: '1px solid',
//   borderRadius: '50%',
//   fontSize: '19px',
//   color: (t) => t.palette.primary.main,
// };
// var arr = [];
// subspecialitiesWithIdList?.map((item) => {
//   arr.push({
//     id: item?.id,
//     name: item?.name,
//   });
// });

// const docBody = {
//   date: getDateFormate(newValue) || getDateFormate(getToday()),
//   sub_speciality_id: arr,
//   speciality_id: aptFilters?.speciality_id,
//   start_time: appointmentData?.start_time?.start_time,
// };

// dispatch(GetPractitioner(docBody))
//   .unwrap()
//   .then(({ data }) => {
//     if (data?.success) {
//       setIsHoliday(false);
//       dispatch(
//         GetStaffTimeSlot({
//           date: getDateFormate(newValue),
//           staff_id: data?.data[0]?.doctorInfo[0],
//         })
//       )
//         .unwrap()
//         .then(({ data: { data } }) => {
//           data?.map((item) => {
//             if (`${item?.start_time}:00` === newValue?.start_time && item?.status) {
//               dispatch(handleStaffDurationList(item?.duration_endtime));
//               dispatch(
//                 handleAppointmentData({
//                   check: 'startTime',
//                   value: item,
//                 })
//               );
//               dispatch(
//                 handleAppointmentData({
//                   check: 'duration',
//                   value: item?.duration_endtime[1],
//                 })
//               );
//             }
//           });
//         });
//     } else {
//       setIsHoliday(true);
//     }
//   });

// if (appointmentData?.sub_specialty_id) {
//   if (appointmentData?.patient_id?.id) {
//     if (appointmentData?.start_time || appointmentData?.duration) {
//       dispatch(CreateAppointment(body.appointmentObj))
//         .unwrap()
//         .then(({ data }) => {
//           if (data?.success) {
//             setNewApt(data?.data);
//             if (singlePackageServicesList?.length !== 0 && draft_invoice?.add) {
//               if (appointmentData.patient_type === 'Insurance') setShow3(true);
//               else setShow2(true);
//             } else {
//               reset();
//             }
//             dispatch(handleAptList({ type: 'addUpdate', newList: data?.data }));
//             if (tempAptData?.id) {
//               dispatch(
//                 handleOnlineRequestList({
//                   id: tempAptData?.id,
//                   status: 'Approved',
//                   type: 'update',
//                 })
//               );
//             }
//           }
//         });
//     } else {
//       toast.warn('Please select time and duration.');
//     }
//   } else {
//     toast.warn('Please select patient.');
//   }
// } else {
//   toast.warn('Please select sub speciality.');
// }

{
  /* just for now opr wala sahi h */
}
{
  /* <Grid item xs={12} md={4}>
          {appointmentData?.visit_type === 'Followup' ? null : (
            <MuiCheckBox
              label={t('charge_consultation')}
              name="charge_consultation"
              disabled={appointmentData?.patient_id?.id ? false : true}
              value={appointmentData?.charge_consultation}
              changehandler={(newValue) => handleChargeConsultation(newValue)}
            />
          )}
        </Grid> */
}
{
  /* {singlePackageServicesList?.length !== 0 && appointmentData?.duration !== '' && !isHoliday ? (
          <Grid item xs={12} md={4}>
            <sub>
              <CreateInvoiceChip label={t('create invoice')} onClick={() => handleQuickCreateInvoice()} />
            </sub>
          </Grid>
        ) : null} */
}
