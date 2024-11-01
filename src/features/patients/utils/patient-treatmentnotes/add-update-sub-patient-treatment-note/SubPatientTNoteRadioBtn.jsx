import { FormControl, FormControlLabel, Grid, Radio, RadioGroup } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';

const SubPatientTNoteRadioBtn = ({ index, questionCard, setQuestionCards }) => {
  const handleRadioChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  return (
    <>
      <Grid item xs={12}>
        <FormControl>
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={questionCard?.questionAns}
            onChange={(e) => handleRadioChange(e.target.value)}
            row={questionCard?.alignmentRdoOrChbx === 'horizontal'}
          >
            {questionCard?.radioBtnContent?.map((ansItem, ansIndex) => {
              return (
                <>
                  {ansItem?.isAdd && (
                    <FormControlLabel
                      key={ansIndex + 1}
                      value={ansItem?.value}
                      label={ansItem?.value}
                      control={<Radio size="small" />}
                    />
                  )}
                </>
              );
            })}
          </RadioGroup>
        </FormControl>
      </Grid>
      {/* {watch(`radiobutton_answer_${sectionIndex}_${qstIndex}`) === 'other' && (
        <Grid item xs={12}>
          <MuiTextField
            name={`other_radio_ans_${sectionIndex}_${qstIndex}`}
            label=""
           
          />
        </Grid>
      )} */}
    </>
  );
};

export default SubPatientTNoteRadioBtn;

// <Grid item xs={12}>
// <FormControl component="fieldset">
//   <FormLabel id="demo-controlled-radio-buttons-group">asadfasd</FormLabel>
//   <Controller
//     name={`tn_radiobtn_${questionCard?.id}`}
//     control={control}
//     rules={{
//       required: questionCard?.isRequired || false,
//     }}
//     render={({ field }) => {
//       return (
//         <RadioGroup
//           {...field}
//           aria-labelledby="demo-controlled-radio-buttons-group"
//           value={questionCard?.questionAns || field.value}
//           onChange={(e) => {
//             field.onChange(e);
//             handleRadioChange(e.target.value);
//           }}
//         >
//           {questionCard?.radioBtnContent?.map((ansItem, ansIndex) => {
//             return (
//               <>
//                 <FormControlLabel
//                   key={ansIndex + 1}
//                   value={ansItem?.value}
//                   label={ansItem?.value}
//                   control={
//                     <Radio
//                       size="small"
//                       sx={{
//                         '.MuiFormControlLabel-asterisk': {
//                           color: field.value ? '' : 'red',
//                         },
//                       }}
//                       required={questionCard?.isRequired || false}
//                     />
//                   }
//                 />
//               </>
//             );
//           })}
//         </RadioGroup>
//       );
//     }}
//   />
// </FormControl>
// </Grid>
