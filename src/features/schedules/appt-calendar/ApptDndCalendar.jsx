import React, { useCallback, useMemo, useRef, useState } from 'react';
import { Calendar, momentLocalizer } from 'react-big-calendar';
import moment from 'moment';
import withDragAndDrop from 'react-big-calendar/lib/addons/dragAndDrop';
import { useDispatch, useSelector } from 'react-redux';
import ApptEvents from './components/ApptEvents';
import ApptCalendarAgenda from './components/ApptCalendarAgenda';
import ApptCalendarToolBar from './components/ApptCalendarToolBar';
import 'src/assets/ReactBigCalendar.css';
import { dayPropGetter } from './utils/dayPropGetter';
import { handleAptBlockList, isRangeBlocked, removeBlockedSlot } from './config/ApptCalendarSlice';
import { handleApptData, handleCalSlot, handleStaffRosterBreak, setApptModal } from '../add-update-appt/config/AddUpdateApptSlice';
import { toast } from 'react-toastify';
import { Box } from '@mui/material';
import { handleCleanData } from '../pages/appointment-classes/config/ApptClassSlice';
import { handleClsObj } from '../class-appointments/config/ClassApptSlice';
import AddUpdateClassAppointment from '../class-appointments/add-update-class-appointment';
import ApptDragDropModal from './components/ApptDragDropModal';
import styled from '@emotion/styled';
import WaitingApptSidemodal from '../class-appointments/waiting-side-modal/WaitingApptSidemodal';
import { handleWaitingAppointmentsFilters } from '../waiting/configs/WaitingAppointmentSlice';

const localizer = momentLocalizer(moment);
const DnDCalendar = withDragAndDrop(Calendar);

// Create styled components for customizing react-big-calendar
const StyledCalendar = styled(DnDCalendar)(({ theme }) => ({
  '& .rbc-toolbar': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
    '& button': {
      color: theme.palette.common.white,
    },
  },
  '& .rbc-month-view': {
    backgroundColor: theme.palette.background.default,
    '& .rbc-header': {
      color: theme.palette.text.primary,
    },
  },
  '& .rbc-event': {
    backgroundColor: theme.palette.secondary.main,
    color: theme.palette.common.white,
    borderRadius: theme.shape.borderRadius,
    padding: theme.spacing(0.5),
  },
  '& .rbc-addons-dnd-resizable': {
    position: 'relative',
    width: '100%',
  },
  // Add more customizations as needed
}));

const StyledWCount = styled('span')(({ theme }) => ({
  cursor: 'pointer',
  margin: '0 5px',
}));

const ApptDndCalendar = () => {
  const dispatch = useDispatch();
  const calendarRef = useRef(null);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const {
    apptFilterObj,
    CalendarApptList,
    selectedDay,
    viewType,
    blockList,
    apptCount,
    apptDocWaitingList,
    staffRosterObj,
  } = useSelector((state) => state.ApptCalendarSlice);

  const { WaitingAppointmentFilters } = useSelector((state) => state.WaitingAppointmentSlice);
  // const ptAppt =
  //   logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0]?.setting?.past_time_appointments?.split(' ');
  // const ptValue = Number(ptAppt[0] || 0);
  // const ptType = ptAppt[1]?.toLowerCase() || '';

  const rowLength =
    logedinBusinessunitList?.length > 0 ? Number(logedinBusinessunitList[0]?.slot_info?.minutes_per_row || 0) : 15;

  // console.log(WaitingAppointmentFilters)

  const [openClassAppt, setOpenClassAppt] = useState(false);
  const [openWAppt, setOpenWAppt] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [movedEvent, setMovedEvent] = useState(null);
  const [dragShow, setDragShow] = useState(false);

  const doctorList = apptFilterObj?.staff_id?.map((item) => {
    var wCount = apptDocWaitingList?.find((i) => i?.resourceId === item?.id)?.waiting_count || 0;
    const singleCount = apptCount[item?.id] || 0;
    const handleWCount = () => {
      dispatch(handleWaitingAppointmentsFilters({ check: 'staff_id', value: item }));
      dispatch(handleWaitingAppointmentsFilters({ check: 'start_date', value: selectedDay }));
      dispatch(handleWaitingAppointmentsFilters({ check: 'end_date', value: selectedDay }));
      setOpenWAppt(true);
    };
    return {
      resourceId: item?.id || '',
      title: (
        <Box sx={staffTitleStyle}>
          <StyledWCount onClick={() => handleWCount()}>{`W - ${wCount}`}</StyledWCount> {`${item?.name} `}{' '}
          <span>{singleCount}</span>
        </Box>
      ),
    };
  });

  const { defaultDate, scrollToTime } = useMemo(
    () => ({
      defaultDate: new Date(selectedDay),
      scrollToTime: new Date(selectedDay),
    }),
    []
  );

  const handleSelectSlot = useCallback(
    (selected) => {
      console.log({ selected });
      if (viewType === 'day' || viewType === 'agenda' || viewType === 'week') {
        dispatch(handleApptData({ check: 'reset' }));
        const isBlocked = isRangeBlocked(selected?.start, selected?.end, selected?.resourceId, blockList);
        if (isBlocked?.status) {
          toast.warn(`This slot is not available. Reason: ${isBlocked?.reason}`);
          return;
        }
        const selectedDocObj = apptFilterObj?.staff_id?.find((i) => i?.id === selected?.resourceId);
        const selectedRoster = staffRosterObj?.practitioner?.find((i) => i?.id === selected?.resourceId);

        var newBlockArr = filterBlockedSlotsByResourceId(blockList, selected?.resourceId);

        dispatch(setApptModal(true));
        dispatch(
          handleStaffRosterBreak({
            type: 'list',
            blockSlots: newBlockArr,
            obj: selectedRoster?.roster_info,
          })
        );
        dispatch(
          handleCalSlot({
            check: 'time',
            sObj: { ...selected, selectedDocObj },
          })
        );
        dispatch(
          handleCalSlot({
            check: 'event',
            sObj: null,
          })
        );
      }
    },
    [blockList, viewType]
  );

  const handleSelectEvent = useCallback(
    (event) => {
      if (viewType === 'day' || viewType === 'agenda' || viewType === 'week') {
        if (event?.appointment_id) {
          // console.log(apptFilterObj?.staff_id, event);
          var selectedDocObj = apptFilterObj?.staff_id?.find((i) => i?.id === event?.resourceId);
          const selectedRoster = staffRosterObj?.practitioner?.find((i) => i?.id === event?.resourceId);
          const newBlockArr = removeBlockedSlot(blockList, event?.resourceId, event?.start, event?.end);
          dispatch(
            handleCalSlot({
              check: 'event',
              sObj: event,
            })
          );

          dispatch(setApptModal(true));
          if (selectedDocObj?.allow_multiple_appointments === 0) {
            dispatch(
              handleStaffRosterBreak({
                type: 'list',
                blockSlots: newBlockArr,
                obj: selectedRoster?.roster_info,
              })
            );
            // if (selectedDocObj?.id) {
            //   dispatch(handleAptBlockList({ type: 'delete', event }));
            // }
          }
        } else if (event?.class_id) {
          dispatch(handleCleanData());
          dispatch(handleClsObj());
          setSelectedEvent(event);
          setOpenClassAppt(true);
        } else {
          toast.warn(`This slot is not available. Reason: ${event?.title}`);
        }
      }
    },
    [viewType, blockList]
  );

  const moveEvent = useCallback(
    ({ event, start, end, isAllDay: droppedOnAllDaySlot = false }) => {
      const isMove = event?.appointment_id && (viewType === 'day' || viewType === 'week');
      let endTime = moment(end);
      let startTime = moment(start);

      // 🛑 Prevent next-day appointments (e.g., ending at 12:15 AM)
      if (endTime.isSameOrAfter(startTime, 'day') && endTime.isBefore(startTime)) {
        toast.warn('Time selection is incorrect: End time cannot be on the next day.');
        return;
      }
      // console.log(endTime.format('hh:mm A'), 'safddsaf');
      // ✅ Adjust end time if it reaches 12:00 AM (set to 11:59 PM)
      if (endTime.format('hh:mm A') === '12:00 AM' && startTime.format('A') === 'PM') {
        endTime = endTime.clone().set({ hour: 23, minute: 59 });
      }
      //  else if (endTime.format('hh:mm A') === '12:59 AM') {
      //   endTime = endTime.clone().set({ hour: 23, minute: 60 });
      // }

      if (isMove) {
        const { allDay } = event;
        if (!allDay && droppedOnAllDaySlot) {
          event.allDay = true;
        }

        // Check if the slot is blocked
        // console.log(start, endTime.toDate(), event?.resourceId, blockList, 'dnd');
        const isBlocked = isRangeBlocked(start, endTime.toDate(), event?.resourceId, blockList);
        if (isBlocked?.status) {
          toast.warn(`This slot is not available. Reason: ${isBlocked?.reason}`);
          return;
        }

        // Check for conflicting events
        const conflictEvent = CalendarApptList?.find(
          (e) => (start >= e?.start && start < e?.end) || (endTime.toDate() > e?.start && endTime.toDate() <= e?.end)
        );
        if (conflictEvent) {
          toast.warn(conflictEvent?.reason);
          return;
        }
        // console.log({ event, start, end: endTime.toDate(), allDay });
        // Apply final time adjustments
        setMovedEvent({ event, start, end: endTime.toDate(), allDay });
        setDragShow(true);
        // var selectedDocObj = apptFilterObj?.staff_id?.find((i) => i?.id === event?.resourceId);
        // const selectedRoster = staffRosterObj?.practitioner?.find((i) => i?.id === event?.resourceId);
        // const newBlockArr = removeBlockedSlot(blockList, event?.resourceId, start, end);
        // console.log({ newBlockArr, selectedDocObj, start, end });
        // if (selectedDocObj?.allow_multiple_appointments === 0) {
        //   dispatch(
        //     handleStaffRosterBreak({
        //       type: 'list',
        //       blockSlots: newBlockArr,
        //       obj: selectedRoster?.roster_info,
        //     })
        //   );
        // }
      }
    },
    [viewType, blockList, CalendarApptList]
  );

  const resizeEvent = useCallback(({ event, start, end }) => {}, []);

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

  const slotPropGetter = useCallback(
    (date, resourceId) => {
      const slotKey = `${date?.toISOString()}_${resourceId}`;
      const selectedRoster = staffRosterObj?.practitioner?.find((i) => i?.id === resourceId);
      if (!selectedRoster?.roster_info?.roster?.available_status) {
        return {
          style: {
            background: 'rgb(216 216 216 / 39%)',
            borderTop: 'none',
            pointerEvents: 'none', // Prevent interactions with disabled slots
            cursor: 'not-allowed',
          },
        };
      } else if (blockList?.has(slotKey)) {
        return {
          style: {
            background: 'rgb(216 216 216 / 39%)',
            borderTop: 'none',
            pointerEvents: 'none', // Prevent interactions with disabled slots
            cursor: 'not-allowed',
          },
        };
      }
      return {};
    },
    [staffRosterObj, blockList]
  );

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
        <StyledCalendar
          ref={calendarRef}
          localizer={localizer}
          defaultDate={defaultDate}
          events={CalendarApptList}
          resources={doctorList}
          resourceIdAccessor="resourceId"
          resourceTitleAccessor="title"
          startAccessor={(event) => {
            return new Date(event?.start);
          }}
          endAccessor={(event) => {
            return new Date(event?.end);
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
              ? event?.service_type_information?.is_allow_colour
                ? event?.service_type_information?.colour || ''
                : event?.appt_status_information?.colour
              : event?.class_id
                ? event?.color || '#ffa4ead9'
                : event?.color || '#c1c1c1';

            return {
              style: {
                border: `1px solid ${isClassClr}`,
                backgroundColor: isClassClr,
                color: event?.appt_status_information?.font_colour,
              },
            };
          }}
        />
      </div>

      <ApptDragDropModal
        open={dragShow}
        close={() => setDragShow(false)}
        movedEvent={movedEvent}
        setMovedEvent={setMovedEvent}
      />

      {/* <AddUpdateAppointment
        isTempPatient={isTempPatient}
        setIsTempPatient={setIsTempPatient}
        tempAptData={tempAptData}
        setTempAptData={setTempAptData}
      /> */}
      {openClassAppt && (
        <AddUpdateClassAppointment open={openClassAppt} close={() => setOpenClassAppt(false)} id={selectedEvent?.id} />
      )}
      {openWAppt && <WaitingApptSidemodal open={openWAppt} close={() => setOpenWAppt(false)} />}
    </>
  );
};

export default ApptDndCalendar;

const filterBlockedSlotsByResourceId = (blockedSlots, resourceId) => {
  const slotsArr = new Map();

  // Iterate over each entry in the blockedSlots map
  blockedSlots?.length > 0 &&
    blockedSlots?.forEach((reason, key) => {
      const [slotTime, practitionerId] = key.split('_'); // Extract the practitionerId from the key

      // If the practitionerId matches the resourceId, add it to the filtered map
      if (parseInt(practitionerId, 10) === resourceId) {
        slotsArr.set(key, reason);
      }
    });

  return slotsArr;
};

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

// console.log(selected, 'selected');
// console.log(selectedDay, 'selectedDay');
// const startDate = moment(selected.start).startOf('week').toDate();
// const endDate = moment(selected.start).endOf('week').toDate();
// console.log(startDate, 'startDate');
// console.log(endDate, 'endDate');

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
//           appointment_status: apptFilterObj?.appt_status?.id === 'All' ? '' : apptFilterObj?.appt_status?.id,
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
