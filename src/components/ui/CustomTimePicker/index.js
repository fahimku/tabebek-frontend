import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import PropTypes from 'prop-types';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { fTimeArr } from 'src/utils/formatTime';

// --------------------------------------------------

const timeList = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
const minutesList = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
const tFormateList = ['AM', 'PM'];

const CustomTimePicker = ({ timeValue, getValue, label, disabled }) => {
  const { control, setValue, watch, reset } = useForm({
    h_time: '00',
    m_time: '00',
    f_time: 'AM',
  });

  useEffect(() => {
    if (timeValue) {
      const tArr = fTimeArr(timeValue);
      setValue('h_time', tArr[0]);
      setValue('m_time', tArr[1]);
      setValue('f_time', tArr[2]);
    }
  }, [timeValue]);

// START for reset the UI from internal component
  // useEffect(() => {
  //   if (isReset) {
  //     reset();
  //   }
  // }, [isReset]);
// End for reset the UI from internal component

  const handleChangeTime = (newValue, t) => {
    var tStr = '';
    if (t === 'h') {
      tStr = `${newValue || '00'}:${watch('m_time') || '00'} ${watch('f_time') || ''}`;
    } else if (t === 'm') {
      tStr = `${watch('h_time') || '00'}:${newValue || '00'} ${watch('f_time') || ''}`;
    } else {
      tStr = `${watch('h_time') || '00'}:${watch('m_time') || '00'} ${newValue || ''}`;
    }
    getValue(tStr);
  };

  return (
    <>
      <Box sx={timeFormatStyle}>
        <Box sx={hStyle}>
          <MuiAutoComplete
            label={label}
            name="h_time"
            placeholder=""
            disabled={disabled || false}
            isRequired={true}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={timeList}
            getOptionLabel={(option) => option}
            changehandler={(newValue) => handleChangeTime(newValue, 'h')}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Box>
        <Box sx={mStyle}>
          <MuiAutoComplete
            label=""
            name="m_time"
            placeholder=""
            disabled={disabled || false}
            isRequired={true}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={minutesList}
            getOptionLabel={(option) => option}
            changehandler={(newValue) => handleChangeTime(newValue, 'm')}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Box>
        <Box sx={fStyle}>
          <MuiAutoComplete
            label=""
            name="f_time"
            placeholder=""
            disabled={disabled || false}
            isRequired={true}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option === value}
            list={tFormateList}
            getOptionLabel={(option) => option}
            changehandler={(newValue) => handleChangeTime(newValue, '')}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Box>
      </Box>
    </>
  );
};

export default CustomTimePicker;

CustomTimePicker.propTypes = {
  timeValue: PropTypes.string,
  label: PropTypes.string,
  getValue: PropTypes.func.isRequired,
  disabled: PropTypes.bool,
};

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
  '.MuiOutlinedInput-root.Mui-disabled': {
    borderTopRightRadius: '0',
    borderBottomRightRadius: '0',
    // backgroundColor: '#fbfbfb',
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
  '.MuiOutlinedInput-root.Mui-disabled': {
    borderLeft: 'none',
    borderRight: 'none',
    borderRadius: '0',
    // backgroundColor: '#fbfbfb',
  },
};

const fStyle = {
  minWidth: '33.33%',
  '.Mui-focused .MuiOutlinedInput-notchedOutline': {
    borderTopLeftRadius: '0',
    borderBottomLeftRadius: '0',
  },
  '.MuiOutlinedInput-root.Mui-disabled': {
    borderTopLeftRadius: '0',
    borderBottomLeftRadius: '0',
    // backgroundColor: '#fbfbfb',
  },
};
