import React, { useEffect, useRef, useState } from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { Box, Grid, MenuItem } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import {
  AddBulkAppointment,
  BulkNumber,
  CheckAvailability,
  GetApptServiceTypeBulk,
  GetApptStatusBulk,
  GetBulkBusinessUnit,
  GetCreateBulkAppointment,
} from '../../config/BulkAppointmentApi';
import {
  handleAvailability,
  handleBulkTimeList,
  handleMainDoctorRoster,
  handleSpSubspDocList,
  handleTableChange,
  handleWeekDays,
} from '../../config/BulkAppointmentSlice';
import { toast } from 'react-toastify';
import { getDateFormate, getToday, toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import BulkDoubleCheck from '../../components/BulkDoubleCheck';
import BulkAvailabilityTable from '../../components/BulkAvailabilityTable';
import { isInvoiceType } from 'src/features/billing/utils/UpdateCashInvoice';
import {
  CalendarSpStaff,
  CalendarStaff,
  CalendarStaffBluk,
} from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import moment from 'moment';
import CustomTimePicker from 'src/components/ui/CustomTimePicker';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { boxWrapper, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { useLocation, useNavigate } from 'react-router-dom';
import { GetAptTypes } from 'src/patient-portal/features/appointments/config/PatientAptApi';
import { GetApptType } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';
import { CheckBulkDate } from '../../utils';

const isFloat = (n) => Number(n) === n && n % 1 !== 0;

const CreateBulkAppointments = () => {
  const dispatch = useDispatch();
  const { state } = useLocation();
  const navigate = useNavigate();
  const createSelectedItem = state?.createSelectedItem;

  const { control, setValue, watch, reset, getValues } = useForm({
    defaultValues: {
      business_unit: null,
      speciality_id: null,
      sub_specialty_id: null,
      staff_id: null,
      date: getToday(),
      session_per_day: 1,
      session_interval: 'Day',
      duration: '',
      start_time: '',
      expiry_date: null,
      appointment_type: '',
      primary_doctor: '',
    },
  });
  const {
    singlePendingBulk,

    weekDaysList,
    availabilityList,
    bulkBUList,
    apptServiceTypeListBulk,

    bulkSubSpecialityList,
    bulkDoctorList,
    apptStatusListBulk,
  } = useSelector((state) => state.BulkAppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { apptTypeList } = useSelector((state) => state.AddUpdateApptSlice);

  const newApptFetch = useRef();

  const { calSlotObj, calendarStaffList, calendarSpList } = useSelector((state) => state.ApptCalendarSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const settings = logedinBusinessunitList[0]?.setting;
  const idsStatusArray = logedinBusinessunitList[0]?.allow_appointment_status?.split(',')?.map(Number);
  const filteredStatusArray = apptStatusListBulk.filter((item) => idsStatusArray?.includes(item?.id));

  const idServiceArray = logedinBusinessunitList[0]?.allow_service_type?.split(',')?.map(Number);
  const filteredServiceArray = apptServiceTypeListBulk?.filter((item) => idServiceArray?.includes(item?.id));

  const viewOnly = false;

  const maxExpiryDate = new Date(
    Math.max(
      ...availabilityList.map((element) => {
        return new Date(element?.date);
      })
    )
  );

  const [isConfirm, setIsConfirm] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [durationList, setDurationList] = useState([]);
  const [aptData, setAptData] = useState();
  const [startTimeReset, setStartTimeReset] = useState(false);
  const [highestDate, setHighestDate] = useState(null);

  const numberOfSessionsList = Array.from(
    { length: createSelectedItem?.quantity >= 5 ? createSelectedItem?.quantity : 5 },
    (_, i) => i + 1
  );
  // console.log(aptData);

  const handleBulkNumber = (buID) => {
    const body = {
      start_date: '01-01-2024',
      end_date: getToday(),
      business_unit_id: buID,
    };
    dispatch(BulkNumber(body));
  };

  const handleDurationList = (selectedDuration) => {
    let arr = [];
    for (var i = 0; i <= selectedDuration; i++) {
      if (i % 15 == 0) {
        if (i === 0) {
          arr.push(15);
        } else {
          let newDuration = parseInt(selectedDuration) / i;
          let newQty = (Number(singlePendingBulk?.quantity) - Number(singlePendingBulk?.credit_note_qty)) * newDuration;
          if (i !== 15 && !isFloat(newQty)) {
            arr.push(i);
          }
        }
      }
    }
    setDurationList(arr);
  };

  const handleBulkBU = (newValue) => {
    const body = {
      business_unit_id: newValue?.id,
    };
    dispatch(CalendarStaffBluk(body))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          const index = data?.data?.findIndex((i) => i?.id === singlePendingBulk?.staff_information?.id);
          setValue('staff_id', data?.data[index] || data?.data[0]);
          setStartTimeReset(true);
          dispatch(
            CalendarSpStaff({
              date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
              practitioner_id: data?.data[index]?.id || data?.data[0]?.id,
              allow_multiple_appointments: data?.data[index]?.allow_multiple_appointments,
              business_unit_id: newValue?.id || '',
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(handleMainDoctorRoster(data?.data));
                dispatch(
                  handleSpSubspDocList({
                    spId: singlePendingBulk?.speciality_information?.id,
                    subSpId: singlePendingBulk?.sub_speciality_information?.id,
                  })
                );
                setValue('speciality_id', data?.data[0] || '');
                setValue('date', getToday());

                setValue(
                  'name',
                  `${singlePendingBulk?.patient_information?.first_name || ''} ${singlePendingBulk?.patient_information?.middle_name || ''} ${
                    singlePendingBulk?.patient_information?.family_name || ''
                  }`
                );

                setValue(
                  'duration',
                  moment.duration(singlePendingBulk?.service_information?.service_duration).asMinutes().toString()
                );

                setValue('patient_mrn', singlePendingBulk?.patient_information?.patient_mrn);
                setValue('patient_type', isInvoiceType(singlePendingBulk?.bill_type));

                setValue('visit_type', 'Standard'); // static
                setValue('session_per_day', singlePendingBulk?.no_of_session);
                setStartTimeReset(false);
                // setValue('start_time', moment(data?.roster_info?.roster?.start_time, 'HH:mm:ss').format('hh:mm A'));
              }
            });
        }
      });

    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
  };

  const handleBulkDate = (newValue) => {
    setValue('date', newValue);
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );

    // =======
    dispatch(
      CalendarSpStaff({
        date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
        practitioner_id: watch('staff_id')?.id,
        allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data, success }) => {
        if (success) setValue('speciality_id', data.data[0] || '');
      });
  };

  const handleDuration = (newValue) => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );

    setValue('duration', newValue);
    var durationMinutes = watch('duration');
    var startTime = moment(watch('start_time'), 'h:mm A');
    var endTime = startTime.clone().add(durationMinutes, 'minutes');
    var endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };

  const handleSessionInterval = (newValue) => {
    dispatch(
      handleAvailability({
        check: 'empty',
      })
    );
    if (newValue === 'Day') {
      weekDaysList?.map((item) => {
        dispatch(
          handleWeekDays({
            selected: item?.day,
            newValue: false,
          })
        );
      });
    } else if (newValue === 'Week') {
      weekDaysList?.map((item) => {
        dispatch(
          handleWeekDays({
            selected: item?.day,
            newValue: true,
          })
        );
      });
    }
  };

  const handleCheckAvailability = () => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );
    var arr = [];
    weekDaysList?.forEach((item) => {
      if (item?.status === true) arr.push(item?.day);
    });
    let newDuration = parseInt(singlePendingBulk?.service_duration) / parseInt(watch('duration'));
    let newQty = (Number(singlePendingBulk?.quantity) - Number(singlePendingBulk?.credit_note_qty)) * newDuration;

    const body = {
      business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
      session_per_day: watch('session_per_day') || 1,
      session_interval: watch('session_interval'),
      daysValues: arr,
      start_date: getDateFormate(new Date(watch('date'))) || getDateFormate(getToday()),
      end_date: '',
      // quantity: newQty,
      quantity: singlePendingBulk?.unallocate_qty,
      no_of_session: singlePendingBulk?.no_of_session,
      duration: watch('duration'),
      // start_time: watch('start_time')?.start_time,
      start_time: watch('start_time'),
      staff_id: watch('staff_id')?.id ? watch('staff_id')?.id : bulkDoctorList[0]?.id,
      sub_specialty_id: watch('sub_specialty_id')?.id || bulkSubSpecialityList[0]?.id,
    };
    // if (watch('start_time')?.start_time && watch('session_per_day') && watch('session_interval')) {

    if (
      watch('date') &&
      watch('start_time') &&
      watch('session_interval') &&
      watch('duration') &&
      watch('service_type')
    ) {
      dispatch(CheckAvailability(body))
        .unwrap()
        .then(({ data: { data: checkAvlData, success } }) => {
          if (!success) {
            return false;
          }
          dispatch(
            handleTableChange({
              check: 'newList',
              newValue: {
                startTime: watch('start_time'),
                endTime: watch('end_time'),
                duration: watch('duration'),
                doctor: watch('staff_id'),
                speciality: watch('speciality_id'),
                data: checkAvlData,
                specialityList: calendarSpList.filter((v, i) => {
                  return i !== 0;
                }),
              },
            })
          );
        });
    } else {
      toast.warning('please select all fields...!');
    }
  };

  const handleSaveBulk = () => {
    // if (!watch('expiry_date')) {
    //   return toast.warn('Please set expire date');
    // }
    if (availabilityList.length === 0) {
      return toast.warn('Please check the availability');
    } else if (availabilityList.length > 0 && availabilityList.some((item) => item.status === 'UnAvailable')) {
      return toast.warn('Please check the availability and set it.');
    }
    // Step 4: Extract only the `date` values
    const dateMoments = availabilityList.map((item) => moment(item?.date));
    //Step 5: Get the maximum date from array
    const maxArrayDate = moment.max(dateMoments);

    if (maxArrayDate?.isAfter(highestDate?.date)) {
      return toast.warn(
        `You cannot create an appointment beyond ${highestDate?.title}: ${highestDate?.date?.format('DD-MM-YYYY')}`
      );
    }
    return;
    setIsConfirm(isConfirm + 1);
    if (isConfirm === 2) {
      setIsConfirm(0);
      var arr = [];
      weekDaysList?.map((item) => {
        if (item?.status === true) {
          arr.push(item?.day);
        }
      });
      var bulkArr = availabilityList?.map((item) => {
        return {
          practitioner_name: item?.doctor?.name,
          date: item?.date,
          start_time: moment(item?.startTime, ['h:mm A']).format('HH:mm'),
          end_time: moment(item?.endTime, ['h:mm A']).format('HH:mm'),

          duration: item?.duration,
          practitioner_id: item?.doctor?.id,
          status: item?.status,
          speciality_id: item?.speciality?.id || '',
          sub_specialty_id:
            (item?.speciality?.sub_specialities?.length > 0 && item?.speciality?.sub_specialities[0]?.id) || '',
        };
      });

      const body = {
        // newAdded
        id: aptData?.id,
        so_order_id: singlePendingBulk?.service_order_id,
        so_item_id: singlePendingBulk?.service_information?.id,
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id, // taking from input
        daysValues: arr.join(','), // taking from input
        speciality_id: watch('speciality_id')?.id || '', // taking from input
        appointment_id: singlePendingBulk?.appt_class_id || '', // confirmed
        sub_specialty_id:
          (watch('speciality_id')?.sub_specialities?.length > 0 && watch('speciality_id')?.sub_specialities[0]?.id) ||
          '', // taking from input
        patient_mrn: Number(singlePendingBulk?.patient_information?.patient_mrn),
        patient_id: singlePendingBulk?.patient_information?.patient_id || '',
        patient_type: watch('patient_type'), // taking from input
        staff_id: watch('staff_id')?.id || singlePendingBulk?.practitioner_information?.id, // taking from input
        appointment_date: getDateFormate(new Date(watch('date'))) || getDateFormate(getToday()), // taking from input
        appointment_status: watch('appointment_status')?.id || '', // need to sak
        session_per_day: watch('session_per_day') ? String(watch('session_per_day')) : '1', // taking from input
        no_of_session: 1,
        session_interval: watch('session_interval'), // taking from input
        start_time: watch('start_time') ? moment(watch('start_time'), ['hh:mm A']).format('HH:mm') : '', // taking from input
        duration: watch('duration') || '0', // taking from input
        end_time: watch('end_time') ? moment(watch('end_time'), ['hh:mm A']).format('HH:mm') : '', // taking from input
        // visit_type: singlePendingBulk?.appointment_information?.visit_type,
        visit_type: 'Standard',
        appointment_type: watch('appointment_type')?.id || '',
        consent_form: '',
        service_type: watch('service_type')?.id || '',
        // sub_specialty_id: watch('sub_specialty_id')?.id || bulkSubSpecialityList[0]?.id,
        // patient_type: isInvoiceType(singlePendingBulk?.invoice_type),
        // start_time: watch('start_time')?.start_time,
        reminder_profile: watch('reminder_profile'),
        // invoice_id: singlePendingBulk?.appointment_information?.id,
        quantity: singlePendingBulk?.unallocate_qty,
        // no_of_session: singlePendingBulk?.no_of_session,
        service_id: singlePendingBulk?.id,
        bulkApppoinent: bulkArr,
        primary_staff_id: singlePendingBulk?.staff_information?.id,
        expiry_date: watch('expiry_date') ? moment(watch('expiry_date')).format('DD MM YYYY') : '',
        // bulk_service_id: singlePendingBulk?.id,
        // reference_id: singlePendingBulk?.reference_id,
        // reference_section: singlePendingBulk?.reference_section,
      };

      // 'UnAvailable' y phaly tha abi 'Unavailable' wala a raha.
      var statusObj = availabilityList?.find((item) => item?.status === 'UnAvailable');
      if (availabilityList?.length === 0) toast.error('Please Check Availability.');
      else if (statusObj?.status) toast.error('Please Check Doctor Availability.');
      else {
        dispatch(AddBulkAppointment(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              navigate('/bulk-appointment');
              // fetchList();
              // handleClose();
            }
          });
      }
    }
  };

  const handleClose = () => {
    reset();
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );
    dispatch(
      handleWeekDays({
        check: 'empty',
      })
    );

    setIsOpen(false);
  };

  const handleCreateBulk = () => {
    const { id } = createSelectedItem;

    dispatch(GetApptStatusBulk('Bulk Appointment'))
      ?.unwrap()
      .then(({ data }) => {
        const sIds = logedinBusinessunitList[0]?.allow_appointment_status?.split(',')?.map(Number);
        const assignedArr = data?.data?.filter((item) => sIds?.includes(item?.id));

        if (assignedArr?.length > 0) {
          setValue('appointment_status', assignedArr[0] || null);
        }
      });
    dispatch(GetApptServiceTypeBulk('Bulk Appointment'))
      ?.unwrap()
      .then(({ data }) => {
        const sIds = logedinBusinessunitList[0]?.allow_service_type?.split(',')?.map(Number);
        const assignedArr = data?.data?.filter((item) => sIds?.includes(item?.id));
        setValue('service_type', assignedArr[0] || null);
      });

    dispatch(GetCreateBulkAppointment(id))
      .unwrap()
      .then(({ data }) => {
        setAptData(data?.data);
        let singleBulkData = data?.data;
        handleDurationList(singleBulkData?.service_information?.service_duration);
        setValue('primary_doctor', singleBulkData?.practitioners[0]?.staff_information?.name);
        setIsOpen(true);
        setValue('');
        // Step 1: Your two input dates
        const date1 = moment(singleBulkData?.policy_information?.expiry_date);
        const date2 = moment(singleBulkData?.approval?.approval_expiry_date);
        const selectedDate = CheckBulkDate(date1, date2);
        setHighestDate(selectedDate);

        dispatch(GetBulkBusinessUnit(userData?.id))
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('business_unit', data[0]);
            // handleBulkNumber(data[0]?.id);
            dispatch(CalendarStaff())
              .unwrap()
              .then(({ data }) => {
                if (data.success) {
                  const index = data?.data?.findIndex((i) => i?.id === singleBulkData?.staff_information?.id);
                  if (index === -1) return toast.warn('Practitioner is not in list.');
                  setValue('staff_id', data?.data[index]);
                  var dateValue = singleBulkData?.approval?.id
                    ? singleBulkData?.approval?.approval_date
                    : singleBulkData?.create_date;
                  dispatch(
                    CalendarSpStaff({
                      date: moment(dateValue).format('DD-MM-YYYY'),
                      practitioner_id: data?.data[index]?.id,
                      allow_multiple_appointments: data?.data[index]?.allow_multiple_appointments,
                    })
                  )
                    .unwrap()
                    .then(({ data }) => {
                      if (data?.success) {
                        dispatch(handleMainDoctorRoster(data?.data));
                        dispatch(
                          handleSpSubspDocList({
                            spId: singleBulkData?.speciality_information?.id,
                            subSpId: singleBulkData?.sub_speciality_information?.id,
                          })
                        );
                        setValue('speciality_id', data?.data[0] || '');
                        setValue('date', dateValue);

                        setValue(
                          'name',
                          `${singleBulkData?.patient_information?.first_name || ''} ${singleBulkData?.patient_information?.middle_name || ''} ${
                            singleBulkData?.patient_information?.family_name || ''
                          }`
                        );
                        // console.log(
                        //   'checkking',
                        //   singleBulkData?.service_information?.service_duration,
                        //   moment.duration(singleBulkData?.service_information?.service_duration).asMinutes().toString()
                        // );
                        setValue(
                          'duration',
                          moment.duration(singleBulkData?.service_information?.service_duration).asMinutes().toString()
                        );

                        setValue('patient_mrn', singleBulkData?.patient_information?.patient_mrn);
                        setValue('patient_type', isInvoiceType(singleBulkData?.bill_type));

                        setValue('visit_type', 'Standard'); // static
                        // setValue('service_type', singleBulkData?.appointment_information?.service_type);
                        setValue('session_per_day', singleBulkData?.no_of_session);
                      }
                    });
                }
              });
          });
      });
  };

  const handleStartTimePicker = (newValue) => {
    dispatch(
      handleTableChange({
        check: 'removeAll',
      })
    );

    let startTime = moment(newValue, 'h:mm A');
    setValue('start_time', startTime.format('hh:mm A'));
    let durationMinutes = watch('duration');
    let endTime = startTime.clone().add(durationMinutes, 'minutes');
    let endTimeStr = endTime.format('hh:mm A');
    setValue('end_time', endTimeStr);
  };
  useEffect(() => {
    handleClose();
    handleCreateBulk();
  }, []);
  return (
    <>
      <Grid container spacing={2} marginTop={0} component="form" noValidate>
        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="business_unit"
            label={t('Business Unit')}
            disableClearable={true}
            list={bulkBUList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option?.name || bulkBUList[0]?.name || ''}
            changehandler={(newValue) => handleBulkBU(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="staff_id"
            label={t('Practitioner')}
            getOptionLabel={(option) => option.name || ''}
            disabled={settings?.bulk_primary_doctor}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            disableClearable={true}
            changehandler={(newValue) => {
              dispatch(
                handleTableChange({
                  check: 'removeAll',
                })
              );
              dispatch(
                CalendarSpStaff({
                  date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY'),
                  practitioner_id: newValue?.id,
                  allow_multiple_appointments: newValue?.allow_multiple_appointments,
                })
              )
                .unwrap()
                .then(({ data, success }) => {
                  if (success) setValue('speciality_id', data.data[1] || '');
                });
            }}
            list={calendarStaffList}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="speciality_id"
            label={t('Speciality')}
            disabled={!watch('staff_id')}
            disableClearable={true}
            list={calendarSpList.filter((v, i) => {
              return i !== 0;
            })}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.speciality_name || ''}
            changehandler={(newValue) => {
              dispatch(
                handleTableChange({
                  check: 'removeAll',
                })
              );
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="appointment_status"
            label={t('Appointment Status')}
            isRequired={true}
            disableClearable={true}
            list={apptStatusListBulk || []}
            isOptionEqualToValue={(option, value) => option?.name === value?.name}
            getOptionLabel={(option) => option?.name || ''}
            getOptionDisabled={(option) => {
              if (filteredStatusArray?.length === 0) {
                return true;
              }
              return !filteredStatusArray.some((status) => status.id === option.id);
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="name"
            label={t('Patient Name')}
            disabled={true}
            required={false}
            inputValue={`${createSelectedItem?.patient_information?.first_name || ''} ${createSelectedItem?.patient_information?.middle_name || ''} ${createSelectedItem?.patient_information?.family_name || ''}`}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="patient_mrn"
            label={t('Patient Mrn')}
            disabled={true}
            required={false}
            control={control}
            inputValue={createSelectedItem?.patient_information?.patient_mrn || ''}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="patient_type"
            label={t('Patient Type')}
            disabled={true}
            inputValue={createSelectedItem?.bill_type || ''}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <CustomDatePicker
            label={t('Date')}
            selected={watch('date')} //settings?.bulk_approval_date
            minDate={!settings?.bulk_approval_date && watch('date')}
            disableClearable={true}
            onChange={(value) => {
              handleBulkDate(value);
            }}
          />
          {/* <MuiDatePicker
                name="date"
                handleChange={(newValue) => handleBulkDate(newValue)}
                inputFormat="dd-MM-yyyy"
                control={control}
                rules={{
                  required: false,
                }}
              /> */}
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <CustomTimePicker label={t('From')} timeValue={watch('start_time')} getValue={handleStartTimePicker} />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="duration"
            label={t('duration')}
            isRequired={true}
            disableClearable={true}
            disabled={true}
            list={calSlotObj?.duration?.split(',') || []}
            isOptionEqualToValue={(option, value) => option === value}
            getOptionLabel={(option) => option || ''}
            changehandler={(newValue) => handleDuration(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <CustomTimePicker label={t('To')} disabled={true} timeValue={watch('end_time')} />
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="visit_type"
            label={t('Visit Type')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiAutoComplete
            name="service_type"
            label={t('Service Type')}
            isRequired={true}
            disableClearable={true}
            list={apptServiceTypeListBulk || []}
            isOptionEqualToValue={(option, value) => option?.name === value?.name}
            getOptionLabel={(option) => option.name || ''}
            getOptionDisabled={(option) => {
              if (filteredServiceArray?.length === 0) {
                return true;
              }
              return !filteredServiceArray.some((status) => status.id === option.id);
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="appointment_type"
            label={t('appointment_type')}
            isRequired={true}
            disableClearable={true}
            disabled={viewOnly}
            placeholder="Choose"
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            list={apptTypeList || []}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={() => dispatch(GetApptType())}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} sx={6} md={3}>
          <MuiSelect
            name="session_per_day"
            label={t('# Sessions Per Day')}
            changeHandler={(newValue) => {
              dispatch(
                handleTableChange({
                  check: 'removeAll',
                })
              );
              dispatch(
                handleBulkTimeList({
                  doctor: watch('staff_id'),
                  duration: Number(watch('duration')) * Number(newValue),
                })
              );
            }}
            control={control}
            rules={{
              required: true,
            }}
          >
            {numberOfSessionsList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiTextField
            name="reminder_profile"
            label={t('Reminder Profile')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} sx={6} md={3}>
          <MuiSelect
            name="session_interval"
            label={t('Interval')}
            changeHandler={(newValue) => handleSessionInterval(newValue)}
            control={control}
            rules={{
              required: true,
            }}
          >
            {intervalList.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        {/* <Grid item xs={12} sx={6} md={3}>
          <CustomDatePicker
            label={t('Expiry Date')}
            selected={watch('expiry_date')}
            minDate={maxExpiryDate}
            onChange={(value) => {
              setValue('expiry_date', value);
            }}
          />
        </Grid> */}
        <Grid item xs={12} sx={6} md={3}>
          <Box>
            <MuiTextField
              name="primary_doctor"
              label={t('Primary Doctor')}
              disabled={true}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Box>
        </Grid>
        <Grid
          item
          xs={12}
          sx={{
            display: 'flex',
            justifyContent: 'flex-start',
            alignItems: 'center',
            flexWrap: 'wrap',
          }}
        >
          {weekDaysList?.map((item, index) => (
            <MuiCheckBox
              key={index}
              label={item?.day}
              value={item?.status}
              changehandler={(newValue) =>
                dispatch(
                  handleWeekDays({
                    selected: item?.day,
                    newValue,
                  })
                )
              }
            />
          ))}
        </Grid>
        <Grid item xs={12} align="right">
          <MuiSubmitBtn
            type="button"
            text={t('check availability')}
            width="9.5rem"
            onClick={() => handleCheckAvailability()}
          />
        </Grid>
        <Grid item xs={12}>
          <BulkAvailabilityTable isEdit={false} docList={calendarStaffList} data={availabilityList} watch={watch} />
        </Grid>
        <Grid item xs={12} align="right">
          {/* <MuiSubmitBtn type="button" text={t('cancel')} onClick={() => handleClose()} /> */}
          <MuiSubmitBtn type="button" variant="contained" text={t('save')} onClick={() => handleSaveBulk()} />
        </Grid>
      </Grid>

      {isConfirm === 1 && <BulkDoubleCheck open={isConfirm === 1 ? true : false} close={() => setIsConfirm(2)} />}
    </>
  );
};

export default CreateBulkAppointments;

const intervalList = ['Day', 'Week'];
