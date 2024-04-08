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

// const CustomEventWrapper = ({ event, children, ...props }) => {
//   console.log({ props });
//   return (
//     <CalendarWrapper {...props} onClick={() => props?.onClick()} bgColor={checkAptColor(event?.appointment_status)}>
//       {children}
//     </CalendarWrapper>
//   );
// };

// ------------------------------------------------------

// export const CalendarWrapper = styled('div')(({ theme, bgColor }) => ({
//   '.rbc-event, .rbc-day-slot .rbc-background-event': {
//     border: '1px solid red !important',
//     color: '#000 !important',
//     backgroundColor: `${bgColor} !important`,
//   },
// }));

// ------------------------------------------------------

// ['clinicCalendar/ClinicAppts/fulfilled']: (state, { payload: { data, status } }) => {
//   if (status === 200) {
//     var newArr = data?.data?.map((i) => {
//       var pName = `${i?.patient_information?.first_name || ''} ${i?.patient_information?.middle_name || ''} ${i?.patient_information?.family_name || ''}`;

//       // var date = new Date(i?.appointment_date);
//       // const timeInMiliSeconds = toSeconds(i?.start_time);
//       // const durationInMiliSeconds = Number(i?.duration) * 60;
//       // const endTime = toHoursAndMinutes(timeInMiliSeconds + durationInMiliSeconds);

//       // var sDateArr = fCalendarDate(date, i?.start_time)?.fDate;
//       // var eDateArr = fCalendarDate(date, endTime)?.fDate;

//       var dateArr = i?.appointment_date?.split('-')?.map(Number);
//       const [hourString, minute] = i?.start_time.split(':');
//       const hour = +hourString % 24;
//       const newTimeStr = (hour % 12 || 12) + ':' + minute;
//       var timeArr = newTimeStr?.split(':')?.map(Number);
//       var dateTimeArr = dateArr.concat(timeArr);
//       var startDate = new Date(dateTimeArr[0], dateTimeArr[1] - 1, dateTimeArr[2], dateTimeArr[3], dateTimeArr[4]);

//       const newTime = toHoursAndMinutes(toSeconds(i?.start_time) + i?.duration * 60);
//       const [hString, min] = newTime.split(':');
//       const newhour = +hString % 24;
//       const newTStr = (newhour % 12 || 12) + ':' + min;
//       var timeArr = newTStr?.split(':')?.map(Number);
//       var newDateTArr = dateArr.concat(timeArr);
//       var endDate = new Date(newDateTArr[0], newDateTArr[1] - 1, newDateTArr[2], newDateTArr[3], newDateTArr[4]);

//       var startDate = fCalendarDate(i?.appointment_date, i?.start_time);
//       const timeInMiliSeconds = toSeconds(i?.start_time);
//       const durationInMiliSeconds = Number(i?.duration) * 60;
//       const timeInHours = toHoursAndMinutes(timeInMiliSeconds + durationInMiliSeconds);
//       var endDate = fCalendarDate(i?.appointment_date, timeInHours);

//       return {
//         ...i,
//         title: pName,
//         start: startDate,
//         end: endDate,
//       };
//     });
//     state.aptClinicList = newArr;
//   }
// },
