import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { Box, styled } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import CalendarToolBar from './calendar-tool-bar';
import { getDateFormate, getToday } from 'src/constants/helper';
import { GetAptClinic } from '../config/ClinicalApi';
import CustomWeekView from './CustomWeekView';
import CustomAgendaView from './CustomAgendaView';
import CustomeDayView from './custom-day-view';
import { checkAptColor } from '../ClinicalMain';
import './CustomCalendar.scss';
import AddUpdateAppt from 'src/features/schedules/pages/appointments/add-update-appt';
import { handleCalendarEvent } from '../config/ClinicalSlice';
import { CreateAptClinicCalendar } from './config/ClinicalCalendarApi';

// ------------------------------------------------------

// export const CalendarWrapper = styled('div')(({ theme, bgColor }) => ({
//   '.rbc-event, .rbc-day-slot .rbc-background-event': {
//     border: '1px solid red !important',
//     color: '#000 !important',
//     backgroundColor: `${bgColor} !important`,
//   },
// }));

// ------------------------------------------------------

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

const ClinicalDoctorCalendar = () => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef(false);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { aptClinicList, viewType } = useSelector((state) => state.ClinicalSlice);
  const { calendarInfoObj, calendarSpData } = useSelector((state) => state.ClinicalCalendarSlice);
  //   var evnt = schedules.reduce((acc, user) => acc.concat(user.events), []);
  const [selectedDay, setSelectedDay] = useState(new Date());
  const [openSimpleAppt, setOpenSimpleAppt] = useState(false);
  const [singleEvent, setSingleEvent] = useState(null);
  console.log({ calendarInfoObj, calendarSpData });

  const doctorList = [
    {
      resourceId: userData?.id,
      title: userData?.name,
    },
  ];
  // console.log(aptClinicList?.data, doctorList);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    // const body = {
    //   user_id: userData?.id,
    //   start_date: moment(new Date()).format('DD-MM-YYYY'),
    //   end_date: moment(new Date()).format('DD-MM-YYYY'),
    // };
    dispatch(CreateAptClinicCalendar(moment(new Date()).format('DD-MM-YYYY')));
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

      const existing = aptClinicList?.data.find((ev) => ev.id === event.id) ?? {};
      const filtered = aptClinicList?.data.filter((ev) => ev.id !== event.id);
      dispatch(handleCalendarEvent([...filtered, { ...existing, start, end, allDay }]));
    },
    [aptClinicList?.data]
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
    [aptClinicList?.data]
  );

  // const CustomEventWrapper = ({ event, children, ...props }) => {
  //   console.log({ props });
  //   return (
  //     <CalendarWrapper {...props} onClick={() => props?.onClick()} bgColor={checkAptColor(event?.appointment_status)}>
  //       {children}
  //     </CalendarWrapper>
  //   );
  // };

  const CustomEvent = ({ event }) => {
    // console.log(event, 'ASF');
    const fName = event?.patient_information?.first_name || '';
    const mName = event?.patient_information?.middle_name || '';
    const lName = event?.patient_information?.family_name || '';
    const pName = `${fName} ${mName} ${lName}`;

    return (
      <div>
        {`${event?.appointment_status}: ${pName}, `}
        <span
          style={{
            color: event?.patient_information?.gender === 'Male' ? '#49d364' : '#f33cc7',
          }}
        >
          {event?.patient_information?.gender || ''}
        </span>
      </div>
    );
  };

  // Custom formats for start and end times
  const customFormats = {
    timeGutterFormat: (date, culture, localizer) => localizer.format(date, 'hh:mm A', culture),
    eventTimeRangeFormat: ({ start, end }, culture, localizer) => {
      const startTime = localizer.format(start, 'hh:mm A', culture);
      const endTime = localizer.format(end, 'hh:mm A', culture);
      return `${startTime} - ${endTime}`;
    },
  };
  // const adjustedStartDate = new Date();
  // adjustedStartDate.setHours(dateTimeArr[0], dateTimeArr[1] - 1, dateTimeArr[2], dateTimeArr[3], dateTimeArr[4]);

  return (
    <>
      <Box sx={boxWrapper}>
        <div style={{ height: '75vh' }}>
          <DnDCalendar
            localizer={localizer}
            defaultDate={defaultDate}
            events={aptClinicList?.data}
            resources={doctorList}
            resourceIdAccessor="resourceId"
            resourceTitleAccessor="title"
            startAccessor="start"
            endAccessor="end"
            // formats={customFormats}
            min={calendarInfoObj?.sDate}
            // max={calendarInfoObj?.eDate}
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
              toolbar: (props) => (
                <CalendarToolBar {...props} selectedDay={selectedDay} setSelectedDay={setSelectedDay} />
              ),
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

// const CustomEventWrapper = ({ children }) => (
//   <div
//     style={{
//       display: 'flex',
//       flexDirection: 'column',
//       alignItems: 'flex-start',
//       padding: '1px',
//       borderRadius: '5px',
//       margin: '2px',
//       position: 'relative',
//       // backgroundColor: checkAptColor(event?.appointment_status),
//       height: '50px',
//     }}
//   >
//     <div style={{ fontWeight: 'bold', marginBottom: '5px' }}>
//       {React.Children.toArray(children)[0]}
//     </div>
//     <div style={{ marginLeft: '10px' }}>{React.Children.toArray(children).slice(1)}</div>
//   </div>
// );

// const CustomEventWrapper = ({ children }) => {
//   return (
//     <Box
//       sx={{
//         padding: '1px',
//         borderRadius: '5px',
//         margin: '2px',
//         backgroundColor: 'yellow',
//       }}
//     >
//       {children}
//     </Box>
//   );
// };
