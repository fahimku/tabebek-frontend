import { Checkbox, FormControlLabel, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import update from 'immutability-helper';

const SubPatientTNoteCheckBox = ({ index, questionCards, questionCard, setQuestionCards }) => {
  const [checkBoxCards, setCheckBoxCards] = useState(questionCard?.checkBoxContent);

  const handleCheckBoxChange = (newValue, ansIndex) => {
    setCheckBoxCards((prevCards) => {
      return update(prevCards, { [ansIndex]: { $merge: { valueAns: newValue } } });
    });
  };

  useEffect(() => {
    const selectedArr = checkBoxCards?.filter((item) => item.valueAns).map((item) => item.value) || [];
    const updatedCards = questionCards.map((item, qstIndex) =>
      qstIndex === index ? { ...item, checkBoxContent: checkBoxCards, questionAns: selectedArr.toString() } : item
    );
    setQuestionCards(updatedCards);
  }, [checkBoxCards]);

  const alignment = questionCard?.alignmentRdoOrChbx;
  const columns = questionCard?.alignmentRdoOrChbxClmns || 1;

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

export default SubPatientTNoteCheckBox;
