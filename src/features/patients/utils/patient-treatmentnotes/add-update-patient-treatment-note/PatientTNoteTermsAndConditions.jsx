import { Box, Checkbox, Grid } from '@mui/material';
import React from 'react';

import update from 'immutability-helper';

const PatientTNoteTermsAndConditions = ({ index, questionCard, setQuestionCards, control }) => {
  return (
    <div style={{ width: '100%' }} dangerouslySetInnerHTML={{ __html: questionCard?.termsAndConditions || '' }}></div>
  );
};

export default PatientTNoteTermsAndConditions;
