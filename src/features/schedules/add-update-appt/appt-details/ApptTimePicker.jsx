import { Box } from '@mui/material';
import React, { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { fTimeString } from 'src/utils/formatTime';

// --------------------------------------------------

const timeList = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
const minutesList = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
const tFormateList = ['AM', 'PM'];

const ApptTimePicker = ({ timeValue, getValue }) => {
  const { control, setValue, watch } = useForm({
    h_time: '00',
    m_time: '00',
    f_time: 'AM',
  });

  useEffect(() => {
    if (timeValue) {
      const newTime = fTimeString(timeValue);
      console.log(newTime);
      // setValue('h_time');
    } else {
      const tString = `${watch('h_time') || '00'}:${watch('m_time') || '00'} ${watch('f_time') || 'AM'}`;
      getValue(tString);
    }
  }, [watch('h_time'), watch('m_time'), watch('f_time')]);

  return (
    <>
      <Box sx={timeFormatStyle}>
        <Box sx={hStyle}>
          <MuiAutoComplete
            label="HH"
            name="h_time"
            placeholder=""
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={timeList}
            getOptionLabel={(option) => option}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Box>
        <Box sx={mStyle}>
          <MuiAutoComplete
            label="MM"
            name="m_time"
            placeholder=""
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={minutesList}
            getOptionLabel={(option) => option}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Box>
        <Box sx={fStyle}>
          <MuiAutoComplete
            label=""
            name="f_time"
            placeholder=""
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={tFormateList}
            getOptionLabel={(option) => option}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Box>
      </Box>
    </>
  );
};

export default ApptTimePicker;

const timeFormatStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  width: '100%',
};

const hStyle = {
  minWidth: '33.33%',
  '.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderTopRightRadius: '0',
    borderBottomRightRadius: '0',
  },
};

const mStyle = {
  borderRight: '1px solid #dcdcdc',
  borderLeft: '1px solid #dcdcdc',
  minWidth: '33.33%',
  '.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderLeft: 'none',
    borderRight: 'none',
    borderRadius: '0',
  },
};

const fStyle = {
  minWidth: '33.33%',
  '.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderTopLeftRadius: '0',
    borderBottomLeftRadius: '0',
  },
};
