import React from 'react';
import PatientTNoteInputField from './PatientTNoteInputField';
import PatientTNoteTextArea from './PatientTNoteTextArea';
import PatientTNoteDate from './PatientTNoteDate';
import PatientTNoteRadioBtn from './PatientTNoteRadioBtn';
import PatientTNoteCheckBox from './PatientTNoteCheckBox';
import PatientTNoteBoolean from './PatientTNoteBoolean';
import { Box, Checkbox, FormControlLabel, Grid, Typography } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import update from 'immutability-helper';
import PatientTNoteDropDown from './PatientTNoteDropDown';
import PatientTNoteBodyChart from './PatientTNoteBodyChart';
import PatientTNoteTermsAndConditions from './PatientTNoteTermsAndConditions';
import PatientTNoteStarsRating from './PatientTNoteStarsRating';
import PatientTNoteMatrix from './PatientTNoteMatrix';
import PatientTNoteSignature from './PatientTNoteSignature';
import { t } from 'i18next';

const PatientTNoteQuestionAccordion = ({ index, questionCard, questionCards, setQuestionCards, control }) => {
  const handleInputAreaChange = (newValue) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: newValue } } });
    });
  };
  const descAndBodyChartArr = ['Radio Button', 'Checkboxes', 'Drop Down'];
  return (
    <>
      <Grid
        item
        xs={12}
        sx={{
          marginBottom: '10px',
          marginTop: index === 0 ? '6px' : '1rem',
        }}
      >
        <Typography>
          {questionCard.qType === 'Terms and Conditions' ? (
            <FormControlLabel
              control={
                <Checkbox
                  size="small"
                  checked={Boolean(questionCard?.questionAns)}
                  onChange={(e) => handleInputAreaChange(e.target.checked)}
                />
              }
              label={`${questionCard?.questionTitle || ''}`}
            />
          ) : (
            <>{`${questionCard?.questionTitle || ''}`}</>
          )}

          <Typography color={'red'} component={'span'}>{`${questionCard?.isRequired ? ' *' : ''}`}</Typography>
        </Typography>
        <Typography variant="caption">{`${questionCard?.questionDescription || ''}`}</Typography>
      </Grid>
      {questionCard?.qType === 'Short Text' && (
        <PatientTNoteInputField
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Long Text' && (
        <PatientTNoteTextArea
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Date' && (
        <PatientTNoteDate
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Radio Button' && (
        <PatientTNoteRadioBtn index={index} questionCard={questionCard} setQuestionCards={setQuestionCards} />
      )}
      {questionCard?.qType === 'Checkboxes' && (
        <PatientTNoteCheckBox
          index={index}
          questionCards={questionCards}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Yes/No' && (
        <PatientTNoteBoolean
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Drop Down' && (
        <PatientTNoteDropDown
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Terms and Conditions' && (
        <PatientTNoteTermsAndConditions
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Star Rating' && (
        <PatientTNoteStarsRating
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Select Matrix' && (
        <PatientTNoteMatrix
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {questionCard?.qType === 'Signature' && (
        <PatientTNoteSignature
          index={index}
          questionCard={questionCard}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      )}
      {descAndBodyChartArr.includes(questionCard?.qType) && (
        <>
          {questionCard?.isShowDetail && (
            <Box mt="1rem">
              <MuiTextField
                changehandler={(newValue) => {
                  setQuestionCards((prevCards) => {
                    return update(prevCards, { [index]: { $merge: { details: newValue } } });
                  });
                }}
                inputValue={questionCard?.details || ''}
                name=""
                label={t('details')}
                multiline
                rows={2}
              />
            </Box>
          )}
          {questionCard?.isAttachBodyChart && (
            <Box mt="1rem">
              <PatientTNoteBodyChart index={index} questionCard={questionCard} setQuestionCards={setQuestionCards} />
            </Box>
          )}
        </>
      )}
    </>
  );
};

export default PatientTNoteQuestionAccordion;
