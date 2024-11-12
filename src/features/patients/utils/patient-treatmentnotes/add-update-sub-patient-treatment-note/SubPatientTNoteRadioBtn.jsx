import { FormControl, FormControlLabel, Grid, Radio, RadioGroup } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';

const SubPatientTNoteRadioBtn = ({ index, questionCard, setQuestionCards }) => {
  const handleRadioChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  const alignment = questionCard?.alignmentRdoOrChbx;
  const columns = questionCard?.alignmentRdoOrChbxClmns || 1; // Default to 1 column if not specified

  return (
    <Grid item xs={12}>
      <FormControl>
        <RadioGroup
          aria-labelledby="demo-controlled-radio-buttons-group"
          name="controlled-radio-buttons-group"
          value={questionCard?.questionAns || ''}
          onChange={(e) => handleRadioChange(e.target.value)}
          row={alignment === 'horizontal'}
        >
          <Grid
            container
            spacing={2}
            direction={alignment === 'vertical' ? 'column' : 'row'}
            wrap={alignment === 'columns' ? 'wrap' : 'nowrap'}
          >
            {questionCard?.radioBtnContent?.map((ansItem, ansIndex) =>
              ansItem?.isAdd ? (
                <Grid
                  item
                  xs={
                    alignment === 'columns'
                      ? Math.floor(12 / columns) // Divides into equal columns
                      : 'auto' // Auto width for horizontal layout
                  }
                  key={ansIndex}
                >
                  <FormControlLabel value={ansItem?.value} label={ansItem?.value} control={<Radio size="small" />} />
                </Grid>
              ) : null
            )}
          </Grid>
        </RadioGroup>
      </FormControl>
    </Grid>
  );
};

export default SubPatientTNoteRadioBtn;
