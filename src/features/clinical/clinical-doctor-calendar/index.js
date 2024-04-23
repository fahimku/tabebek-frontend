import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { Box, styled } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import CalendarToolBar from './calendar-tool-bar';
import CustomWeekView from './CustomWeekView';
import CustomAgendaView from './CustomAgendaView';
import CustomeDayView from './custom-day-view';
import { checkAptColor } from '../ClinicalMain';
import './CustomCalendar.scss';
import { ClinicAppts, ClinicCalendarCreation } from './config/ClinicalCalendarApi';
import { handleCalDate, handleCalendarEvent } from './config/ClinicalCalendarSlice';
import CustomEvent from './custom-event/CustomEvent';
import AddUpdateAppt from 'src/features/schedules/add-update-appt';
import { toast } from 'react-toastify';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const ClinicalDoctorCalendar = () => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { calendarInfoObj, calendarSpData, aptClinicList, selectedDay, viewType } = useSelector(
    (state) => state.ClinicalCalendarSlice
  );

  const [openSimpleAppt, setOpenSimpleAppt] = useState(false);
  const [singleEvent, setSingleEvent] = useState(null);
  // console.log('aptClinicList', aptClinicList);

  const doctorList = [
    {
      resourceId: userData?.id,
      title: userData?.name,
    },
  ];

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(ClinicCalendarCreation(moment(selectedDay).format('DD-MM-YYYY')))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const body = {
            user_id: userData?.id,
            start_date: moment(selectedDay).format('DD-MM-YYYY'),
            end_date: moment(selectedDay).format('DD-MM-YYYY'),
          };
          dispatch(ClinicAppts(body));
        }
      });
  }, []);

  const handleSelectSlot = useCallback((selected) => {
    const currentTime = moment();
    const eightHoursAgo = moment(currentTime).subtract(8, 'hours');
    const selectedAppointmentTime = moment(selected.start);

    if (selectedAppointmentTime.isAfter(eightHoursAgo) && selectedAppointmentTime.isSameOrBefore(currentTime)) {
      toast.warn('Invalid Time');
      return;
      // Here you can proceed to schedule the appointment
    }else{
      
    }

    setOpenSimpleAppt(true);
  }, []);

  const handleSelectEvent = useCallback((event) => {
    return false;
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
        agenda: CustomAgendaView,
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
      <Box sx={boxWrapper}>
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
              toolbar: (props) => <CalendarToolBar {...props} />,
              event: CustomEvent,
              // eventWrapper: (props) => <CustomEventWrapper {...props} />,
            }}
          />
        </div>
      </Box>

      <AddUpdateAppt open={openSimpleAppt} close={() => setOpenSimpleAppt(false)} />
    </>
  );
};

export default ClinicalDoctorCalendar;
