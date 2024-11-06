import { Checkbox, FormControlLabel, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import update from 'immutability-helper';

const PatientTNoteCheckBox = ({ index, questionCards, questionCard, setQuestionCards }) => {
  const [checkBoxCards, setCheckBoxCards] = useState(questionCard?.checkBoxContent || []);

  const handleCheckBoxChange = (newValue, ansIndex) => {
    setCheckBoxCards((prevCards) => {
      return update(prevCards, { [ansIndex]: { $merge: { valueAns: newValue } } });
    });
  };

  useEffect(() => {
    const selectedArr = checkBoxCards.filter((ansItem) => ansItem?.valueAns).map((ansItem) => ansItem?.value);

    const newArr = questionCards.map((item, qstIndex) =>
      qstIndex === index ? { ...item, checkBoxContent: checkBoxCards, questionAns: selectedArr.join(', ') } : item
    );

    setQuestionCards(newArr);
  }, [checkBoxCards]);

  const alignment = questionCard?.alignmentRdoOrChbx;
  const columns = questionCard?.alignmentRdoOrChbxClmns || 1; // Default to 1 column if not specified

  return (
    <Grid container spacing={2} className="checkboxsMain">
      {checkBoxCards?.map(
        (ansItem, ansIndex) =>
          ansItem?.isAdd && (
            <Grid
              item
              xs={
                alignment === 'columns'
                  ? 12 / columns // Multi-column layout
                  : alignment === 'vertical'
                    ? 12 // Full width for vertical
                    : 'auto' // Inline for horizontal
              }
              key={ansIndex}
            >
              <FormControlLabel
                control={
                  <Checkbox
                    checked={ansItem?.valueAns || false}
                    onChange={(e) => handleCheckBoxChange(e.target.checked, ansIndex)}
                  />
                }
                label={ansItem?.value}
              />
            </Grid>
          )
      )}
    </Grid>
  );
};

export default PatientTNoteCheckBox;
