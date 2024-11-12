import React, { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  Typography,
  Checkbox,
  Radio,
  FormControl,
  FormControlLabel,
  RadioGroup,
  FormGroup,
  Paper,
  Grid,
  TextField,
} from '@mui/material';

import update from 'immutability-helper';

import CustomDatePicker from 'src/components/form/ReactDatePicker';

function DynamicFields({ content }) {
  const [questionCards, setQuestionCards] = useState(content);

  const { control } = useForm({
    defaultValues: {
      content: content?.map((section) => ({
        ...section,
        questionsContent: section?.questionsContent?.map((question) => ({
          ...question,
          questionAns: question?.questionAns || null,
        })),
      })),
    },
  });

  const handleAnswer = (value, index) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: value } } });
    });
  };

  const handleCheckboxAnswer = (value, index, checkBoxIndex) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        [index]: {
          checkBoxContent: {
            [checkBoxIndex]: {
              valueAns: { $set: value },
            },
          },
        },
      });
    });
  };

  return (
    <Box>
      {questionCards?.map((question, index) => (
        <React.Fragment key={question.id}>
          {question.qType === 'Short Text' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'left' }}>
                    {question?.questionTitle}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                      {question?.questionDescription}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={4}>
                <TextField disabled value={question?.questionAns} size="small" />
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'right' }}>
                    {question?.questionTitleArabic}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={0} sx={{ textAlign: 'right', fontStyle: 'italic' }}>
                      {question?.questionDescriptionArabic}
                    </Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
          ) : question.qType === 'Date' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'left' }}>
                    {question?.questionTitle}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
                      {question?.questionDescription}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={4}>
                <CustomDatePicker
                  label={''}
                  isClearable={false}
                  selected={question?.questionAns || ''}
                  readonly
                  disabled
                />
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'right' }}>
                    {question?.questionTitleArabic}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={0} sx={{ textAlign: 'right', fontStyle: 'italic' }}>
                      {question?.questionDescriptionArabic}
                    </Typography>
                  )}
                </Box>
              </Grid>
            </Grid>
          ) : question.qType === 'Signature' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'left' }}>
                    {question?.questionTitle}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
                      {question?.questionDescription}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'right' }}>
                    {question?.questionTitleArabic}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={0} sx={{ textAlign: 'right', fontStyle: 'italic' }}>
                      {question?.questionDescriptionArabic}
                    </Typography>
                  )}
                </Box>
              </Grid>

              <Grid item xs={12} display="flex" justifyContent="center">
                {question.signatureType === 'Type' ? (
                  <TextField
                    name=""
                    label=""
                    error={question?.isRequired && Boolean(question?.questionAns)}
                    value={question?.questionAns || ''}
                    size="small"
                    disabled
                    onChange={(e) => {
                      handleAnswer(e.target.value, index);
                    }}
                  />
                ) : (
                  <Paper>
                    <Box
                      sx={{
                        width: 250,
                        height: 200,
                        border: '1px solid #ccc',
                      }}
                    >
                      <img
                        style={{ height: '100%', width: '100%', objectFit: 'cover' }}
                        src={question?.questionAns}
                        alt={question?.questionAns}
                      />
                    </Box>
                  </Paper>
                )}
              </Grid>
            </Grid>
          ) : (
            <Grid container my={2} spacing={2}>
              {['en', 'ar'].map((lang) => (
                <Grid item xs={6} key={lang} sx={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
                  <Box sx={{ mb: 0 }}>
                    {question?.qType === 'Terms and Conditions' ? (
                      <FormControlLabel
                        sx={{ mr: 0 }}
                        control={
                          <Checkbox
                            disabled
                            checked={question.questionAns}
                            onChange={(e) => handleAnswer(e.target.checked, index)}
                            size="small"
                          />
                        }
                        label={
                          <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                            {lang === 'ar' ? question?.questionTitleArabic : question?.questionTitle}
                          </Typography>
                        }
                      />
                    ) : (
                      <Typography variant="h5" mb={0} sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                        {lang === 'ar' ? question?.questionTitleArabic : question?.questionTitle}
                      </Typography>
                    )}
                    {question.isShowQuestionDesc && (
                      <Typography
                        variant="body1"
                        mb={0}
                        sx={{ textAlign: lang === 'ar' ? 'right' : 'left', fontStyle: 'italic' }}
                      >
                        {lang === 'ar' ? question?.questionDescriptionArabic : question?.questionDescription}
                      </Typography>
                    )}
                    {question?.qType === 'Long Text' && (
                      <Box
                        dangerouslySetInnerHTML={{
                          __html: lang === 'ar' ? question?.longTextArabic : question?.longText,
                        }}
                        sx={{
                          textAlign: lang === 'ar' ? 'right' : 'left',
                          ml: lang === 'ar' ? 0 : 2,
                        }}
                      />
                    )}

                    {/* Render various question types */}
                    {question?.qType === 'Terms and Conditions' && (
                      <Box sx={{ textAlign: lang === 'ar' ? 'right' : 'left', ml: lang === 'ar' ? 0 : 2 }}>
                        <Box
                          dangerouslySetInnerHTML={{
                            __html: lang === 'ar' ? question?.termsAndConditionsArabic : question?.termsAndConditions,
                          }}
                        />
                      </Box>
                    )}

                    {question?.qType === 'Checkboxes' && (
                      <FormControl
                        component="fieldset"
                        required={question?.isRequired}
                        sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
                      >
                        <FormGroup row sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                          {question?.checkBoxContent?.map(
                            (checkbox, checkboxIndex) =>
                              checkbox?.isAdd && (
                                <Controller
                                  key={checkbox.id}
                                  name={`content.${index}.questionsContent.${index}.checkBoxContent.${checkboxIndex}.valueAns`}
                                  control={control}
                                  render={({ field }) => (
                                    <FormControlLabel
                                      control={
                                        <Checkbox
                                          {...field}
                                          disabled
                                          checked={field.value || false} // Ensure checkbox reflects the value from state
                                          onChange={(e) => {
                                            const newValue = e.target.checked;
                                            field.onChange(newValue); // Update form state
                                            handleCheckboxAnswer(newValue, index, checkboxIndex); // Update internal state
                                          }}
                                        />
                                      }
                                      label={lang === 'ar' ? checkbox?.valueArabic : checkbox?.value}
                                      sx={{
                                        textAlign: lang === 'ar' ? 'right' : 'left',
                                        mr: lang === 'ar' ? 0 : 1,
                                        ml: lang === 'ar' ? 1 : 0,
                                      }}
                                    />
                                  )}
                                />
                              )
                          )}
                        </FormGroup>
                      </FormControl>
                    )}

                    {question?.qType === 'Radio Button' && (
                      <FormControl
                        component="fieldset"
                        required={question?.isRequired}
                        sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
                      >
                        <RadioGroup row>
                          {question?.radioBtnContent?.map(
                            (radio, radioIndex) =>
                              radio?.isAdd && (
                                <FormControlLabel
                                  key={radio.id}
                                  control={
                                    <Radio
                                      disabled
                                      value={radio.value} // Use the radio value directly
                                      checked={question.questionAns === radio.value} // Check if this radio button is selected
                                      onChange={(e) => {
                                        const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                                        handleAnswer(newValue, index, radioIndex); // Update the answer on change
                                      }}
                                    />
                                  }
                                  label={lang === 'ar' ? radio?.valueArabic : radio?.value}
                                  sx={{
                                    textAlign: lang === 'ar' ? 'right' : 'left',
                                    mr: lang === 'ar' ? 0 : 1,
                                    ml: lang === 'ar' ? 1 : 0,
                                  }}
                                />
                              )
                          )}
                        </RadioGroup>
                      </FormControl>
                    )}
                  </Box>
                </Grid>
              ))}
            </Grid>
          )}
        </React.Fragment>
      ))}
    </Box>
  );
}

export default DynamicFields;
