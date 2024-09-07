import { Grid } from '@mui/material';
import React from 'react';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import update from 'immutability-helper';
import { getDateFormate } from 'src/constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PatientTNoteDate = ({ index, questionCard, setQuestionCards, control }) => {
  // selector: (row) => new Date(row?.approval_information?.approval_date)?.toLocaleDateString() || '-'

  const handleDateChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          $merge: {
            questionAns: new Date(newValue).toLocaleDateString('en-GB', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            }),
          },
        },
      });
    });
  };

  return (
    <Grid item xs={12}>
      <CustomDatePicker
        name={`tn_date_${questionCard?.id}`}
        label={''}
        value={questionCard?.questionAns}
        onChange={(date) => handleDateChange(date)}

        // onKeyDown={handleKeyPress}
      />
      {/* <MuiDatePicker
        name={`tn_date_${questionCard?.id}`}
        label=""
        inputFormat="dd-MM-yyyy"
        isfuture={true}
        value={questionCard?.questionAns}
        handleChange={(newValue) => handleDateChange(newValue)}
        // control={control}
        // rules={{
        //   required: false,
        // }}
      /> */}
    </Grid>
  );
};

export default PatientTNoteDate;
