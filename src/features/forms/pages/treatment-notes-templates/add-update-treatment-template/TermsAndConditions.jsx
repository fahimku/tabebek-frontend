import React, { useRef } from 'react';
import { Box, Checkbox } from '@mui/material';
import update from 'immutability-helper';
import { QuillEditor } from 'src/components/form/editor';

const TermsAndConditions = ({ index, questionCards, setQuestionCards }) => {
  const reactQuillRef = useRef();

  const changeValue = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { termsAndConditions: value } } });
    });
  };

  return (
    <Box sx={{ width: '100%', display: 'flex' }}>
      <Box mr={2}>
        <Checkbox size="small" checked disabled={true} />
      </Box>
      <Box
        sx={{
          width: '100%',
          '& > div > div:nth-child(2)': {
            bgcolor: '#efefef',
            borderTop: '1px solid #cfcfcf',
          },
        }}
      >
        <QuillEditor
          style={{ width: '100%' }}
          id={`terms_and_conditions_${questionCards[index]?.id}_${index}_`}
          reactQuillRef={reactQuillRef}
          value={questionCards[index]?.termsAndConditions || ''}
          onChange={(val) => changeValue(val)}
        />
      </Box>
    </Box>
  );
};

export default TermsAndConditions;
