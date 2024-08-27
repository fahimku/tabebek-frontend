import React, { useRef } from 'react';
import { Checkbox, Grid } from '@mui/material';

import update from 'immutability-helper';

import { QuillEditor } from 'src/components/form/editor';

const TermsAndConditions = ({ index, questionCards, setQuestionCards, questionCard }) => {
  const reactQuillRef = useRef();

  const changeValue = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { termsAndConditions: value } } });
    });
  };


  return (
    <Grid container spacing={2}>
      <Grid item xs={12} md={1}>
        <Checkbox size="small" checked disabled={true} />
      </Grid>
      <Grid item xs={12} md={11}>
        <QuillEditor
          id={`terms_and_conditions_${questionCards[index]?.id}_${index}_`}
          reactQuillRef={reactQuillRef}
          //   dirClass=""
          value={questionCards[index]?.termsAndConditions || ''}
          onChange={(val) => changeValue(val)}
          // error={error}
        />
      </Grid>
    </Grid>
  );
};

export default TermsAndConditions;

const answersWrapper = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const buttonWrapper = {
  display: 'flex',
  alignItems: 'center',
};
