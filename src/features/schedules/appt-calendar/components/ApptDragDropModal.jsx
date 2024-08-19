import { Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { handleAptBlockList, handleAptList } from '../config/ApptCalendarSlice';
import { useDispatch } from 'react-redux';
import { ApptDragDrop } from '../config/ApptCalendarApi';
import { fTime24, fTimeString } from 'src/utils/formatTime';
import moment from 'moment';
import { t } from 'i18next';

const ApptDragDropModal = ({ open, close, movedEvent, setMovedEvent }) => {
  const dispatch = useDispatch();
  const { apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);
  const [isConfirm, setIsConfirm] = useState(false);

  //   const fDate = moment(movedEvent?.event?.appointment_date).format('dddd, MMMM Do');
  const oldTString = `${fTimeString(movedEvent?.event?.start_time)} - ${fTimeString(movedEvent?.event?.end_time)}`;
  const newTString = `${fTimeString(movedEvent?.start)} - ${fTimeString(movedEvent?.end)}`;

  useEffect(() => {
    if (isConfirm) {
      const newAptObj = {
        ...movedEvent?.event,
        start: movedEvent?.start,
        end: movedEvent?.end,
        start_time: fTime24(movedEvent?.start),
        end_time: fTime24(movedEvent?.end),
        allDay: movedEvent?.allDay,
      };
      dispatch(
        handleAptList({
          type: 'addUpdate',
          newAptObj,
        })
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
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (apptFilterObj?.staff_id?.allow_multiple_appointments === 0) {
              dispatch(
                handleAptBlockList({
                  type: 'update',
                  eventId: movedEvent?.event?.id,
                  newObj: {
                    start_time: fTime24(movedEvent?.start),
                    end_time: fTime24(movedEvent?.end),
                  },
                })
              );
            }
          }
        });
      setIsConfirm(false);
      setMovedEvent(null);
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
        >
          {t('are_you_sure_to_update_appt')}
        </Typography>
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
