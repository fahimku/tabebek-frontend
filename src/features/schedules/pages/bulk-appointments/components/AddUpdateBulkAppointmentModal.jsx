import React, { useState } from 'react';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../../../components/form/MuiDialog';
import { Grid, List, ListItem, MenuItem, TableCell, TableRow } from '@mui/material';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import MuiCheckBox from '../../../../../components/form/MuiCheckBox';
import NoData from '../../../../../components/ui/NoData';
import MuiTable from '../../../../../components/ui/MuiTable';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSelect from '../../../../../components/form/MuiSelect';
import AddBoxIcon from '@mui/icons-material/AddBox';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import {
  AddBulkAppointment,
  BulkSlotTime,
  CheckAvailability,
  CreateBulkAppointment,
  // GetBulkAppoinment,
  GetBulkBusinessUnit,
  GetBulkSpecialitySubSp,
  GetSingleBulkApt,
  UpdateBulkApt,
} from '../config/BulkAppointmentApi';
import {
  handleAvailability,
  handleBulkData,
  handleEmptyBulkModal,
  handleSpSubspDocList,
  handleTableChange,
  handleTableDoc,
  handleWeekDays,
} from '../config/BulkAppointmentSlice';
import { toast } from 'react-toastify';
import { getDateFormate, getToday, toHoursAndMinutes, toSeconds } from '../../../../../constants/helper';
import { TableTextField } from '../../../../Inventory/styles';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import DoubleCheckModal from 'src/features/schedules/components/DoubleCheckModal';

// const checkAptColor = (status) => {
//   switch (status) {
//     case 'Scheduled':
//       return '#17a2b8';
//     case 'Confirmed':
//       return '#32CD32';
//     case 'Arrived':
//       return '#008080';
//     case 'Visited':
//       return '#BC8F8F';
//     case 'Cancelled':
//       return '#CD0202';
//     case 'No Show':
//       return '#483D8B';
//     default:
//       return '#FFC0CB';
//   }
// };

const AddUpdateBulkAppointmentModal = ({ selectedItem, value }) => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      business_unit: null,
      speciality_id: null,
      sub_specialty_id: null,
      staff_id: null,
      date: getToday(),
      session_per_day: 1,
      session_interval: 'Day',
    },
  });
  const {
    singlePendingBulk,
    bulkSlotTimeList,
    weekDaysList,
    availabilityList,
    bulkBUList,
    bulkSpecialityList,
    bulkSubSpecialityList,
    bulkDoctorList,
    // tableDocValue,
    singleBulkAptList,
  } = useSelector((state) => state.BulkAppointmentSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const [isConfirm, setIsConfirm] = useState(0);
  const [show, setShow] = useState(null);
  const [isOpen, setIsOpen] = useState(false);
  const [durationList, setDurationList] = useState([]);
  // console.log(singlePendingBulk);

  const numberOfSessionsList = Array.from(
    { length: selectedItem?.quantity >= 5 ? selectedItem?.quantity : 5 },
    (_, i) => i + 1
  );

  const handleBulkBU = (newValue) => {
    dispatch(
      handleAvailability({
        check: 'newList',
        newValue: [],
      })
    );
    dispatch(GetBulkSpecialitySubSp(newValue?.id))
      .unwrap()
      .then(({ data: { data } }) => {
        dispatch(
          handleSpSubspDocList({
            check: 'add',
          })
        );
        setValue('speciality_id', data[0]?.speciality_id);
        setValue('sub_speciality_id', data[0]?.sub_specialities[0]);
        setValue('staff_id', data[0]?.sub_specialities[0]?.doctorInfo[0]);
        dispatch(handleTableDoc(data[0]?.sub_specialities[0]?.doctorInfo[0]));
        dispatch(
          BulkSlotTime({
            business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
            date: getDateFormate(watch('date')) || getDateFormate(getToday()),
            staff_id: data[0]?.sub_specialities[0]?.doctorInfo[0]?.id,
            duration: singlePendingBulk?.service_duration,
          })
        );
      });
  };

  const handleBulkSp = (newValue) => {
    setValue('sub_speciality_id', {});
    setValue('staff_id', {});
    dispatch(
      handleBulkData({
        check: 'sp',
        data: newValue,
      })
    );
  };

  const handleBulkSubSp = (newValue) => {
    // setValue("sub_speciality_id", newValue?.name);
    setValue('staff_id', {});
    dispatch(
      handleBulkData({
        check: 'sub',
        data: newValue,
      })
    );
  };

  const handleBulkDoc = (newValue) => {
    dispatch(
      BulkSlotTime({
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
        date: getDateFormate(watch('date')) || getDateFormate(getToday()),
        staff_id: newValue?.id || {},
        duration: singlePendingBulk?.service_duration,
      })
    );
    if (value === 1 && selectedItem?.id) {
      handleCheckAvailability();
    }
  };

  const handleBulkDate = (newValue) => {
    dispatch(
      BulkSlotTime({
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
        date: getDateFormate(newValue) || getDateFormate(getToday()),
        staff_id: watch('staff_id')?.id || singlePendingBulk?.staff_id?.id,
        duration: singlePendingBulk?.service_duration,
      })
    );
    if (value === 1 && selectedItem?.id) {
      handleCheckAvailability();
    }
  };

  const handleTableDate = (newValue, index, selectedDoc) => {
    dispatch(
      handleAvailability({
        check: 'date',
        newValue: getDateFormate(newValue),
        index,
      })
    );
    dispatch(
      BulkSlotTime({
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
        date: getDateFormate(newValue),
        staff_id: selectedDoc,
        duration: availabilityList[index].duration,
      })
    )
      .unwrap()
      .then(({ data }) => {
        dispatch(
          handleAvailability({
            check: 'timeList',
            newValue: data?.success ? data?.data : [],
            duration: availabilityList[index].duration,
            index,
          })
        );
      });
  };

  const handleTablePractitioner = (selectedDuration, selectedDate, newValue, index) => {
    dispatch(
      handleAvailability({
        check: 'doc',
        newValue,
        index,
      })
    );
    dispatch(
      BulkSlotTime({
        business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
        date: getDateFormate(new Date(selectedDate)),
        staff_id: newValue,
        duration: selectedDuration,
      })
    )
      .unwrap()
      .then(({ data: { data } }) => {
        dispatch(
          handleAvailability({
            check: 'timeList',
            newValue: data,
            duration: selectedDuration,
            index,
          })
        );
      });
  };

  const handleDuration = (newValue) => {
    var totalSeconds = toSeconds(watch('start_time')?.start_time);
    var durationSeconds = toSeconds(`00:${newValue}`);
    var newSeconds = totalSeconds + durationSeconds;
    var newtime = toHoursAndMinutes(newSeconds);
    setValue('end_time', newtime);
  };

  const handleStartTime = (newValue) => {
    // console.log(newValue);
    // setValue('end_time', newValue?.end_time);
    handleDuration(watch('duration'));
  };

  const handleCheckAvailability = () => {
    var arr = [];
    weekDaysList?.map((item) => {
      if (item?.status === true) {
        arr.push(item?.day);
      }
    });
    // const doctorObj = {
    //   id: watch('staff_id')?.id,
    //   name: watch('staff_id')?.name,
    // };
    let newDuration = parseInt(singlePendingBulk?.service_duration) / parseInt(watch('duration'));
    let newQty = (Number(singlePendingBulk?.quantity) - Number(singlePendingBulk?.credit_note_qty)) * newDuration;
    const body = {
      business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
      session_per_day: watch('session_per_day'),
      session_interval: watch('session_interval'),
      daysValues: arr,
      appointment_date: getDateFormate(new Date(watch('date'))) || getDateFormate(getToday()),
      quantity: newQty,
      no_of_session: singlePendingBulk?.no_of_session,
      duration: watch('duration'),
      start_time: watch('start_time')?.start_time,
      staff_id: watch('staff_id')?.id ? watch('staff_id')?.id : bulkDoctorList[0]?.id,
      sub_specialty_id: watch('sub_specialty_id')?.id || bulkSubSpecialityList[0]?.id,
    };
    // const aptDate = new Date(watch('date') || getToday()).getTime();
    // const currDate = new Date(getToday()).getTime();

    if (watch('start_time')?.start_time && watch('session_per_day') && watch('session_interval')) {
      if (value === 1 && selectedItem?.id) {
        // if (aptDate > currDate) {
        dispatch(CheckAvailability(body))
          .unwrap()
          .then(({ data: { data } }) => {
            data?.map((item, index) => {
              handleTablePractitioner(item?.practitioner_id, index, item?.date);
              handleTableDate(item?.date, index, item?.practitioner_id);
              dispatch(
                handleAvailability({
                  check: 'singleTableTime',
                  newValue: item?.start_time,
                  index,
                })
              );
              dispatch(
                handleAvailability({
                  check: 'dur_endT_status',
                  newValue: item,
                  index,
                })
              );
            });
          });
        // } else {
        //   toast.warning("Please select date greater than today...!");
        // }
      } else {
        dispatch(CheckAvailability(body))
          .unwrap()
          .then(({ data: { data } }) => {
            // console.log('2', data);
            dispatch(
              handleAvailability({
                check: 'newList',
                newValue: data,
              })
            );
          });
      }
    } else {
      toast.warning('please select all fields...!');
    }
  };

  const handleBulkApt = () => {
    setIsConfirm(isConfirm + 1);
    if (isConfirm === 2) {
      setIsConfirm(0);
      var arr = [];
      weekDaysList?.map((item) => {
        if (item?.status === true) {
          arr.push(item?.day);
        }
      });
      const doctorObj = {
        id: watch('staff_id')?.id,
        name: watch('staff_id')?.name,
      };
      const body = {
        id: singleBulkAptList?.bulk_id,
        aptObj: {
          business_unit_id: watch('business_unit')?.id || bulkBUList[0]?.id,
          daysValues: arr,
          appointment_id: singlePendingBulk?.appointment_id,
          sub_specialty_id: watch('sub_specialty_id') || bulkSubSpecialityList[0],
          patient_id: singlePendingBulk?.patient_id || '',
          patient_mrn: Number(singlePendingBulk?.patient_mrn),
          patient_type: singlePendingBulk?.patient_type,
          staff_id: watch('staff_id')?.id ? doctorObj : bulkDoctorList[0],
          appointment_date: getDateFormate(new Date(watch('date'))) || getDateFormate(getToday()),
          appointment_status: 'Scheduled',
          session_per_day: String(watch('session_per_day')),
          session_interval: watch('session_interval'),
          start_time: watch('start_time')?.start_time,
          duration: watch('duration') || '0',
          end_time: watch('end_time'),
          visit_type: singlePendingBulk?.visit_type,
          appointment_type: singlePendingBulk?.appointment_type || '',
          consent_form: '',
          service_type: singlePendingBulk?.service_type,
          reminder_profile: watch('reminder_profile'),
          invoice_id: singlePendingBulk?.invoice_id,
          quantity: singlePendingBulk?.quantity,
          no_of_session: singlePendingBulk?.no_of_session,
          service_id: singlePendingBulk?.id,
          bulkApppoinent: availabilityList,
        },
      };
      var arr1 = availabilityList?.filter((item) => item?.status === 'UnAvailable');

      if (availabilityList?.length !== 0 && arr1?.length === 0) {
        if (value === 1 && selectedItem?.id) {
          dispatch(UpdateBulkApt(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const body = {
                  start_point: 0,
                  limit: 10,
                  search: '',
                  approval_number: '',
                  status: 'Completed',
                  start_date: getDateFormate(getToday()),
                  end_date: getDateFormate(getToday()),
                  invoice_number: '',
                };
                // dispatch(GetBulkAppoinment(body));
                dispatch(handleEmptyBulkModal());
                dispatch(
                  handleAvailability({
                    check: 'newList',
                    newValue: [],
                  })
                );
                setIsOpen(false);
              }
            });
        } else {
          dispatch(AddBulkAppointment(body.aptObj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const body = {
                  start_point: 0,
                  limit: 10,
                  search: '',
                  approval_number: '',
                  status: 'Pending',
                  start_date: getDateFormate(getToday()),
                  end_date: getDateFormate(getToday()),
                  invoice_number: '',
                };
                // dispatch(GetBulkAppoinment(body));
                dispatch(handleEmptyBulkModal());
                setIsOpen(false);
              }
            });
        }
      } else {
        toast.error('Please Check Availability.');
      }
    }
  };

  const handleSessionInterval = (newValue) => {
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

  const handleTableTimeclick = (item, index) => {
    dispatch(
      BulkSlotTime({
        business_unit_id: watch('business_unit')?.id,
        date: item?.date,
        staff_id: {
          practitioner_id: item?.practitioner_id,
          practitioner_name: item?.practitioner_name,
        },
        duration: item?.duration,
      })
    )
      .unwrap()
      .then(({ data }) => {
        dispatch(
          handleAvailability({
            check: 'timeList',
            newValue: data?.success ? data?.data : [],
            duration: item?.duration,
            index,
          })
        );
      });
  };
  function isFloat(n) {
    return Number(n) === n && n % 1 !== 0;
  }

  const handleDurationList = (selectedDuration) => {
    let arr = [];
    for (var i = 0; i <= selectedDuration; i++) {
      if (i % 15 == 0) {
        if (i === 0) {
          arr.push(15);
        } else {
          let newDuration = parseInt(selectedDuration) / i;
          let newQty = (Number(singlePendingBulk?.quantity) - Number(singlePendingBulk?.credit_note_qty)) * newDuration;
          // console.log({ selectedDuration, newQty, newDuration, i });
          if (i !== 15 && !isFloat(newQty)) {
            arr.push(i);
          }
        }
      }
    }
    setDurationList(arr);
  };

  const handleCreateBulk = () => {
    dispatch(CreateBulkAppointment(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        let singleBulkData = data?.data;
        handleDurationList(singleBulkData?.service_duration);
        setValue('name', singleBulkData?.name);
        setValue('duration', singleBulkData?.service_duration);
        setValue('patient_mrn', singleBulkData?.patient_mrn);
        setValue('patient_type', singleBulkData?.patient_type);
        setIsOpen(true);
        dispatch(GetBulkBusinessUnit(userData?.id))
          .unwrap()
          .then(({ data: { data } }) => {
            let buData = data[0]?.id;
            dispatch(GetBulkSpecialitySubSp(data[0]?.id))
              .unwrap()
              .then(({ data: { data } }) => {
                dispatch(
                  handleSpSubspDocList({
                    check: 'add',
                  })
                );
                dispatch(
                  BulkSlotTime({
                    business_unit_id: buData,
                    date: getDateFormate(getToday()),
                    staff_id: data[0]?.sub_specialities[0]?.doctorInfo[0],
                    duration: singleBulkData?.service_duration,
                  })
                ).then(() => {
                  // dispatch(GetBulkBusinessUnit(userData?.id));
                  dispatch(
                    handleAvailability({
                      check: 'newList',
                      newValue: singleBulkData?.bulkApppoinent,
                    })
                  );
                  setValue('business_unit', singleBulkData?.business_unit_id?.name);
                  setValue('speciality_id', {
                    id: singleBulkData?.speciality_id?.id,
                    speciality_name: singleBulkData?.speciality_id?.name,
                  });
                  setValue('sub_specialty_id', singleBulkData?.sub_specialty_info);
                  setValue('staff_id', singleBulkData?.staff_id);
                  setValue('bill_type', singleBulkData?.bill_type);
                  setValue('name', singleBulkData?.name);
                  setValue('duration', singleBulkData?.service_duration);
                  setValue('patient_mrn', singleBulkData?.patient_mrn);
                  setValue('patient_type', singleBulkData?.patient_type);
                  setValue('date', singleBulkData?.appointment_date);
                  setValue('start_time', singleBulkData?.start_time);
                  setValue('visit_type', singleBulkData?.visit_type);
                  setValue('service_type', singleBulkData?.service_type);
                  setValue('session_per_day', singleBulkData?.session_per_day);
                  setValue('reminder_profile', singleBulkData?.reminder_profile);
                  setValue('session_interval', singleBulkData?.session_interval);

                  singleBulkData?.session_day?.map((item) => {
                    dispatch(
                      handleWeekDays({
                        selected: item,
                        newValue: true,
                      })
                    );
                  });
                });
              });
          });
      });
  };

  const handleEditBulk = () => {
    dispatch(GetSingleBulkApt(selectedItem?.id))
      .unwrap()
      .then(({ data }) => {
        let singleBulkAptData = data?.data;
        if (data?.success) {
          dispatch(GetBulkSpecialitySubSp(singleBulkAptData?.business_unit_id?.id)).then(() => {
            setIsOpen(true);
            dispatch(
              handleSpSubspDocList({
                spId: singleBulkAptData?.speciality_id?.id,
                subSpId: singleBulkAptData?.sub_specialty_info?.id,
              })
            );
            dispatch(
              BulkSlotTime({
                business_unit_id: singleBulkAptData?.business_unit_id?.id,
                date: singleBulkAptData?.appointment_date,
                staff_id: singleBulkAptData?.staff_id,
                duration: singleBulkAptData?.start_time?.duration,
              })
            ).then(() => {
              // dispatch(GetBulkBusinessUnit(userData?.id));
              dispatch(
                handleAvailability({
                  check: 'newList',
                  newValue: singleBulkAptData?.bulkApppoinent,
                })
              );
              setValue('business_unit', singleBulkAptData?.business_unit_id?.name);
              setValue('speciality_id', {
                id: singleBulkAptData?.speciality_id?.id,
                speciality_name: singleBulkAptData?.speciality_id?.name,
              });
              setValue('sub_specialty_id', singleBulkAptData?.sub_specialty_info);
              setValue('staff_id', singleBulkAptData?.staff_id);
              setValue('bill_type', singleBulkAptData?.bill_type);
              setValue('name', singleBulkAptData?.name);
              setValue('duration', singleBulkAptData?.service_duration);
              setValue('patient_mrn', singleBulkAptData?.patient_mrn);
              setValue('patient_type', singleBulkAptData?.patient_type);
              setValue('date', singleBulkAptData?.appointment_date);
              setValue('start_time', singleBulkAptData?.start_time);
              setValue('visit_type', singleBulkAptData?.visit_type);
              setValue('service_type', singleBulkAptData?.service_type);
              setValue('session_per_day', singleBulkAptData?.session_per_day);
              setValue('reminder_profile', singleBulkAptData?.reminder_profile);
              setValue('session_interval', singleBulkAptData?.session_interval);

              singleBulkAptData?.session_day?.map((item) => {
                dispatch(
                  handleWeekDays({
                    selected: item,
                    newValue: true,
                  })
                );
              });
            });
          });
        }
      });
  };

  return (
    <>
      {value === 0 && <MuiIcon statusImage={<AddBoxIcon onClick={() => handleCreateBulk()} />} />}
      {value === 1 && <MuiIcon statusImage={<BorderColorIcon onClick={() => handleEditBulk()} />} />}
      <MuiDialog open={isOpen} close={() => handleClose()} title={t('Bulk appointment')} size="lg">
        <Grid
          container
          spacing={2}
          marginTop={0}
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handleCheckAvailability(data))}
        >
          <Grid item xs={6} md={3}>
            {value === 1 && selectedItem?.id ? (
              <MuiTextField
                name="business_unit"
                label={t('Business Unit')}
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
            ) : (
              <MuiAutoComplete
                name="business_unit"
                label={t('Business Unit')}
                disableClearable={true}
                disabled={value === 1 && selectedItem?.id ? true : false}
                list={bulkBUList}
                isOptionEqualToValue={(option, value) => option.id === value.id}
                getOptionLabel={(option) => option?.name || bulkBUList[0]?.name || ''}
                changehandler={(newValue) => handleBulkBU(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            )}
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              name="speciality_id"
              label={t('speciality')}
              disableClearable={true}
              list={bulkSpecialityList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.speciality_name || bulkSpecialityList[0]?.speciality_name || ''}
              changehandler={(newValue) => handleBulkSp(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              name="sub_specialty_id"
              label={t('sub speciality')}
              disableClearable={true}
              list={bulkSubSpecialityList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || bulkSubSpecialityList[0]?.name || ''}
              changehandler={(newValue) => handleBulkSubSp(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              name="staff_id"
              label={t('practitioner')}
              disableClearable={true}
              list={bulkDoctorList}
              isOptionEqualToValue={(option, value) => option.id === value.id}
              getOptionLabel={(option) => option?.name || bulkDoctorList[0]?.name || ''}
              changehandler={(newValue) => handleBulkDoc(newValue)}
              control={control}
              rules={{
                required: false,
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
              isOptionEqualToValue={(option, value) => option.name === value.name}
              getOptionLabel={(option) => option.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={6} md={3}>
            <MuiTextField
              name="name"
              label={t('patient name')}
              disabled={true}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="patient_mrn"
              label={t('patient mrn')}
              disabled={true}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="patient_type"
              label={t('patient type')}
              disabled={true}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiDatePicker
              name="date"
              label={t('Date')}
              // ispast={true}
              handleChange={(newValue) => handleBulkDate(newValue)}
              inputFormat="dd-MM-yyyy"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              name="start_time"
              label={t('start time')}
              disableClearable={true}
              list={bulkSlotTimeList || []}
              isOptionEqualToValue={(option, value) => option.start_time === value.start_time}
              getOptionLabel={(option) => option?.start_time || ''}
              getOptionDisabled={(option) => option?.status === false}
              changehandler={(newValue) => handleStartTime(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          {value === 0 ? (
            <Grid item xs={6} md={3}>
              <MuiSelect
                name="duration"
                label={t('duration')}
                changeHandler={(newValue) => handleDuration(newValue)}
                control={control}
                rules={{
                  required: true,
                }}
              >
                {durationList.map((item) => (
                  <MenuItem value={item}>{item}</MenuItem>
                ))}
              </MuiSelect>
            </Grid>
          ) : (
            <Grid item xs={6} md={3}>
              <MuiTextField
                name="duration"
                label={t('duration')}
                disabled={true}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          )}
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="end_time"
              label={t('end time')}
              disabled={true}
              inputValue={watch('end_time')}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="visit_type"
              label={t('visit type')}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="service_type"
              label={t('service type')}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiSelect
              name="session_per_day"
              label={t('no of sessions per day')}
              changeHandler={() => {
                if (value === 1 && selectedItem?.id) {
                  handleCheckAvailability();
                }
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
          <Grid item xs={6} md={3}>
            <MuiTextField
              name="reminder_profile"
              label={t('reminder profile')}
              required={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={3}>
            <MuiSelect
              name="session_interval"
              label={t('interval')}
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
          <Grid
            item
            xs={6}
            md={7}
            sx={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
            }}
          >
            {weekDaysList?.map((item, index) => (
              <MuiCheckBox
                key={index}
                name="create_advance_receipt"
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
          <Grid item xs={6} md={2} align="right">
            <MuiSubmitBtn text={t('check availability')} width="9rem" />
          </Grid>
          <Grid item xs={12}>
            {availabilityList?.length !== 0 ? (
              <MuiTable headlist={tableHead}>
                {availabilityList?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{index + 1}.</TableCell>
                    <TableCell sx={tableStyle}>
                      <MuiSelect
                        label=""
                        value={item?.practitioner_id}
                        changeHandler={(newValue) =>
                          handleTablePractitioner(item?.duration, item?.date, newValue, index)
                        }
                      >
                        {item?.docList?.map((item) => (
                          <MenuItem value={item?.id}>{item?.name}</MenuItem>
                        ))}
                      </MuiSelect>
                    </TableCell>
                    <TableCell sx={tableStyle}>
                      <MuiDatePicker
                        name="date"
                        label={t('')}
                        ispast={true}
                        value={item?.date}
                        handleChange={(newValue) => handleTableDate(newValue, index, item?.practitioner_id)}
                        inputFormat="dd-MM-yyyy"
                      />
                    </TableCell>
                    <TableCell
                      sx={{
                        width: '10rem',
                        display: 'flex',
                        alignItems: 'center',
                      }}
                    >
                      {show !== index ? (
                        <TableTextField
                          value={item?.start_time}
                          size="small"
                          onClick={(e) => {
                            setShow(index);
                            handleTableTimeclick(item, index);
                          }}
                          // onChange={(e) => handleDiscountPercentage(e, item)}
                        />
                      ) : (
                        <MuiSelect
                          label=""
                          value={item?.start_time}
                          changeHandler={(newValue) => {
                            dispatch(
                              handleAvailability({
                                check: 'singleTableTime',
                                newValue,
                                index,
                              })
                            );
                          }}
                          // onOpen={() => handleTableTimeclick(item, index)}
                        >
                          {item?.timeList?.map((item) => (
                            <MenuItem value={item?.start_time}>{item?.start_time}</MenuItem>
                          ))}
                        </MuiSelect>
                      )}
                    </TableCell>
                    <TableCell>{item?.duration}</TableCell>
                    <TableCell>{item?.end_time}</TableCell>
                    <TableCell
                      sx={{
                        color: item?.color_code,
                        textTransform: 'uppercase',
                      }}
                    >
                      {item?.status}
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            ) : (
              <NoData value={t('data')} />
            )}
          </Grid>
          <Grid item xs={12} align="right">
            <MuiSubmitBtn type="button" text={t('save')} onClick={() => handleBulkApt()} />
            <MuiSubmitBtn type="button" text={t('cancel')} onClick={() => handleClose()} />
          </Grid>
        </Grid>
      </MuiDialog>
      {isConfirm === 1 && (
        <DoubleCheckModal open={isConfirm === 1 ? true : false} close={() => setIsConfirm(2)}>
          <Grid item xs={12}>
            <List
              sx={{
                '& .MuiListItem-root': {
                  paddingTop: '0',
                  paddingLeft: '0',
                  paddingRight: '0',
                  color: 'red',
                  fontWeight: 'bold',
                },
              }}
            >
              <ListItem>- Speciality</ListItem>
              <ListItem>- Specialist / Doctor Name</ListItem>
              <ListItem>- No. of Sessions</ListItem>
              <ListItem>- Days & Time</ListItem>
            </List>
          </Grid>
        </DoubleCheckModal>
      )}
    </>
  );
};

export default AddUpdateBulkAppointmentModal;

const tableHead = [
  'SR.',
  'Practitioner',
  'Date',
  'Start Time',
  'Duration',
  'End Time',
  'Status',
  // "action",
];

const intervalList = ['Day', 'Week', 'Month'];

const tableStyle = {
  width: '15rem',
};

// const {
//   name,
//   service_duration,
//   patient_mrn,
//   patient_type,
//   speciality_id,
//   sub_specialty_id,
//   staff_id,
//   bill_type,
//   business_unit,
//   appointment_date,
//   start_time,
//   visit_type,
//   service_type,
//   session_per_day,
//   reminder_profile,
//   session_interval,
//   session_day,
// } = singleBulkAptList;
