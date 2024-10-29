import React, { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { handleIsReschModal, handleReschdlStaffRosterInfo } from './config/RescheduleApptSlice';
import moment from 'moment';
import { Grid } from '@mui/material';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import ReScheduleApptTimeSlots from './ReScheduleApptTimeSlots';
import { GetReScheduleApptStaff, GetReScheduleApptStaffSp, GetReSStaffRoster } from './config/RescheduleApptApi';

const ReScheduleAppt = () => {
  const dispatch = useDispatch();
  const { isReschModal, reschedleApptData, staffReschdlRosterObj, reschdlApptStaffList, staffReschdlSpList } =
    useSelector((state) => state.RescheduleApptSlice);
  const { handleSubmit, control, reset, setValue, watch, getValues, formState, setError, clearErrors } = useForm({
    defaultValues: {
      staff_id: '',
      specialty_id: '',
      date: null,
      start_time: '',
      end_time: '',
    },
  });
  // console.log({ reschedleApptData });

  const busySlots = [
    ...(staffReschdlRosterObj?.class_time || []),
    ...(staffReschdlRosterObj?.custom_break || []),
    ...(staffReschdlRosterObj?.book_time || []),
    ...(staffReschdlRosterObj?.temp_break || []),
  ];

  const filteredBusySlots = reschedleApptData ? busySlots.filter(({ id }) => id !== reschedleApptData?.id) : busySlots;

  const checkBlockTime = () => {
    var s1 = moment(watch('start_time'), 'h:mm A').clone().add(1, 'minutes');
    var e1 = moment(watch('end_time'), 'h:mm A').clone().subtract(1, 'minutes');
    const startTime = moment(s1, 'HH:mm');
    const endTime = moment(e1, 'HH:mm');

    const isBlock = filteredBusySlots?.find((i) => {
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

  const isValidTime = (time) =>
    /am|pm/i.test(time) ? moment(time, 'hh:mm A', true).isValid() : moment(time, 'HH:mm:ss', true).isValid();

  const handleReSApptStaff = (newValue) => {
    setValue('staff_id', newValue);
    setValue('start_time', '');
    setValue('end_time', '');
    const dateValue = watch('date');
    const formattedDate =
      dateValue && moment(dateValue).isValid() ? moment(dateValue).format('DD-MM-YYYY') : moment().format('DD-MM-YYYY');
    dispatch(
      GetReScheduleApptStaffSp({
        date: formattedDate,
        practitioner_id: newValue?.id || '',
        allow_multiple_appointments: newValue?.allow_multiple_appointments || '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setValue('specialty_id', data?.data && data?.data.length > 0 && data?.data[0]);
        }
      });
  };

  const handleApptDate = (newValue) => {
    setValue('date', newValue);
    dispatch(
      GetReSStaffRoster({
        practitioner_id: watch('staff_id')?.id,
        date: moment(newValue).format('DD-MM-YYYY'),
        allow_multiple_appointments: watch('staff_id')?.allow_multiple_appointments,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('start_time', '');
          setValue('end_time', '');

          dispatch(handleReschdlStaffRosterInfo(data?.roster_info));
        } else {
          toast.warn('something went wrong.');
        }
      });
  };

  useEffect(() => {
    if (reschedleApptData?.id) {
      dispatch(GetReScheduleApptStaff())
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            if (reschedleApptData) {
              setValue('staff_id', reschedleApptData.staff_id || '');
            } else {
              setValue('staff_id', data?.data && data?.data.length > 0 && data?.data[0]);
            }
            const dateValue = reschedleApptData?.appointment_date;
            const formattedDate =
              dateValue && moment(dateValue).isValid()
                ? moment(dateValue).format('DD-MM-YYYY')
                : moment().format('DD-MM-YYYY');
            // console.log({ formattedDate, dateValue, reschedleApptData });
            setValue('date', dateValue);

            dispatch(
              GetReScheduleApptStaffSp({
                date: formattedDate,
                practitioner_id:
                  (reschedleApptData
                    ? reschedleApptData?.staff_id?.id
                    : data?.data && data?.data?.length > 0 && data?.data[0] && data?.data[0]?.id) || '',
                allow_multiple_appointments: data?.data?.staff_id?.allow_multiple_appointments || '',
              })
            )
              .unwrap()
              .then(({ data }) => {
                if (data.success) {
                  if (reschedleApptData) {
                    const obj = {
                      ...reschedleApptData.speciality_information,
                      sub_specialities: [reschedleApptData.sub_specialty_id],
                    };
                    setValue('specialty_id', obj);
                    dispatch(handleReschdlStaffRosterInfo(data.roster_info));
                  } else {
                    setValue('specialty_id', data?.data && data?.data?.length > 0 && data?.data[0]);
                  }
                }
              });
          }
        });
    }
  }, [reschedleApptData]);

  const handleClose = () => {
    dispatch(handleIsReschModal(false));
  };

  return (
    <>
      <MuiSideModal title="Re-Schedule Appointment" open={isReschModal} close={handleClose}>
        <Grid container marginTop spacing={2} className="section1">
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="staff_id"
              label={t('practitioner')}
              disableClearable={true}
              isRequired={true}
              // disabled={viewOnly}
              //aptViewFrom !== 'apptList' ||
              list={reschdlApptStaffList}
              getOptionLabel={(option) => option?.name || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              changehandler={(newValue) => handleReSApptStaff(newValue)}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="specialty_id"
              label={t('speciality')}
              isRequired={true}
              // disabled={viewOnly}
              disableClearable={true}
              list={staffReschdlSpList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option?.speciality_name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <CustomDatePicker label={t('date')} selected={watch('date')} onChange={(date) => handleApptDate(date)} />
          </Grid>
          <Grid item xs={12}>
            <ReScheduleApptTimeSlots
              startTime={staffReschdlRosterObj?.roster?.start_time || '00:00:00'}
              endTime={staffReschdlRosterObj?.roster?.end_time || '23:00:00'}
              watch={watch}
              setValue={setValue}
              busySlots={filteredBusySlots}
            />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default ReScheduleAppt;
