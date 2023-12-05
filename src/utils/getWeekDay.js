export const getDayOfWeek = (dateString) => {
  // Parse the date string into a Date object
  var parts = dateString.split('-');
  var day = parseInt(parts[0], 10);
  var month = parseInt(parts[1], 10) - 1; // Months are 0-based in JavaScript
  var year = parseInt(parts[2], 10);

  var inputDate = new Date(year, month, day);

  // Days of the week (0-6, where 0 is Sunday and 6 is Saturday)
  var daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

  // Get the day of the week for the input date
  var dayOfWeek = daysOfWeek[inputDate.getDay()];

  return dayOfWeek;
};
