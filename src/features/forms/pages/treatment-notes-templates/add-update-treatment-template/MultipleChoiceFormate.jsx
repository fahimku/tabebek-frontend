import { Grid, IconButton, Radio } from '@mui/material';
import React from 'react';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import DeleteIcon from '@mui/icons-material/Delete';
import { t } from 'i18next';
import { HeadTitle } from '../../../../../services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import { handleTreatmentNoteObj } from '../config/TreatmentNotesTemplatesSlice';

const MultipleChoiceFormate = ({ control, questionObj, questionIndex, sectionIndex }) => {
  const dispatch = useDispatch();
  console.log(questionObj);

  const handleAddAnswer = (type) => {
    dispatch(
      handleTreatmentNoteObj({
        sectionIndex,
        questionIndex,
        type,
      })
    );
  };

  const handleDelete = (type, index) => {
    dispatch(
      handleTreatmentNoteObj({
        index,
        sectionIndex,
        questionIndex,
        type,
      })
    );
  };

  return (
    <>
      <Grid item xs={12}>
        <HeadTitle>{t('Answers')}</HeadTitle>
      </Grid>
      {questionObj?.answer?.map((item, ansIndex) => (
        <Grid item xs={12} sx={answersWrapper}>
          <Radio size="small" disabled={true} />
          <MuiTextField
            name={`multiple_type_${sectionIndex}_${questionIndex}_${ansIndex}`}
            label=""
            control={control}
            rules={{
              required: false,
            }}
          />
          <IconButton onClick={() => handleDelete('delete_multiple_answer', ansIndex)}>
            <DeleteIcon />
          </IconButton>
        </Grid>
      ))}
      {questionObj?.other?.enabled && (
        <Grid item xs={12} sx={answersWrapper}>
          <Radio size="small" disabled={true} />
          <MuiTextField
            name={`other_type_${sectionIndex}_${questionIndex}`}
            label=""
            inputValue="Other"
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
          <IconButton onClick={() => handleDelete('delete_other', 1)}>
            <DeleteIcon />
          </IconButton>
        </Grid>
      )}
      <Grid item xs={12} sx={buttonWrapper}>
        <MuiSubmitBtn
          type="button"
          text="add answer"
          variant="outlined"
          onClick={() => handleAddAnswer('add_multiple_answer')}
        />
        {!questionObj?.other?.enabled && (
          <MuiSubmitBtn
            type="button"
            text="add 'Other'"
            variant="outlined"
            onClick={() => handleAddAnswer('add_other')}
          />
        )}
      </Grid>
    </>
  );
};

export default MultipleChoiceFormate;

const answersWrapper = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const buttonWrapper = {
  display: 'flex',
  alignItems: 'center',
};
