import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { handleIsReschModal, handleReschdlApptData, handleReschdlStaffRosterInfo } from './config/RescheduleApptSlice';
import moment from 'moment';
import { Grid } from '@mui/material';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import ReScheduleApptTimeSlots from './ReScheduleApptTimeSlots';
import { GetReScheduleApptStaff, GetReScheduleApptStaffSp, GetReSStaffRoster } from './config/RescheduleApptApi';
import { setApptModal } from '../add-update-appt/config/AddUpdateApptSlice';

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
  const [loading, setLoading] = useState(false);

  const busySlots = [
    ...(staffReschdlRosterObj?.class_time || []),
    ...(staffReschdlRosterObj?.custom_break || []),
    ...(staffReschdlRosterObj?.book_time || []),
    ...(staffReschdlRosterObj?.temp_break || []),
  ];

  const filteredBusySlots = reschedleApptData ? busySlots.filter(({ id }) => id !== reschedleApptData?.id) : busySlots;

  const handleReSApptStaff = (newValue) => {
    setLoading(true);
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
        setLoading(false);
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
      setLoading(true);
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
                setLoading(false);
              });
          } else {
            setLoading(false);
          }
        });
    }
  }, [reschedleApptData]);

  const handleClose = () => {
    dispatch(handleReschdlStaffRosterInfo(null));
    dispatch(handleReschdlApptData(null));
    dispatch(handleIsReschModal(false));
    dispatch(setApptModal(false));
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
              startTime={staffReschdlRosterObj?.roster?.start_time}
              endTime={staffReschdlRosterObj?.roster?.end_time}
              watch={watch}
              setValue={setValue}
              busySlots={filteredBusySlots}
              loading={loading}
            />
          </Grid>
        </Grid>
      </MuiSideModal>
    </>
  );
};

export default ReScheduleAppt;
