import { Grid, Typography } from '@mui/material';
import React, { useRef } from 'react';
import update from 'immutability-helper';
import { QuillEditor } from 'src/components/form/editor';
import { toast } from 'react-toastify';

const PatientTNoteTextArea = ({ index, questionCard, setQuestionCards, control }) => {
  const reactQuillRef = useRef();

  const handleInputAreaChange = (newValue) => {
    const textLength = newValue.replace(/<[^>]*>/g, '').length;
    if (textLength > Number(questionCard?.inputLimit)) {
      toast.warn(`Please do not exceed the limit of ${questionCard?.inputLimit} characters`);
      return;
    }

    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  const getTextLength = (text) => text.replace(/<[^>]*>/g, '').length;
  const currentLength = getTextLength(questionCard?.questionAns || '');

  return (
    <>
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
      <Grid item xs={12}>
        <Typography variant="caption" mt={0.5} align="right">
          {currentLength}/{questionCard?.inputLimit}
        </Typography>
      </Grid>
    </>
  );
};

export default PatientTNoteTextArea;
