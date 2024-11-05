import { FormControl, FormControlLabel, Grid, Radio, RadioGroup } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';

const PatientTNoteRadioBtn = ({ index, questionCard, setQuestionCards }) => {
  const handleRadioChange = (newValue) => {
    // If the new value is the same as the current answer, reset it to null
    const updatedValue = newValue === questionCard?.questionAns ? null : newValue;
    
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: updatedValue } } });
    });
  };

  return (
    <Grid item xs={12}>
      <FormControl>
        <RadioGroup
          aria-labelledby="demo-controlled-radio-buttons-group"
          name="controlled-radio-buttons-group"
          value={questionCard?.questionAns || ''}
          row={questionCard?.alignmentRdoOrChbx === 'horizontal'}
        >
          {questionCard?.radioBtnContent?.map((ansItem, ansIndex) => (
            ansItem?.isAdd && (
              <FormControlLabel
                key={ansIndex}
                value={ansItem?.value}
                label={ansItem?.value}
                control={
                  <Radio
                    size="small"
                    checked={questionCard?.questionAns === ansItem?.value}
                    onClick={() => handleRadioChange(ansItem?.value)}
                  />
                }
              />
            )
          ))}
        </RadioGroup>
      </FormControl>
    </Grid>
  );
};

export default PatientTNoteRadioBtn;
