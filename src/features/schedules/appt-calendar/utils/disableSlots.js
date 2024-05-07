import moment from 'moment';

export const isDisabledSlot = (date, staffRosterObj) => {
  if (staffRosterObj) {
    if (staffRosterObj?.roster?.available_status) {
      const s = staffRosterObj?.roster?.start_time?.split(':');
      const e = staffRosterObj?.roster?.end_time?.split(':');
      const disabledSTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), s[0], s[1], s[2]);
      const disabledETime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), e[0], e[1], e[2]);
      return date < disabledSTime || date >= disabledETime;
    } else {
      return true;
    }
  } else {
    return true;
  }
};

export const checkDragblockTime = (start, end, arr) => {
  var s1 = moment(start, 'h:mm A').clone().add(1, 'minutes');
  var e1 = moment(end, 'h:mm A').clone().subtract(1, 'minutes');
  const startTime = moment(s1, 'HH:mm');
  const endTime = moment(e1, 'HH:mm');

  const isBlock = arr?.find((i) => {
    const sTime = moment(i?.start_time, 'HH:mm');
    const eTime = moment(i?.end_time, 'HH:mm');
    const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
    const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
    const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
    const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
    return isStart || isEnd || isStart1 || isEnd1;
  });
  return isBlock;
};
