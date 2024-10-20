import React, { useEffect, useState } from 'react';
import moment from 'moment';
import {
  Button,
  Grid,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  useMediaQuery,
} from '@mui/material';
import { toast } from 'react-toastify';

const TimeSlotModel = ({
  startTime,
  endTime,
  open,
  setOpen,
  busySlots,
  onSave,
  onReset,
  selectedEndTime,
  selectedStartTime,
}) => {
  const [slots, setSlots] = useState([]);
  const [selectedStart, setSelectedStart] = useState(null);
  const [selectedEnd, setSelectedEnd] = useState(null);
  const isMobile = useMediaQuery('(max-width:600px)');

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
    generateSlots(startTime, endTime);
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
      setSelectedStart(slot);
      setSelectedEnd(null); // Reset end slot if start slot is selected
    }
  };

  // Function to handle end slot selection
  const handleEndSelect = (slot) => {
    if (!isSlotDisabled(slot) && moment(slot, 'HH:mm:ss').isAfter(moment(selectedStart, 'HH:mm:ss'))) {
      setSelectedEnd(slot);
    }
  };

  // Function to determine if the slot is between selected start and end
  const isSlotInRange = (slot) => {
    if (selectedStart && selectedEnd) {
      return moment(slot, 'HH:mm:ss').isBetween(
        moment(selectedStart, 'HH:mm:ss'),
        moment(selectedEnd, 'HH:mm:ss'),
        null,
        '[]'
      );
    }
    return false;
  };

  // Reset the selected slots
  const handleReset = () => {
    setSelectedStart(null);
    setSelectedEnd(null);
    onReset();
  };

  // Check for disabled slots between the selected start and end times
  const hasDisabledSlotsBetween = () => {
    if (selectedStart && selectedEnd) {
      const startMoment = moment(selectedStart, 'HH:mm:ss');
      const endMoment = moment(selectedEnd, 'HH:mm:ss');
      const disabledSlots = slots.filter((slot) => {
        const currentSlot = moment(slot, 'HH:mm:ss');
        return currentSlot.isBetween(startMoment, endMoment, null, '()') && isSlotDisabled(slot);
      });

      return disabledSlots.length > 0;
    }
    return false;
  };

  const handleSave = () => {
    if (hasDisabledSlotsBetween()) {
      toast.warn('Selected time range contains busy slots. Please reselect.');
    } else {
      onSave(selectedStart, selectedEnd);
      setOpen(false);
    }
  };
  useEffect(() => {
    const isValidTime = (time) => moment(time, 'HH:mm:ss', true).isValid();
    const formatTime = (time) => moment(time, 'hh:mm A').format('HH:mm:ss');

    if (isValidTime(selectedEndTime) && isValidTime(selectedStartTime)) {
      setSelectedStart(selectedStartTime);
      setSelectedEnd(selectedEndTime);
    } else if (/am|pm/i.test(selectedStartTime) || /am|pm/i.test(selectedEndTime)) {
      setSelectedStart(formatTime(selectedStartTime));
      setSelectedEnd(formatTime(selectedEndTime));
    }
  }, []);

  return (
    <Dialog open={open} onClose={() => setOpen(false)} aria-labelledby="time-slots-dialog">
      <DialogTitle id="time-slots-dialog">
        <Box display="flex" justifyContent="space-between" alignItems="center" width="100%">
          <Typography variant="subtitle1">{!isMobile && 'Available'} Time Slots</Typography>
          {selectedStart && selectedEnd && (
            <Typography variant="subtitle2">
              {!isMobile && 'Selected Time:'} {moment(selectedStart, 'HH:mm:ss').format('hh:mm A')} -{' '}
              {moment(selectedEnd, 'HH:mm:ss').format('hh:mm A')}
            </Typography>
          )}
        </Box>
      </DialogTitle>
      <DialogContent dividers>
        <Grid container spacing={2}>
          {slots.map((slot, index) => (
            <>
              {!isSlotDisabled(slot) && (
                <Grid item key={index}>
                  <Button
                    size="small"
                    variant={
                      slot === selectedStart || slot === selectedEnd
                        ? 'contained'
                        : isSlotInRange(slot)
                          ? 'contained'
                          : 'outlined'
                    }
                    color={
                      slot === selectedStart
                        ? 'primary'
                        : slot === selectedEnd
                          ? 'secondary'
                          : isSlotInRange(slot)
                            ? 'info'
                            : 'success'
                    }
                    // disabled={isSlotDisabled(slot)} // Disable button if the slot is busy
                    onClick={() => {
                      if (selectedStart) {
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
          ))}
        </Grid>
      </DialogContent>
      <DialogActions>
        {/* Reset Button */}
        <Button variant="outlined" onClick={handleReset}>
          Reset
        </Button>

        {/* Save or Close Button */}
        <Button
          variant="contained"
          color={selectedStart && selectedEnd ? 'primary' : 'secondary'}
          onClick={selectedStart && selectedEnd ? handleSave : () => setOpen(false)}
        >
          {selectedStart && selectedEnd ? 'Save' : 'Close'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TimeSlotModel;
