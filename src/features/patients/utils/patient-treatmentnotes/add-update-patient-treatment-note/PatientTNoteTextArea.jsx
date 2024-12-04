import { Grid, Typography } from '@mui/material';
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

  const getTextLength = (text) => text.replace(/<[^>]*>/g, '').length;
  const currentLength = getTextLength(questionCard?.questionAns || '');

  return (
    <>
      <Grid
        item
        xs={12}
        sx={{
          '& > div > div:nth-child(2)': {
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
      {questionCard?.inputLimit > 0 && (
        <Grid item xs={12} sx={{ display: 'flex', justifyContent: 'space-between' }}>
          <Typography variant="caption" color={'primary'} mt={0.5} align="left">
            Min: {questionCard?.inputLimit}
          </Typography>
          <Typography
            variant="caption"
            mt={0.5}
            align="right"
            color={currentLength > Number(questionCard?.inputLimit || 0) ? 'primary' : 'error'}
          >
            {currentLength}/{questionCard?.inputLimit || 0}
          </Typography>
        </Grid>
      )}
    </>
  );
};

export default PatientTNoteTextArea;
