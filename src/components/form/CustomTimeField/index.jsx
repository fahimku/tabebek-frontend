import React, { useState, useEffect } from 'react';
import Autocomplete from '@mui/material/Autocomplete';
import TextField from '@mui/material/TextField';
import { convertTo24HourFormat } from 'src/utils/convertTo12HourFormat';

const convertTimeStringToDate = (timeString) => {
  const [hours, minutes] = timeString && timeString.split(':').map(Number);
  const currentDate = new Date();
  currentDate.setHours(hours, minutes, 0, 0);
  return currentDate;
};

const formatTime = (date) => {
  return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
};

// const generateTimeOptions = (startTime, endTime, timeDifference, disabledTimeSlots, isStartTime, name) => {
  
//   const options = [];
//   let currentDate = convertTimeStringToDate(startTime);

//   while (
//     currentDate.getHours() < convertTimeStringToDate(endTime).getHours() ||
//     (currentDate.getHours() === convertTimeStringToDate(endTime).getHours() &&
//       currentDate.getMinutes() <= convertTimeStringToDate(endTime).getMinutes())
//   ) {
//     const timestamp = new Date(currentDate);
//     const hours = timestamp.getHours().toString().padStart(2, '0');
//     const minutes = timestamp.getMinutes().toString().padStart(2, '0');

//     const rFormattedTime = `${hours}:${minutes}`;

//     // const isDisabled = disabledTimeSlots.some((slot) => {
//     //   const [start, end] = slot.split('-');
//     //   const startDateTime = convertTimeStringToDate(start);
//     //   const endDateTime = convertTimeStringToDate(end);

//     //   if (isStartTime) {
//     //     return (
//     //       (currentDate >= startDateTime && currentDate <= endDateTime) ||
//     //       (currentDate <= startDateTime && startDateTime <= endDateTime)
//     //     );
//     //   } else {
//     //     return (
//     //       (currentDate >= startDateTime && currentDate <= endDateTime) ||
//     //       (currentDate >= startDateTime && currentDate <= endDateTime)
//     //     );
//     //   }
//     // });

//     options.push({
//       value: rFormattedTime,
//       // disabled: name === 'start_time' ? startTime > endTime : endTime < startTime,
//       disabled: false,
//     });

//     currentDate.setMinutes(currentDate.getMinutes() + timeDifference);
//   }

//   return options;
// };
const generateTimeOptions = (startTime, endTime, timeDifference, disabledTimeSlots, isStartTime, name) => {
  const options = [];
  const startDateTime = convertTimeStringToDate(startTime);
  const endDateTime = convertTimeStringToDate(endTime);

  for (
    let currentDate = new Date(startDateTime);
    currentDate <= endDateTime;
    currentDate.setMinutes(currentDate.getMinutes() + timeDifference)
  ) {
    const hours = currentDate.getHours().toString().padStart(2, '0');
    const minutes = currentDate.getMinutes().toString().padStart(2, '0');
    const rFormattedTime = `${hours}:${minutes}`;

    options.push({
      value: rFormattedTime,
      disabled: name === 'start_time' ? rFormattedTime >= endTime : rFormattedTime <= startTime,
    });
  }

  return options;
};


export default function TimeAutocomplete({
  startTime,
  endTime,
  timeDifference,
  inputFieldProps,
  item,
  onChange,
  defaultSelectedTime,
  name,
  disabledTimeSlots,
  isStartTime,
  isSpecialCase,
  specialCase,
  sx, // Pass isStartTime as a prop
}) {
  const [selectedTime, setSelectedTime] = useState(
    defaultSelectedTime ? { value: formatTime(convertTimeStringToDate(defaultSelectedTime)), disabled: false } : null
  );

  const [timeOptions, setTimeOptions] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    setTimeOptions((s) => {
      return s.map((v) => {
        v.disabled = name === 'start_time' ? startTime > endTime : endTime < startTime;
        return v;
      });
    });
  }, [startTime, endTime]);

  useEffect(() => {
    setTimeOptions(
      generateTimeOptions(
        isSpecialCase ? specialCase.start_time : startTime,
        isSpecialCase ? specialCase.end_time : endTime,
        timeDifference,
        disabledTimeSlots ? disabledTimeSlots : [],
        isStartTime,
        name
      )
    );
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    setSelectedTime(
      defaultSelectedTime ? { value: formatTime(convertTimeStringToDate(defaultSelectedTime)), disabled: false } : null
    );
    // Reset selected time when options or defaultSelectedTime change
  }, [startTime, endTime, timeDifference, defaultSelectedTime]);

  return (
    <div>
      <Autocomplete
        id="time-autocomplete"
        options={timeOptions}
        disableClearable={true}
        sx={{
          width: '9.375rem',
          ...sx,
        }}
        value={selectedTime}
        onChange={(_, newValue) => {
          setSelectedTime(newValue);
          onChange({ value: convertTo24HourFormat(newValue.value), name }, item || null);
        }}
        renderInput={(params) => (
          <TextField
            {...params}
            {...inputFieldProps}
            variant="outlined"
            fullWidth
            size="small"
            InputLabelProps={{ shrink: true }}
          />
        )}
        getOptionLabel={(option) => option.value}
        getOptionDisabled={(option) => {
          return name === 'start_time' ? option.value >= endTime : option.value <= startTime;
        }}
      />
    </div>
  );
}
