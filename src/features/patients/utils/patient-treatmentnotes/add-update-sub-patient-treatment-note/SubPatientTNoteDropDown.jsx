import { Grid, TextField } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';
import Autocomplete from '@mui/material/Autocomplete';

const SubPatientTNoteDropDown = ({ index, questionCard, setQuestionCards }) => {
  const handleDropDownChange = (newValue) => {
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
          onChange={(_, newValue) => handleDropDownChange(newValue)}
          options={questionCard?.dropDownContent?.map(({ value }) => value) || []}
          getOptionLabel={(option) => option || ''}
          getOptionValue={(option) => option}
          renderInput={(params) => (
            <TextField
              {...params}
              variant="outlined"
              fullWidth
              focused
              placeholder="Choose"
              InputLabelProps={{
                shrink: true,
              }}
            />
          )}
        />
      </Grid>
    </>
  );
};

export default SubPatientTNoteDropDown;
