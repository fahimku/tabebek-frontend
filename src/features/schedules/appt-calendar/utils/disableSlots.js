import moment from 'moment';

export const isDisabledSlot = (date, staffRosterObj, resourceId) => {
  const practitioner = staffRosterObj?.practitioner?.find((i) => i.id === resourceId);

  if (practitioner?.roster_info?.roster?.available_status) {
    const roster = practitioner.roster_info.roster;

    const [startHour, startMinute, startSecond] = roster.start_time.split(':').map(Number);
    const [endHour, endMinute, endSecond] = roster.end_time.split(':').map(Number);

    const startTime = new Date(
      date.getFullYear(),
      date.getMonth(),
      date.getDate(),
      startHour,
      startMinute,
      startSecond || 0
    );
    const endTime = new Date(date.getFullYear(), date.getMonth(), date.getDate(), endHour, endMinute, endSecond || 0);

    // Disable if outside practitioner's available time
    return date < startTime || date >= endTime;
  }

  // If available_status is false or data is missing, disable slot
  return true;
};

export const checkDragblockTime = (start, end, arr) => {
  var s1 = moment(start, 'h:mm A').clone().add(1, 'minutes');
  var e1 = moment(end, 'h:mm A').clone().subtract(1, 'minutes');
  const startTime = moment(s1, 'HH:mm');
  const endTime = moment(e1, 'HH:mm');
  // console.log({ startTime, endTime });

  const isBlock = arr?.find((i) => {
    if (i?.start_time && i?.end_time) {
      const ss = i?.start_time?.split(':');
      const ee = i?.end_time?.split(':');
      const disabledSTime = new Date(start.getFullYear(), start.getMonth(), start.getDate(), ss[0], ss[1]);
      const disabledETime = new Date(end.getFullYear(), end.getMonth(), end.getDate(), ee[0], ee[1]);

      const sTime = moment(moment(disabledSTime, 'h:mm A'), 'HH:mm');
      const eTime = moment(moment(disabledETime, 'h:mm A'), 'HH:mm');
      // console.log({ start, end });

      const isStart = startTime.isBetween(sTime, eTime) || startTime.isSame(sTime, eTime);
      const isEnd = endTime.isBetween(sTime, eTime) || endTime.isSame(sTime, eTime);
      const isStart1 = sTime.isBetween(startTime, endTime) || sTime.isSame(startTime, endTime);
      const isEnd1 = eTime.isBetween(startTime, endTime) || eTime.isSame(startTime, endTime);
      // console.log({ isStart, isEnd, isStart1, isEnd1 });
      return isStart || isEnd || isStart1 || isEnd1;
    }
  });
  return isBlock;
};
