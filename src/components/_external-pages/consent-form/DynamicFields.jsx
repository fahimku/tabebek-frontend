import React, { Fragment, useRef, useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  Typography,
  TextField,
  Checkbox,
  Radio,
  FormControl,
  FormControlLabel,
  RadioGroup,
  Button,
  FormGroup,
  Paper,
  Grid,
  IconButton,
} from '@mui/material';
import ClearAllIcon from '@mui/icons-material/ClearAll';
import SignatureCanvas from 'react-signature-canvas';
import update from 'immutability-helper';
import RefreshIcon from '@mui/icons-material/Refresh';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { StoreApptCertificateInfo } from 'src/services/shared/SharedApi';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

function DynamicFields({ attID, content }) {
  const dispatch = useDispatch();
  const signatureRef = useRef();
  const navigate = useNavigate();
  const [questionCards, setQuestionCards] = useState(content);

  const { control, handleSubmit, setValue } = useForm({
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

  const formatIntoPng = () => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      return dataURL;
    }
  };
  const clearSignature = (name) => {
    signatureRef.current.clear();
    setValue(name, null);
  };

  const onSubmit = (data) => {
    const formArr = [];

    content?.forEach((section, sIndex) => {
      const newQ = section?.questionsContent?.map((question, qIndex) => {
        const newAns = data?.content[sIndex]?.questionsContent[qIndex]?.questionAns || '';
        return {
          ...question,
          questionAns: newAns,
        };
      });
      formArr.push({
        ...section,
        questionsContent: newQ,
      });
    });

    const body = {
      id: attID,
      content: {
        sections: formArr,
      },
    };

    dispatch(StoreApptCertificateInfo(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/thank-you');
        }
      });
  };

  const handleAnswer = (value, index) => {
    console.log('value', value);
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
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      {questionCards?.map((question, index) => (
        <React.Fragment key={question.id}>
          {question.qType === 'Short Text' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'left' }}>
                    {question?.questionTitle}
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                      {question?.questionDescription}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={4}>
                <MuiTextField
                  name="sign_name"
                  label=""
                  inputValue={question?.questionAns || ''}
                  changehandler={(data) => {
                    handleAnswer(data, index);
                  }}
                />
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'right' }}>
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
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
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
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
                  selected={question?.questionAns || ''}
                  onChange={(date) => {
                    handleAnswer(date, index);
                  }}
                />
              </Grid>
              <Grid item xs={4}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={0} sx={{ textAlign: 'right' }}>
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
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
                  <Typography variant="h5" mb={2} sx={{ textAlign: 'left' }}>
                    {question?.questionTitle}
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={2} sx={{ textAlign: 'left' }}>
                      {question?.questionDescription}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h5" mb={1} sx={{ textAlign: 'right' }}>
                    {question?.questionTitleArabic}
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={1} sx={{ textAlign: 'right' }}>
                      {question?.questionDescriptionArabic}
                    </Typography>
                  )}
                </Box>
              </Grid>
              <Grid
                item={12}
                sx={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'center',
                  flexDirection: 'column',
                  mb: 4,
                  alignItems: 'center',
                }}
              >
                <Box
                  sx={{
                    width: '510px',
                    justifyContent: 'center',
                    display: 'flex',
                    border: '1px solid',
                    alignItems: 'center',
                  }}
                >
                  <SignatureCanvas
                    style={{ border: '1px' }}
                    canvasProps={{
                      width: 500,
                      height: 200,
                      className: 'signature-canvas',
                    }}
                    ref={signatureRef}
                    onEnd={() => formatIntoPng()}
                  />
                </Box>
                <Box mt={1}>
                  <MuiSubmitBtn
                    variant="contained"
                    type="button"
                    width="5rem"
                    height="2rem"
                    text="clear"
                    startIcon={<ClearAllIcon />}
                    onClick={() => clearSignature()}
                  />
                </Box>
              </Grid>
            </Grid>
          ) : (
            <Grid container my={2} spacing={2}>
              {['en', 'ar'].map((lang) => (
                <Grid item xs={6} key={lang} sx={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
                  <Box sx={{ mb: 0 }}>
                    {question?.qType === 'Terms and Conditions' ? (
                      <FormControlLabel
                        control={
                          <Checkbox
                            checked={question.questionAns}
                            onChange={(e) => handleAnswer(e.target.checked, index)}
                            size="small"
                          />
                        }
                        label={
                          <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                            {lang === 'ar' ? question?.questionTitleArabic : question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                          </Typography>
                        }
                      />
                    ) : (
                      <Typography variant="h5" mb={0} sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                        {lang === 'ar' ? question?.questionTitleArabic : question?.questionTitle}
                        {question?.isRequired && (
                          <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                            *
                          </Typography>
                        )}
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
                      <Typography
                        variant="body2"
                        dangerouslySetInnerHTML={{
                          __html: lang === 'ar' ? question?.longTextArabic : question?.longText,
                        }}
                        sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
                      />
                    )}

                    {/* Render various question types */}
                    {question?.qType === 'Terms and Conditions' && (
                      <Box sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
                        <Typography
                          variant="body2"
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
                                          checked={field.value || false} // Ensure checkbox reflects the value from state
                                          onChange={(e) => {
                                            const newValue = e.target.checked;
                                            field.onChange(newValue); // Update form state
                                            handleCheckboxAnswer(newValue, index, checkboxIndex); // Update internal state
                                          }}
                                        />
                                      }
                                      label={lang === 'ar' ? checkbox?.valueArabic : checkbox?.value}
                                      sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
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
                                      value={radio.value} // Use the radio value directly
                                      checked={question.questionAns === radio.value} // Check if this radio button is selected
                                      onChange={(e) => {
                                        const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                                        handleAnswer(newValue, index, radioIndex); // Update the answer on change
                                      }}
                                    />
                                  }
                                  label={lang === 'ar' ? radio?.valueArabic : radio?.value}
                                  sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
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

      <Button type="submit" variant="contained" fullWidth color="primary">
        Submit
      </Button>
    </Box>
  );
}

export default DynamicFields;
