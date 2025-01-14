import { Grid, Stack, Switch, Typography } from '@mui/material';
import React from 'react';
import update from 'immutability-helper';
import YesNoToggle from 'src/components/ui/YesNoToggle';

const PatientTNoteBoolean = ({ index, questionCard, setQuestionCards }) => {
  const handleSelection = (_, newValue) => {    
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };  

  return (
    <>
      <Grid item xs={12}>
        <YesNoToggle rValue="No" lValue="Yes" selected={questionCard?.questionAns} handleSelection={handleSelection} question={questionCard} />
      </Grid>
    </>
  );
};

export default PatientTNoteBoolean;
