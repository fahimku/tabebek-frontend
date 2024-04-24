import { format, getTime, formatDistanceToNow } from 'date-fns';
import moment from 'moment';

// ----------------------------------------------------------------------

export function fDate(date) {
  return format(new Date(date), 'dd MMMM yyyy');
}

export function fDateTime(date) {
  return format(new Date(date), 'dd MMM yyyy HH:mm');
}

export function fTimestamp(date) {
  return getTime(new Date(date));
}

export function fDateTimeSuffix(date) {
  return format(new Date(date), 'dd/MM/yyyy hh:mm p');
}

export function fToNow(date) {
  return formatDistanceToNow(new Date(date), {
    addSuffix: true,
  });
}

export function fTimeString(timeString) {
  const [hourString, minute] = timeString?.split(':');
  const hour = +hourString % 24;
  return (hour % 12 || 12) + ':' + minute + (hour < 12 ? ' AM' : ' PM');
}

export function fTimeArr(timeString) {
  const splitArr1 = timeString?.split(' ');
  const [h, m] = splitArr1[0]?.split(':');
  const newTArr = [h, m, splitArr1[1]];
  return newTArr;
}

export function fTime24(timeString) {
  var time = moment(timeString, 'h:mm A');
  var time24Format = time.format('HH:mm');
  return time24Format;
}
