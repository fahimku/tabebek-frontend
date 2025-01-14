import { Grid, TextField } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';
import Autocomplete from '@mui/material/Autocomplete';

const PatientTNoteDropDown = ({ index, questionCard, setQuestionCards }) => {
  const handleDropDownChange = (newValue, type) => {
    const obj = { ...(type === 1 ? newValue : { ...questionCard?.questionAns, subValue: newValue.value }) };
    setQuestionCards((prevCards) => {
      // console.log('prevCardsprevCardsprevCardsprevCards', prevCards)
      return update(prevCards, { [index]: { $merge: { questionAns: obj } } });
    });
  };

  // console.log(questionCard,"questionCard");
  

  return (
    <Grid container spacing={2}>
      <Grid
        item
        xs={
          questionCard?.questionAns &&
          questionCard?.questionAns.subDropDownContent &&
          questionCard?.questionAns.subDropDownContent.length > 0
            ? 6
            : 12
        }
        mb={2}
      >
        <Autocomplete
          size="small"
          value={questionCard?.questionAns}
          // value={
          //   questionCard?.dropDownContent.find(
          //     (option) => option.value === questionCard?.questionAns
          //   ) || null
          // }
          onChange={(_, newValue) => handleDropDownChange(newValue, 1)}
          // options={questionCard?.dropDownContent?.map(({ value }) => value) || []}
          options={questionCard?.dropDownContent}
          getOptionLabel={(option) => option.value || ''}
          getOptionValue={(option) => option.value}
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
      {questionCard?.questionAns &&
        questionCard?.questionAns.subDropDownContent &&
        questionCard?.questionAns.subDropDownContent.length > 0 && (
          <Grid item xs={6} mb={2}>
            <Autocomplete
              size="small"
              value={questionCard?.questionAns || ''}
              onChange={(_, newValue) => handleDropDownChange(newValue, 2)}
              options={
                (questionCard?.questionAns?.subDropDownContent &&
                  questionCard?.questionAns?.subDropDownContent.length > 0 &&
                  questionCard?.questionAns?.subDropDownContent?.map((value) => {
                    return { ...value, subValue: value.value };
                  })) ||
                []
              }
              // options={questionCard?.questionAns.subDropDownContent}
              getOptionLabel={(option) => option.subValue || ''}
              getOptionValue={(option) => option.subValue || ''}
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
        )}
    </Grid>
  );
};

export default PatientTNoteDropDown;
