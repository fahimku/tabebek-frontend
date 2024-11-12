import { Grid, Typography } from '@mui/material';
import React from 'react';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import { toast } from 'react-toastify';

const SubPatientTNoteInputField = ({
  index,
  mainIndex,
  questionCard,
  setQuestionCards,
  setMainQuestionCards,
  mainQuestionCards,
  control,
  grandIndex,
  sectionContent,
  setSectionContent,
}) => {
  // console.log('questionCard:::::', questionCard);
  const handleInputChange = (newValue) => {
    // Validate the structure before proceeding to avoid errors.
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  return (
    <>
      <Grid item xs={12}>
        <MuiTextField
          name={`inputField_${questionCard?.id}`}
          label=""
          inputValue={questionCard?.questionAns || ''}
          changehandler={(newValue) => handleInputChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography color="primary" variant="caption" mt={0.5} align="left">
          Min: {questionCard?.inputLimit}
        </Typography>
        <Typography
          variant="caption"
          mt={0.5}
          align="right"
          color={(questionCard?.questionAns?.length || 0) > questionCard?.inputLimit ? 'primary' : 'error'}
        >
          {(questionCard?.questionAns?.length || 0) + '/' + questionCard?.inputLimit}
        </Typography>
      </Grid>
    </>
  );
};

export default SubPatientTNoteInputField;
// /<TextField
//   //  size="small"
//   //  fullWidth
//   //   // name={`inputField_${questionCard?.id}`}
//   //  label=""
//   //  value={questionCard?.questionAns || ''}
//   // value={sectionContent[grandIndex]?.questionsContent[mainIndex]?.questionsContent[index]?.questionAns || ''}
//   //  onChange={(e) => handleInputChange(e.target.value)}
//   // isRequired={questionCard?.isRequired || false}

//   // rules={{
//   //   required: false,
//   //   // required: questionCard?.isRequired || false,
//   // }}
//   />
