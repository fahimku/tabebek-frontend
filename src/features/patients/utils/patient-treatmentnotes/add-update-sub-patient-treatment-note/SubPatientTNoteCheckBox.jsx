import { Checkbox, FormControlLabel, Grid } from '@mui/material';
import React, { useEffect, useState } from 'react';
import update from 'immutability-helper';

const SubPatientTNoteCheckBox = ({ index, questionCards, questionCard, setQuestionCards, control }) => {
  const [checkBoxCards, setCheckBoxCards] = useState(questionCard?.checkBoxContent);

  const handleCheckBoxChange = (newValue, ansIndex) => {
    setCheckBoxCards((prevCards) => {
      return update(prevCards, { [ansIndex]: { $merge: { valueAns: newValue } } });
    });
  };

  useEffect(() => {
    var selectedArr = [];
    checkBoxCards?.map((ansitem) => {
      if (ansitem?.valueAns) {
        selectedArr.push(ansitem?.value);
      }
    });
    var newArr = questionCards?.map((item, qstIndex) =>
      qstIndex === index ? { ...item, checkBoxContent: checkBoxCards, questionAns: selectedArr?.toString() } : item
    );
    setQuestionCards(newArr);
  }, [checkBoxCards]);

  return (
    <>
      <Grid
        item
        xs={12}
        className="checkboxsMain"
        sx={{ display: 'flex', flexDirection: questionCard?.alignmentRdoOrChbx === 'horizontal' ? 'row' : 'column', flexWrap: 'wrap' }}
      >
        {checkBoxCards?.map((ansItem, ansIndex) => {
          return (
            ansItem?.isAdd && (
              <FormControlLabel
                key={ansIndex}
                control={
                  <Checkbox
                    checked={ansItem?.valueAns}
                    onChange={(e) => handleCheckBoxChange(e.target.checked, ansIndex)}
                  />
                }
                label={ansItem?.value}
              />
            )
          );
        })}
      </Grid>

      {/* {watch(`other_checkbox_${sectionIndex}_${qstIndex}`) && (
        <Grid item xs={12}>
          <MuiTextField
            label=""
          
          />
        </Grid>
      )} */}
    </>
  );
};

export default SubPatientTNoteCheckBox;

// {questionCard?.checkBoxContent?.map((ansItem, ansIndex) => {
//   return (
//     <span>
//       <Checkbox
//         key={ansItem?.id}
//         aria-label=""
//         checked={ansItem?.valueAns}
//         onChange={e.target.checked}
//         inputProps={{ 'aria-label': 'controlled' }}
//       />
//     </span>
//   );
// })}

{
  /* <Grid item xs={12} className="checkboxsMain">
<FormControl required error="{error}" component="fieldset" sx={{ m: 3 }} variant="standard">
  <FormLabel component="legend"></FormLabel>
  <FormGroup>
    {checkBoxCards?.map((ansItem, ansIndex) => {
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={ansItem?.valueAns}
              onChange={(e) => handleCheckBoxChange(e.target.checked, ansIndex)}
            />
          }
          label={ansItem?.value}
        />
      );
    })}
    <FormControlLabel
      control={<Checkbox checked={antoine} onChange={handleChange} name="antoine" />}
      label="Antoine Llorca"
    />
  </FormGroup>
  <FormHelperText>You can display an error</FormHelperText>
</FormControl> */
}
