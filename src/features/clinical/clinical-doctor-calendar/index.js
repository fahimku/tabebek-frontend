import React, { useCallback, useMemo, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { Box } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { openCreateAppointment } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import { useDispatch } from 'react-redux';
import AddUpdateAppt from 'src/features/schedules/pages/appointments/add-update-appt';
import { events, schedules } from 'src/utils/mock';
import CalendarToolBar from './calendar-tool-bar';

// ------------------------------------------------------

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const ClinicalDoctorCalendar = () => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { aptClinicList } = useSelector((state) => state.ClinicalSlice);
  //   var evnt = schedules.reduce((acc, user) => acc.concat(user.events), []);
  const [myEvents, setEvents] = useState(events);
  const [selectedDay, setSelectedDay] = useState(new Date());
  const [openSimpleAppt, setOpenSimpleAppt] = useState(false);
  // console.log(myEvents);

  const doctorList = [
    {
      id: userData?.id,
      title: userData?.name,
    },
  ];
  // console.log(aptClinicList, doctorList);

  const handleSelectSlot = useCallback(
    (selected) => {
      // console.log(selected);
      setOpenSimpleAppt(true);
      //   const title = window.prompt('New Event name');
      //   if (title) {
      //     setEvents((prev) => [
      //       ...prev,
      //       { id: prev?.id + 1, start: selected?.start, end: selected?.end, title, resourceId: selected?.resourceId },
      //     ]);
      //   }
    },
    [setEvents]
  );

  const handleSelectEvent = useCallback((event) => window.alert(event.title), []);

  const moveEvent = useCallback(
    ({ event, start, end, isAllDay: droppedOnAllDaySlot = false }) => {
      const { allDay } = event;
      if (!allDay && droppedOnAllDaySlot) {
        event.allDay = true;
      }

      setEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end, allDay }];
      });
    },
    [setEvents]
  );

  const resizeEvent = useCallback(
    ({ event, start, end }) => {
      setEvents((prev) => {
        const existing = prev.find((ev) => ev.id === event.id) ?? {};
        const filtered = prev.filter((ev) => ev.id !== event.id);
        return [...filtered, { ...existing, start, end }];
      });
    },
    [setEvents]
  );

  const { defaultDate, scrollToTime } = useMemo(
    () => ({
      defaultDate: new Date(2024, 3, 12),
      scrollToTime: new Date(1970, 1, 1, 6),
    }),
    []
  );
  const handleDateChange = (e) => {
    setSelectedDay(new Date(e.target.value));
  };
  const CustomToolbar = ({ label }) => (
    <div>
      <span>{label}</span>
      {/* Add additional custom toolbar elements here */}
      <button onClick={() => console.log('Custom button clicked')}>Custom Button</button>
    </div>
  );
  return (
    <>
      {/* <label htmlFor="dateInput">Select a Date:</label>
      <input type="date" id="dateInput" value={selectedDay.toISOString().split('T')[0]} onChange={handleDateChange} /> */}
      <Box sx={boxWrapper}>
        <div style={{ height: '80vh' }}>
          <DnDCalendar
            localizer={localizer}
            //   defaultDate={defaultDate}
            events={aptClinicList?.data}
            resources={doctorList}
            resourceIdAccessor="id"
            resourceTitleAccessor="title"
            startAccessor="start"
            endAccessor="end"
            onSelectEvent={handleSelectEvent}
            onSelectSlot={handleSelectSlot}
            selectable
            date={selectedDay}
            onNavigate={(date) => {
              setSelectedDay(date);
            }}
            scrollToTime={scrollToTime}
            onEventDrop={moveEvent}
            onEventResize={resizeEvent}
            popup
            resizable={true}
            showMultiDayTimes
            defaultView="day"
            dayLayoutAlgorithm="no-overlap"
            step={5}
            timeslots={3}
            //   draggableAccessor={(event) => true}
            //   className={styles.customCalendar}
            style={{
              flexGrow: 1,
            }}
            // components={{
            //   toolbar: CalendarToolBar,
            // }}
          />
        </div>
      </Box>
    </>
  );
};

export default ClinicalDoctorCalendar;
