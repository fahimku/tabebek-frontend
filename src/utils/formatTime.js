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
  if (timeString) {
    // console.log(timeString, 'timeString');
    // const [hourString, minute] = timeString?.split(':');
    // const hour = +hourString % 24;
    // var hValue = hour % 12 === 0 ? 12 : hour < 10 ? `0${hour}` : hour;
    // return `${hValue}:${minute}${hour < 12 ? ' AM' : ' PM'}`;
    var time = moment(timeString, 'HH:mm');
    return time.format('hh:mm A');
  } else {
    return '';
  }
}

export function fTimeArr(timeString) {
  if (timeString) {
    const splitArr1 = timeString?.split(' ');
    const [h, m] = splitArr1[0]?.split(':');
    const newTArr = [h, m, splitArr1[1]];
    return newTArr;
  } else {
    return '';
  }
}

export function fTime24(timeString) {
  if (timeString) {
    var time = moment(timeString, 'h:mm A');
    var time24Format = time.format('HH:mm');
    return time24Format;
  } else {
    return '';
  }
}
