import moment from 'moment';

export function fCalendarDate(date, time) {
  const [hourString, minute] = time?.split(':');
  const hour = +hourString % 24;
  const tStr = (hour % 12 || 12) + ':' + minute;
  var dateArr = moment(date).format('DD-MM-YYYY')?.split('-')?.map(Number);
  var timeArr = tStr?.split(':')?.map(Number);
  var dateTimeArr = dateArr.concat(timeArr);
  var fDate = new Date(dateTimeArr[0], dateTimeArr[1] - 1, dateTimeArr[2], dateTimeArr[3], dateTimeArr[4]);
  console.log({ tStr, dateArr, timeArr, dateTimeArr, fDate });
  return { fDate, dateTimeArr };
}
