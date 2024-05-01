import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { useDispatch, useSelector } from 'react-redux';
import AddUpdateAppt from '../add-update-appt';
import ApptEvents from './components/ApptEvents';
import ApptCalendarAgenda from './components/ApptCalendarAgenda';
import ApptCalendarToolBar from './components/ApptCalendarToolBar';
import 'src/assets/ReactBigCalendar.css';
import { dayPropGetter } from './utils/dayPropGetter';
// import { CalendarApptsDayView } from './config/ApptCalendarApi';
import { handleApptCalList, handleAptBlockList } from './config/ApptCalendarSlice';
import AddUpdateAppointment from '../pages/appointments/components/AddUpdateAppointment';
// import { openCreateAppointment } from '../pages/appointments/config/AppointmentSlice';
import { handleCalSlot, setApptModal } from '../add-update-appt/config/AddUpdateApptSlice';
// import { ViewSingleAppt } from '../add-update-appt/config/AddUpdateApptApi';
import { toast } from 'react-toastify';
import { apptColor } from 'src/utils/apptColor';
import { linerStruc } from '../styles';
import { Box } from '@mui/material';
import { handleCleanData } from '../pages/appointment-classes/config/ApptClassSlice';
import { handleClsObj } from '../class-appointments/config/ClassApptSlice';
import AddUpdateClassAppointment from '../class-appointments/add-update-class-appointment';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const ApptDndCalendar = () => {
  const dispatch = useDispatch();
  const calendarRef = useRef(null);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { apptFilterObj, CalendarApptList, selectedDay, viewType, staffRosterObj, apptCount } = useSelector(
    (state) => state.ApptCalendarSlice
  );
  const { apptModal } = useSelector((state) => state.AddUpdateApptSlice);

  const rowLength =
    logedinBusinessunitList?.length > 0 ? Number(logedinBusinessunitList[0]?.slot_info?.minutes_per_row || 0) : 60;
  const docTitle = (
    <Box sx={staffTitleStyle}>
      {`${apptFilterObj?.staff_id?.name} `} <span>{apptCount}</span>
    </Box>
  );
  const doctorList = [
    {
      resourceId: apptFilterObj?.staff_id?.id || '',
      title: docTitle || '',
    },
  ];
  // console.log(viewType, 'CalendarApptList');

  const [isTempPatient, setIsTempPatient] = useState(false);
  const [tempAptData, setTempAptData] = useState(null);
  const [openClassAppt, setOpenClassAppt] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);

  // Function to determine if a specific time slot should be disabled
  const isDisabledSlot = (date) => {
    if (staffRosterObj) {
      if (staffRosterObj?.roster?.available_status) {
        const s = staffRosterObj?.roster?.start_time?.split(':');
        const e = staffRosterObj?.roster?.end_time?.split(':');
        const disabledSTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
        const disabledETime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
        return date < disabledSTime || date >= disabledETime;
      } else {
        return false;
      }
    } else return false;
  };

  const handleSelectSlot = useCallback(
    (selected) => {
      if (viewType === 'day' || viewType === 'agenda' || viewType === 'week') {
        // console.log(selected, 'selected');
        // console.log(selectedDay, 'selectedDay');
        const startDate = moment(selected.start).startOf('week').toDate();
        const endDate = moment(selected.start).endOf('week').toDate();
        // console.log(startDate, 'startDate');
        // console.log(endDate, 'endDate');

        if (isDisabledSlot(selected?.start)) toast.warn('This time is out of schedule.');
        else {
          dispatch(setApptModal(true));
          dispatch(
            handleCalSlot({
              check: 'time',
              sObj: selected,
            })
          );
          dispatch(
            handleCalSlot({
              check: 'event',
              sObj: null,
            })
          );
        }
      }
    },
    [staffRosterObj, viewType]
  );

  const handleSelectEvent = useCallback(
    (event) => {
      if (viewType === 'day' || viewType === 'agenda' || viewType === 'week') {
        if (event?.appointment_id) {
          dispatch(setApptModal(true));
          dispatch(
            handleCalSlot({
              check: 'event',
              sObj: event,
            })
          );
          if (apptFilterObj?.staff_id?.allow_multiple_appointments === 0) {
            dispatch(handleAptBlockList({ type: 'delete', id: event?.id }));
          }
        } else if (event?.class_id) {
          dispatch(handleCleanData());
          dispatch(handleClsObj());
          setSelectedEvent(event);
          setOpenClassAppt(true);
        } else {
          toast.warn(event?.title);
        }
      }
    },
    [viewType]
  );

  const moveEvent = useCallback(
    ({ event, start, end, isAllDay: droppedOnAllDaySlot = false }) => {
      const isMove = (event?.appointment_id || event?.class_id) && (viewType === 'day' || viewType === 'agenda');
      if (isMove) {
        const { allDay } = event;
        if (!allDay && droppedOnAllDaySlot) {
          event.allDay = true;
        }

        const existing = CalendarApptList?.find((ev) => ev.id === event.id) ?? {};
        const filtered = CalendarApptList?.filter((ev) => ev.id !== event.id);
        dispatch(handleApptCalList([...filtered, { ...existing, start, end, allDay }]));
      }
    },
    [viewType, CalendarApptList]
  );

  const resizeEvent = useCallback(({ event, start, end }) => {}, []);

  const { defaultDate, scrollToTime } = useMemo(
    () => ({
      defaultDate: new Date(selectedDay),
      scrollToTime: new Date(selectedDay),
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

  const slotPropGetter = (date) => {
    if (isDisabledSlot(date)) {
      return {
        // className: 'disabled-slot', // Add custom CSS class for disabled slots
        style: {
          background: 'rgb(216 216 216 / 39%)',
          borderTop: 'none',
        },
      };
    }
    return {};
  };

  const slotGroupPropGetter = useCallback(
    () => ({
      style: {
        minHeight: rowLength * 3.2, //  1 hour = 192px that is 3.2 for 1 minute
      },
    }),
    []
  );

  const handleRangeChange = (range) => {
    // console.log(range);
  };

  const handleSlot = (event) => {
    // console.log(event);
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
          onSelecting={handleSlot}
          selectable
          date={selectedDay}
          scrollToTime={scrollToTime}
          onEventDrop={moveEvent}
          onEventResize={resizeEvent}
          popup={false}
          showAllEvents={true}
          resizable
          showMultiDayTimes={true}
          defaultView={viewType}
          dayLayoutAlgorithm="no-overlap"
          // step={rowLength}
          // timeslots={2}
          step={rowLength % 2 === 0 ? rowLength / 2 : rowLength}
          timeslots={rowLength === 15 ? 1 : 2}
          className="custom-time-column"
          style={{
            flexGrow: 1,
          }}
          views={views}
          components={{
            toolbar: (props) => <ApptCalendarToolBar {...props} />,
            event: ApptEvents,
            // eventWrapper: (props) => <CustomEventWrapper {...props} />,
          }}
          // allDayMaxRows={CalendarApptList?.length}
          onRangeChange={handleRangeChange}
          dayPropGetter={() => dayPropGetter(viewType)}
          slotGroupPropGetter={slotGroupPropGetter}
          slotPropGetter={slotPropGetter}
          eventPropGetter={(event, start, end, isSelected) => {
            const isClassClr = event?.appointment_id
              ? apptColor(event?.appointment_status)
              : event?.class_id
                ? '#ffa4ead9'
                : event?.color || '#c1c1c1';
            return {
              style: {
                border: `1px solid ${isClassClr}`,
                backgroundColor: isClassClr,
              },
            };
          }}
        />
      </div>

      <AddUpdateAppointment
        isTempPatient={isTempPatient}
        setIsTempPatient={setIsTempPatient}
        tempAptData={tempAptData}
        setTempAptData={setTempAptData}
      />
      {apptModal && <AddUpdateAppt />}
      {openClassAppt && (
        <AddUpdateClassAppointment open={openClassAppt} close={() => setOpenClassAppt(false)} id={selectedEvent?.id} />
      )}
    </>
  );
};

export default ApptDndCalendar;

const staffTitleStyle = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  span: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    minWidth: '20px',
    minHeight: '20px',
    background: '#98e598',
    borderRadius: '5px',
    marginLeft: '10px',
    color: '#04880b',
    background: '#1aff1a78',
    paddingLeft: '3px',
    paddingRight: '3px',
  },
};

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
