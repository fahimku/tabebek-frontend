import React, { useEffect, useState } from 'react';
import moment from 'moment';
import { Button, Grid, Box, Typography, useMediaQuery, IconButton } from '@mui/material';
import { toast } from 'react-toastify';
import RefreshIcon from '@mui/icons-material/Refresh';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { handleIsReschModal, handleReschdlApptData, handleReschdlStaffRosterInfo } from './config/RescheduleApptSlice';
import { setApptModal } from '../add-update-appt/config/AddUpdateApptSlice';
import { AddRescheduleAppt } from './config/RescheduleApptApi';
import { LoadingButton } from '@mui/lab';

const ReScheduleApptTimeSlots = ({ startTime, endTime, watch, setValue, busySlots, loading }) => {
  const dispatch = useDispatch();
  const { reschedleApptData } = useSelector((state) => state.RescheduleApptSlice);

  const [slots, setSlots] = useState([]);
  const [isSumbiting, setSumbiting] = useState(false);
  const isMobile = useMediaQuery('(max-width:600px)');

  useEffect(() => {
    const isValidTime = (time) => moment(time, 'HH:mm:ss', true).isValid();
    const formatTime = (time) => moment(time, 'hh:mm A').format('HH:mm:ss');

    if (isValidTime(watch('end_time')) && isValidTime(watch('start_time'))) {
      setValue('start_time', watch('start_time'));
      setValue('end_time', watch('end_time'));
    } else if (/am|pm/i.test(watch('start_time')) || /am|pm/i.test(watch('end_time'))) {
      setValue('start_time', formatTime(watch('start_time')));
      setValue('end_time', formatTime(watch('end_time')));
    }
  }, []);

  // Function to generate time slots with 15-minute intervals
  const generateSlots = (start, end) => {
    const startMoment = moment(start, 'HH:mm:ss');
    const endMoment = moment(end, 'HH:mm:ss');
    const timeSlots = [];

    while (startMoment <= endMoment) {
      timeSlots.push(startMoment.format('HH:mm:ss'));
      startMoment.add(15, 'minutes');
    }

    setSlots(timeSlots);
  };

  // Generate the slots when the component mounts
  React.useEffect(() => {
    if (startTime || endTime) generateSlots(startTime, endTime);
  }, [startTime, endTime]);

  // Function to check if a time slot is busy
  const isSlotDisabled = (slot) => {
    return busySlots.some((busySlot) => {
      const busyStart = moment(busySlot.start_time, 'HH:mm:ss');
      const busyEnd = moment(busySlot.end_time, 'HH:mm:ss');
      const currentSlot = moment(slot, 'HH:mm:ss');

      // Check if the current slot is within any busy time range
      return currentSlot.isBetween(busyStart, busyEnd, null, '[]');
    });
  };

  // Function to handle start slot selection
  const handleStartSelect = (slot) => {
    if (!isSlotDisabled(slot)) {
      setValue('start_time', slot);
      setValue('end_time', null); // Reset end slot if start slot is selected
    }
  };

  // Function to handle end slot selection
  const handleEndSelect = (slot) => {
    if (!isSlotDisabled(slot) && moment(slot, 'HH:mm:ss').isAfter(moment(watch('start_time'), 'HH:mm:ss'))) {
      setValue('end_time', slot);
    }
  };

  // Function to determine if the slot is between selected start and end
  const isSlotInRange = (slot) => {
    if (watch('start_time') && watch('end_time')) {
      return moment(slot, 'HH:mm:ss').isBetween(
        moment(watch('start_time'), 'HH:mm:ss'),
        moment(watch('end_time'), 'HH:mm:ss'),
        null,
        '[]'
      );
    }
    return false;
  };

  // Reset the selected slots
  const handleReset = () => {
    setValue('start_time', null);
    setValue('end_time', null);
  };

  // Check for disabled slots between the selected start and end times
  const hasDisabledSlotsBetween = () => {
    if (watch('start_time') && watch('end_time')) {
      const startMoment = moment(watch('start_time'), 'HH:mm:ss');
      const endMoment = moment(watch('end_time'), 'HH:mm:ss');
      const disabledSlots = slots.filter((slot) => {
        const currentSlot = moment(slot, 'HH:mm:ss');
        return currentSlot.isBetween(startMoment, endMoment, null, '()') && isSlotDisabled(slot);
      });

      return disabledSlots.length > 0;
    }
    return false;
  };

  const handleSave = () => {
    setSumbiting(true);
    if (!watch('start_time') || !watch('end_time')) return toast.warn('Select time.');
    else if (hasDisabledSlotsBetween()) return toast.warn('Selected time range contains busy slots. Please reselect.');
    else {
      var startTime = moment(watch('start_time'), 'HH:mm:ss a');
      var endTime = moment(watch('end_time'), 'HH:mm:ss a');
      var duration = endTime.diff(startTime, 'minutes');
      const subSp =
        watch('specialty_id')?.sub_specialities?.length > 0 ? watch('specialty_id')?.sub_specialities[0] : null;
      const body = {
        parent_appointment: {
          appointment_id: reschedleApptData?.id,
        },
        patient_id: {
          id: reschedleApptData?.patient_id,
          patient_mrn: reschedleApptData?.patient_mrn,
          register_type: 'Permanent',
        },
        patient_type: reschedleApptData?.patient_type,
        visit_type: reschedleApptData?.visit_type,
        appointment_status: reschedleApptData?.appointment_status,
        appointment_date: moment(watch('date')).format('DD-MM-YYYY'),
        start_time: watch('start_time'),
        duration: duration,
        end_time: watch('end_time'),
        service_type: reschedleApptData?.service_type,
        appointment_type: reschedleApptData?.appointment_type,
        staff_id: watch('staff_id')?.id,
        specialty_id: watch('specialty_id')?.id,
        sub_specialty_id: subSp?.id,
        comment: reschedleApptData?.comment || '',
        visit_id: '',
        allow_sms: reschedleApptData?.allow_sms || '',
        request_id: reschedleApptData?.request_id || '',
        appointment_unique_id: reschedleApptData?.appointment_unique_id || '',
        charge_consultation: reschedleApptData?.charge_consultation || false,
        patient_confirmed: reschedleApptData?.appointment_information?.patient_confirmed || false,
        recuring_appointment: reschedleApptData?.recuring_appointment || '',
        business_unit_id: reschedleApptData?.business_unit_id,
        bulk_appointment_id: reschedleApptData?.bulk_appointment_id,
        send_email: reschedleApptData?.patient_information?.send_email,
      };
      // console.log({ body });
      // return;

      dispatch(AddRescheduleAppt(body)).then(() => {
        setSlots([]);
        dispatch(handleReschdlStaffRosterInfo(null));
        dispatch(handleReschdlApptData(null));
        dispatch(handleIsReschModal(false));
        dispatch(setApptModal(false));
        setSumbiting(false);
      });
    }
  };

  return (
    <>
      <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
        <Typography variant="subtitle1" display="flex" justifyContent="center" alignItems="center">
          {!isMobile && 'Available'} Time Slots
          <IconButton onClick={handleReset}>
            <RefreshIcon />
          </IconButton>
        </Typography>
        {watch('start_time') && watch('end_time') && (
          <Typography variant="subtitle2">
            {!isMobile && 'Selected Time:'} {moment(watch('start_time'), 'HH:mm:ss').format('hh:mm A')} -{' '}
            {moment(watch('end_time'), 'HH:mm:ss').format('hh:mm A')}
          </Typography>
        )}
      </Box>
      <Grid container spacing={2}>
        {loading ? (
          <Grid item xs={12}>
            {'Generating Slots...'}
          </Grid>
        ) : (
          slots?.map((slot, index) => (
            <>
              {!isSlotDisabled(slot) && (
                <Grid item xs={1}>
                  <Button
                    key={index}
                    size="small"
                    variant={
                      slot === watch('start_time') || slot === watch('end_time')
                        ? 'contained'
                        : isSlotInRange(slot)
                          ? 'contained'
                          : 'outlined'
                    }
                    color={
                      slot === watch('start_time')
                        ? 'primary'
                        : slot === watch('end_time')
                          ? 'secondary'
                          : isSlotInRange(slot)
                            ? 'info'
                            : 'success'
                    }
                    // disabled={isSlotDisabled(slot)} // Disable button if the slot is busy
                    onClick={() => {
                      if (watch('start_time')) {
                        handleEndSelect(slot); // If start is already selected, handle end selection
                      } else {
                        handleStartSelect(slot); // Otherwise, handle start selection
                      }
                    }}
                  >
                    {moment(slot, 'HH:mm:ss').format('hh:mm A')}
                  </Button>
                </Grid>
              )}
            </>
          ))
        )}
        <Grid item xs={12} textAlign="right">
          <LoadingButton
            variant="contained"
            loading={isSumbiting}
            disabled={!watch('start_time') || !watch('end_time')}
            onClick={handleSave}
          >
            Save
          </LoadingButton>
        </Grid>
      </Grid>
    </>
  );
};

export default ReScheduleApptTimeSlots;
