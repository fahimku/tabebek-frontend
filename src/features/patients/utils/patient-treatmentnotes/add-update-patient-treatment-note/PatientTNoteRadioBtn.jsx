import { FormControl, FormControlLabel, Grid, Radio, RadioGroup } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';

const PatientTNoteRadioBtn = ({ index, questionCard, setQuestionCards }) => {
  const handleRadioChange = (newValue) => {
    const updatedValue = newValue === questionCard?.questionAns ? null : newValue;

    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: updatedValue } } });
    });
  };

  const alignment = questionCard?.alignmentRdoOrChbx;
  const columns = questionCard?.alignmentRdoOrChbxClmns || 1; // Default to 1 column if not specified

  return (
    <Grid item xs={12}>
      <FormControl>
        {alignment === 'horizontal' ? (
          <RadioGroup
            aria-labelledby="controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={questionCard?.questionAns || ''}
            row
          >
            {questionCard?.radioBtnContent?.map(
              (ansItem, ansIndex) =>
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
            )}
          </RadioGroup>
        ) : (
          <RadioGroup
            aria-labelledby="controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={questionCard?.questionAns || ''}
          >
            <Grid container spacing={2}>
              {questionCard?.radioBtnContent?.map(
                (ansItem, ansIndex) =>
                  ansItem?.isAdd && (
                    <Grid
                      item
                      xs={
                        alignment === 'columns'
                          ? 12 / columns
                          : 12 // Full-width for vertical alignment
                      }
                      key={ansIndex}
                    >
                      <FormControlLabel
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
                    </Grid>
                  )
              )}
            </Grid>
          </RadioGroup>
        )}
      </FormControl>
    </Grid>
  );
};

export default PatientTNoteRadioBtn;
