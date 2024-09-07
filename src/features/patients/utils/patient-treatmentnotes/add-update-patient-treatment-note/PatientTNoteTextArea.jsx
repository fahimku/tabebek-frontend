import { Grid } from '@mui/material';
import React, { useRef } from 'react';

import update from 'immutability-helper';
import { QuillEditor } from 'src/components/form/editor';

const PatientTNoteTextArea = ({ index, questionCard, setQuestionCards, control }) => {
  const reactQuillRef = useRef();
  const handleInputAreaChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  return (
    <Grid
      item
      xs={12}
      sx={{
        '& > div > div:nth-child(2)': {
          bgcolor: '#efefef',
          borderTop: '1px solid #cfcfcf',
        },
      }}
    >
      <QuillEditor
        id={`textarea_${questionCard?.id}`}
        reactQuillRef={reactQuillRef}
        value={questionCard?.questionAns || ''}
        onChange={(val) => handleInputAreaChange(val)}
      />
    </Grid>
  );
};

export default PatientTNoteTextArea;
