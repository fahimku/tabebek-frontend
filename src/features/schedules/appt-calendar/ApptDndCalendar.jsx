import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { Box, styled } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import AddUpdateAppt from '../add-update-appt';
import ApptCalendarEvent from './components/ApptEvent';
import ApptCalendarAgenda from './components/ApptCalendarAgenda';
import {
  ClinicAppts,
  ClinicCalendarCreation,
} from 'src/features/clinical/clinical-doctor-calendar/config/ClinicalCalendarApi';
import ApptCalendarToolBar from './components/ApptCalendarToolBar';
import {
  handleCalDate,
  handleCalendarEvent,
} from 'src/features/clinical/clinical-doctor-calendar/config/ClinicalCalendarSlice';
import 'src/assets/ReactBigCalendar.css';
import { dayPropGetter } from './utils/dayPropGetter';
import { CalendarApptsDayView } from './config/ApptCalendarApi';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const ApptDndCalendar = () => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { calendarInfoObj, calendarSpData, aptClinicList, selectedDay, viewType } = useSelector(
    (state) => state.ClinicalCalendarSlice
  );
  const { apptFilterObj } = useSelector((state) => state.ApptCalendarSlice);

  const [openSimpleAppt, setOpenSimpleAppt] = useState(false);
  const [singleEvent, setSingleEvent] = useState(null);

  const doctorList = [
    {
      resourceId: userData?.id || '',
      title: userData?.name || '',
    },
  ];

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(ClinicCalendarCreation(moment(selectedDay).format('DD-MM-YYYY')))
      .unwrap()
      .then(({ data }) => {
        if (data?.success && apptFilterObj?.staff_id?.id) {
          const body = {
            date: moment(selectedDay).format('DD-MM-YYYY'),
            patient_id: apptFilterObj?.patient_id,
            appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
            practitioner_id: apptFilterObj?.staff_id?.id,
            sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
          };
          dispatch(CalendarApptsDayView(body));
        }
      });
  }, []);

  const handleSelectSlot = useCallback((selected) => {
    setOpenSimpleAppt(true);
  }, []);

  const handleSelectEvent = useCallback((event) => {
    // console.log(event);
    setSingleEvent(event);
    setOpenSimpleAppt(true);
    // window.alert(event?.title);
  }, []);

  const moveEvent = useCallback(
    ({ event, start, end, isAllDay: droppedOnAllDaySlot = false }) => {
      const { allDay } = event;
      if (!allDay && droppedOnAllDaySlot) {
        event.allDay = true;
      }

      const existing = aptClinicList.find((ev) => ev.id === event.id) ?? {};
      const filtered = aptClinicList.filter((ev) => ev.id !== event.id);
      dispatch(handleCalendarEvent([...filtered, { ...existing, start, end, allDay }]));
    },
    [aptClinicList]
  );

  const resizeEvent = useCallback(({ event, start, end }) => {}, []);

  const { defaultDate, scrollToTime } = useMemo(
    () => ({
      defaultDate: new Date(selectedDay),
      scrollToTime: new Date(1970, 1, 1, 6),
    }),
    []
  );

  const { views, ...otherProps } = useMemo(
    () => ({
      views: {
        month: true,
        week: true,
        day: true,
        agenda: ApptCalendarAgenda,
      },
      // ... other props
    }),
    [aptClinicList]
  );

  const handleNavigate = (date) => {
    dispatch(handleCalDate(date));
  };

  return (
    <>
      <div style={{ height: '75vh' }}>
        <DnDCalendar
          localizer={localizer}
          defaultDate={defaultDate}
          events={aptClinicList}
          resources={doctorList}
          resourceIdAccessor="resourceId"
          resourceTitleAccessor="title"
          startAccessor="start"
          endAccessor="end"
          // formats={customFormats}
          min={calendarInfoObj?.sDate}
          max={calendarInfoObj?.eDate}
          onSelectEvent={handleSelectEvent}
          onSelectSlot={handleSelectSlot}
          selectable
          date={selectedDay}
          onNavigate={(date) => handleNavigate(date)}
          scrollToTime={scrollToTime}
          onEventDrop={moveEvent}
          onEventResize={resizeEvent}
          popup
          resizable
          showMultiDayTimes={true}
          defaultView={viewType}
          dayLayoutAlgorithm="no-overlap"
          step={5}
          timeslots={calendarInfoObj?.slotTime}
          className="custom-time-column"
          // draggableAccessor={(event) => true}
          style={{
            flexGrow: 1,
          }}
          views={views}
          components={{
            toolbar: (props) => <ApptCalendarToolBar {...props} />,
            event: ApptCalendarEvent,
            // eventWrapper: (props) => <CustomEventWrapper {...props} />,
          }}
          dayPropGetter={() => dayPropGetter(viewType)}
        />
      </div>

      <AddUpdateAppt open={openSimpleAppt} close={() => setOpenSimpleAppt(false)} />
    </>
  );
};

export default ApptDndCalendar;
