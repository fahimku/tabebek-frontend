import { Box, FormControl, Grid, InputLabel, MenuItem, Select } from '@mui/material';
import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';

const TestingTimeField = () => {
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    time_h: '',
    time_m: '',
    time_formate: 'AM',
  });

  const timeList = ['00', '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'];
  const minutesList = ['00', '05', '10', '15', '20', '25', '30', '35', '40', '45', '50', '55'];
  const tFormateList = ['AM', 'PM'];
  return (
    <>
      <Grid container>
        <Grid item xs={12} md={4}>
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              //   border: '1px solid #bfbfbf',
              //   borderRadius: '5px',
              '.MuiFormControl-root': {},
            }}
          >
            <Box
              sx={{
                minWidth: '6%',
                '.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderTopRightRadius: '0',
                  borderBottomRightRadius: '0',
                },
              }}
            >
              <MuiSelect
                label="HH"
                name="time_h"
                control={control}
                rules={{
                  required: false,
                }}
              >
                {timeList.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
            <Box
              sx={{
                borderRight: '1px solid #dcdcdc',
                borderLeft: '1px solid #dcdcdc',
                minWidth: '6%',
                '.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderLeft: 'none',
                  borderRight: 'none',
                  borderRadius: '0',
                },
              }}
            >
              <MuiSelect
                label="MM"
                name="time_m"
                control={control}
                rules={{
                  required: false,
                }}
              >
                {minutesList.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
            <Box
              sx={{
                minWidth: '6%',
                '.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderTopLeftRadius: '0',
                  borderBottomLeftRadius: '0',
                },
              }}
            >
              <MuiSelect
                label={watch('time_formate') || 'AM'}
                name="time_formate"
                control={control}
                rules={{
                  required: false,
                }}
              >
                {tFormateList.map((option) => (
                  <MenuItem key={option} value={option}>
                    {option}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Box>
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default TestingTimeField;
