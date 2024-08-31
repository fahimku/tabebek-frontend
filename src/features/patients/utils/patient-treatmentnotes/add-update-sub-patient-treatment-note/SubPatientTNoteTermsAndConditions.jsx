import { Box, Checkbox, Grid } from '@mui/material';
import React from 'react';

import update from 'immutability-helper';

const SubPatientTNoteTermsAndConditions = ({ index, questionCard, setQuestionCards, control }) => {
  const handleInputAreaChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };

  return (
    <Box display={'flex'}>
      <Box width={'50px'}>
        <Checkbox
          checked={Boolean(questionCard?.questionAns)}
          onChange={(e) => handleInputAreaChange(e.target.checked)}
        />
      </Box>

      {/* <Box sx={{ width: 'calc(100% - 50px)', border: '1px solid #dcdcdc', borderRadius: '0.3125rem' }}> */}
      <Box sx={{ width: 'calc(100% - 50px)' , padding: '0.3125rem'}}>
        <div
          style={{ width: '100%' }}
          dangerouslySetInnerHTML={{ __html: questionCard?.termsAndConditions || '' }}
        ></div>
      </Box>
    </Box>
  );
};

export default SubPatientTNoteTermsAndConditions;
