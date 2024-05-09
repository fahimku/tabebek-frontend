import { Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { handleApptCalList, handleAptBlockList } from '../config/ApptCalendarSlice';
import { useDispatch } from 'react-redux';
import { ApptDragDrop } from '../config/ApptCalendarApi';
import { fTime24, fTimeString } from 'src/utils/formatTime';
import moment from 'moment';

const ApptDragDropModal = ({ open, close, movedEvent }) => {
  const dispatch = useDispatch();
  const { CalendarApptList, apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const [isConfirm, setIsConfirm] = useState(false);

  //   const fDate = moment(movedEvent?.event?.appointment_date).format('dddd, MMMM Do');
  const oldTString = `${fTimeString(movedEvent?.event?.start_time)} - ${fTimeString(movedEvent?.event?.end_time)}`;
  const newTString = `${fTimeString(movedEvent?.start)} - ${fTimeString(movedEvent?.end)}`;

  useEffect(() => {
    if (isConfirm) {
      const existing = CalendarApptList?.find((ev) => ev.id === movedEvent?.event?.id) ?? {};
      const filtered = CalendarApptList?.filter((ev) => ev.id !== movedEvent?.event?.id);
      dispatch(
        handleApptCalList([
          ...filtered,
          { ...existing, start: movedEvent?.start, end: movedEvent?.end, allDay: movedEvent?.allDay },
        ])
      );
      dispatch(
        ApptDragDrop({
          id: movedEvent?.event?.id,
          obj: {
            // appointment_date: movedEvent?.event?.appointment_date,
            appointment_date: moment(movedEvent?.start).format('DD-MM-YYYY'),
            start_time: fTime24(movedEvent?.start),
            duration: movedEvent?.event?.duration,
            end_time: fTime24(movedEvent?.end),
          },
        })
      );
      if (apptFilterObj?.staff_id?.allow_multiple_appointments === 0) {
        dispatch(handleAptBlockList({ type: 'delete', event: movedEvent?.event }));
      }
      setIsConfirm(false);
      close();
    }
  }, [isConfirm]);

  return (
    <>
      <MuiModal size="xs" text2="Yes" open={open} close={close} isdelete={setIsConfirm}>
        <Typography
          align="center"
          sx={{
            width: '80%',
            margin: 'auto',
          }}
        >{`Are you sure to update appointment ?`}</Typography>
        <Typography
          align="center"
          sx={{
            width: '80%',
            margin: 'auto',
          }}
        >{`${oldTString} to ${newTString}.`}</Typography>
      </MuiModal>
    </>
  );
};

export default ApptDragDropModal;
