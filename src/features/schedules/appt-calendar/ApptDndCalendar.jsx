import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { useDispatch, useSelector } from 'react-redux';
import AddUpdateAppt from '../add-update-appt';
import ApptCalendarEvent from './components/ApptEvent';
import ApptCalendarAgenda from './components/ApptCalendarAgenda';
import ApptCalendarToolBar from './components/ApptCalendarToolBar';
import 'src/assets/ReactBigCalendar.css';
import { dayPropGetter } from './utils/dayPropGetter';
// import { CalendarApptsDayView } from './config/ApptCalendarApi';
import { handleApptCalDate, handleApptCalList } from './config/ApptCalendarSlice';
import AddUpdateAppointment from '../pages/appointments/components/AddUpdateAppointment';
import { openCreateAppointment } from '../pages/appointments/config/AppointmentSlice';
import { handleCalSlot } from '../add-update-appt/config/AddUpdateApptSlice';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const ApptDndCalendar = () => {
  const dispatch = useDispatch();
  const calendarRef = useRef(null);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { apptFilterObj, CalendarApptList, selectedDay, viewType } = useSelector((state) => state.ApptCalendarSlice);

  const rowLength = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0]?.slot_info?.minutes_per_row : 5;
  const doctorList = [
    {
      resourceId: apptFilterObj?.staff_id?.id || '',
      title: apptFilterObj?.staff_id?.name || '',
    },
  ];

  const [openSimpleAppt, setOpenSimpleAppt] = useState(false);
  const [isTempPatient, setIsTempPatient] = useState(false);
  const [tempAptData, setTempAptData] = useState(null);

  const handleSelectSlot = useCallback((selected) => {
    setOpenSimpleAppt(true);
    // console.log(selected, 'selected');
    // dispatch(openCreateAppointment(true));
    dispatch(
      handleCalSlot({
        check: 'time',
        sObj: selected,
      })
    );
  }, []);

  const handleSelectEvent = useCallback((event) => {
    // console.log(event, 'event');
    setOpenSimpleAppt(true);
    // window.alert(event?.title);
  }, []);

  const moveEvent = useCallback(
    ({ event, start, end, isAllDay: droppedOnAllDaySlot = false }) => {
      const { allDay } = event;
      if (!allDay && droppedOnAllDaySlot) {
        event.allDay = true;
      }

      const existing = CalendarApptList.find((ev) => ev.id === event.id) ?? {};
      const filtered = CalendarApptList.filter((ev) => ev.id !== event.id);
      dispatch(handleApptCalList([...filtered, { ...existing, start, end, allDay }]));
    },
    [CalendarApptList]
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
    [CalendarApptList]
  );

  const handleNavigate = (date) => {
    dispatch(handleApptCalDate(date));
  };

  return (
    <>
      <div style={{ height: '75vh' }}>
        <DnDCalendar
          ref={calendarRef}
          localizer={localizer}
          defaultDate={defaultDate}
          events={CalendarApptList}
          resources={doctorList}
          resourceIdAccessor="resourceId"
          resourceTitleAccessor="title"
          startAccessor={(event) => {
            return new Date(event.start);
          }}
          endAccessor={(event) => {
            return new Date(event.end);
          }}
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
          step={15}
          timeslots={rowLength / 5}
          className="custom-time-column"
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

      <AddUpdateAppointment
        isTempPatient={isTempPatient}
        setIsTempPatient={setIsTempPatient}
        tempAptData={tempAptData}
        setTempAptData={setTempAptData}
      />

      {openSimpleAppt && <AddUpdateAppt open={openSimpleAppt} close={() => setOpenSimpleAppt(false)} />}
    </>
  );
};

export default ApptDndCalendar;

// useEffect(() => {
//   if (dataFetchedRef.current) return;
//   dataFetchedRef.current = true;
//   dispatch(ClinicCalendarCreation(moment(selectedDay).format('DD-MM-YYYY')))
//     .unwrap()
//     .then(({ data }) => {
//       if (data?.success && apptFilterObj?.staff_id?.id) {
//         const body = {
//           date: moment(selectedDay).format('DD-MM-YYYY'),
//           patient_id: apptFilterObj?.patient_id,
//           appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
//           practitioner_id: apptFilterObj?.staff_id?.id,
//           sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
//         };
//         dispatch(CalendarApptsDayView(body));
//       }
//     });
// }, []);

// const goToCurrentTime = () => {
//   console.log(calendarRef, 'calendarRef');
//   if (calendarRef?.current) {
//     const now = new Date();
//     calendarRef?.current?.getApi().gotoDate(now);
//   }
// };

// useEffect(() => {
//   goToCurrentTime();
// }, []);
