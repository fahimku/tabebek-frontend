import styled from '@emotion/styled';
import { Grid, Stack, Switch, TextField, Typography } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';
import Autocomplete from '@mui/material/Autocomplete';

const SubPatientTNoteDropDown = ({ index, questionCard, setQuestionCards }) => {
  const handleBooleanChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  return (
    <>
      <Grid item xs={12} mb={2}>
        <Autocomplete
          size="small"
          value={questionCard?.questionAns || ''}
          onChange={(_, newValue) =>
            setQuestionCards((prevCards) => {
              return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
            })
          }
          options={questionCard?.dropDownContent?.map(({ value }) => value) || []}
          getOptionLabel={(option) => option || ''}
          getOptionValue={(option) => option}
          renderInput={(params) => (
            <TextField
              {...params}
              variant="outlined"
              fullWidth
              focused
              placeholder="please select option"
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        />
        {/* <Stack direction="row" spacing={1} alignItems="center">
          <Typography>No</Typography>
          <AntSwitch
            defaultChecked={questionCard?.questionAns}
            inputProps={{ 'aria-label': 'ant design' }}
            value={questionCard?.questionAns}
            onChange={(e) => handleBooleanChange(e.target.checked)}
          />
          <Typography>Yes</Typography>
        </Stack> */}
      </Grid>
    </>
  );
};

export default SubPatientTNoteDropDown;

const AntSwitch = styled(Switch)(({ theme }) => ({
  width: 28,
  height: 16,
  padding: 0,
  display: 'flex',
  '&:active': {
    '& .MuiSwitch-thumb': {
      width: 15,
    },
    '& .MuiSwitch-switchBase.Mui-checked': {
      transform: 'translateX(9px)',
    },
  },
  '& .MuiSwitch-switchBase': {
    padding: 2,
    '&.Mui-checked': {
      transform: 'translateX(12px)',
      color: '#fff',
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: theme.palette.mode === 'dark' ? '#177ddc' : '#1890ff',
      },
    },
  },
  '& .MuiSwitch-thumb': {
    boxShadow: '0 2px 4px 0 rgb(0 35 11 / 20%)',
    width: 12,
    height: 12,
    borderRadius: 6,
    transition: theme.transitions.create(['width'], {
      duration: 200,
    }),
  },
  '& .MuiSwitch-track': {
    borderRadius: 16 / 2,
    opacity: 1,
    backgroundColor: theme.palette.mode === 'dark' ? 'rgba(255,255,255,.35)' : 'rgba(0,0,0,.25)',
    boxSizing: 'border-box',
  },
}));
