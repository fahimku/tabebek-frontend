
export function convertTo12HourFormat(time24) {
  // Split the time string into hours and minutes
  var timeParts = time24.split(':');
  var hours = parseInt(timeParts[0], 10);
  var minutes = timeParts[1];

  // Determine AM or PM
  var ampm = hours >= 12 ? 'PM' : 'AM';

  // Convert to 12-hour format
  hours = hours % 12;
  hours = hours ? hours : 12; // If hours is 0, set it to 12

  // Create the 12-hour time string
  var time12 = hours + ':' + minutes + ' ' + ampm;

  return time12;
}

export const convertTo24HourFormat = (time12Hour) => {
  const [time, period] = time12Hour.split(' ');
  let [hours, minutes] = time.split(':');

  hours = parseInt(hours, 10);
  minutes = parseInt(minutes, 10);

  if (period === 'PM' && hours !== 12) {
    hours += 12;
  } else if (period === 'AM' && hours === 12) {
    hours = 0;
  }

  return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
};
