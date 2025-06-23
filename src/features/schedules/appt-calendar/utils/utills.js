export const getEventColor = (event) => {
  var bgColor = '';
  var clr = '#000000';
  if (event?.appointment_id) {
    const sInfo = event?.appt_status_information;

    // 1. If "Allow Color II" is on, use status color
    if (sInfo?.is_allow_colour_two) {
      bgColor = sInfo?.colour;
      clr = sInfo?.font_colour;
    } else if (event?.service_type_information?.is_allow_colour) {
      // 2. If service type color is allowed, use it
      bgColor = event?.service_type_information?.colour || '#ccc';
      clr = event?.service_type_information?.font_colour;
    } else {
      // 3. Otherwise, use appointment status color
      bgColor = sInfo?.colour || '#ccc';
      clr = sInfo?.font_colour;
    }
  } else if (event?.class_id) {
    // 4. If it's a class event, use its color or fallback
    bgColor = event?.color || '#ffa4ead9';
  } else {
    bgColor = event?.color || '#c1c1c1';
  }

  return {
    bgColor,
    clr,
  };
};
