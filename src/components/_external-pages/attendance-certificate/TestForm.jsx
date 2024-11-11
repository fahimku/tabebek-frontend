import React, { useRef } from 'react';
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
import ReactSignatureCanvas from 'react-signature-canvas';
import RefreshIcon from '@mui/icons-material/Refresh';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { StoreApptCertificateInfo } from 'src/services/shared/SharedApi';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';

function DynamicForm({ attID, content }) {
  const dispatch = useDispatch();
  const signatureRef = useRef();
  const navigate = useNavigate();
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

    content?.map((section, sIndex) => {
      var newQ = section?.questionsContent?.map((question, qIndex) => {
        var newAns = data?.content[sIndex]?.questionsContent[qIndex]?.questionAns || '';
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
    console.log({ body });

    dispatch(StoreApptCertificateInfo(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          //   setIsSubmitted('submit');
          //   fetchRef.current = false;
          navigate('/thank-you');
        }
      });
  };

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)}>
      {content?.length > 0 &&
        content?.map((section, sectionIndex) => (
          <Box key={section.id} sx={{ mb: 4 }}>
            <Typography variant="h5" mb={2}>
              {section.sectionTitle}
            </Typography>
            {section.isShowSectionDesc && section.sectionDescription && (
              <Typography variant="body1" mb={2}>
                {section.sectionDescription}
              </Typography>
            )}

            {section.questionsContent.map((question, questionIndex) => (
              <Box key={question?.id} sx={{ mb: 2 }}>
                {question?.isShowQuestionDesc && question?.questionDescription && (
                  <Typography variant="body2">{question?.questionDescription}</Typography>
                )}
                {/* Terms and Conditions */}
                {question?.qType === 'Terms and Conditions' && (
                  <>
                    <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                      {question?.questionTitle}
                    </Typography>
                    <Typography variant="body2" dangerouslySetInnerHTML={{ __html: question?.termsAndConditions }} />
                  </>
                )}

                {/* Short Text */}
                {question?.qType === 'Short Text' && (
                  <MuiTextField
                    name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                    label={question?.questionTitle || ''}
                    isRequired={question?.isRequired}
                    control={control}
                    rules={{
                      required: question?.isRequired,
                    }}
                  />
                )}
                {/* Long Text */}
                {question?.qType === 'Long Text' && (
                  <MuiTextField
                    name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                    label={question?.questionTitle || ''}
                    isRequired={question?.isRequired}
                    type="textarea"
                    control={control}
                    rules={{
                      required: question?.isRequired,
                    }}
                  />
                )}
                {/* Date Input */}
                {question.qType === 'Date' && (
                  <MuiDatePicker
                    name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                    label={question?.questionTitle || ''}
                    inputFormat="dd-MM-yyyy"
                    isfuture={true}
                    isRequired={question?.isRequired}
                    control={control}
                    rules={{
                      required: question?.isRequired,
                    }}
                  />
                )}

                {/* Checkbox Group */}
                {question?.qType === 'Checkboxes' && (
                  <>
                    <FormControl component="fieldset" required={question?.isRequired}>
                      <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                        {question?.questionTitle}
                        {question?.isRequired && <span style={{ color: question?.isRequired ? 'red' : '' }}>*</span>}
                      </Typography>
                      <FormGroup row>
                        {question?.checkBoxContent &&
                          question?.checkBoxContent?.map((checkbox, checkboxIndex) => (
                            <Controller
                              key={checkbox.id}
                              name={`content.${sectionIndex}.questionsContent.${questionIndex}.checkBoxContent.${checkboxIndex}.valueAns`}
                              control={control}
                              render={({ field }) => (
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      {...field}
                                      checked={field.value}
                                      onChange={(e) => field.onChange(e.target.checked)}
                                    />
                                  }
                                  label={checkbox?.value || `Option ${checkboxIndex + 1}`}
                                />
                              )}
                            />
                          ))}
                      </FormGroup>
                    </FormControl>
                  </>
                )}

                {/* Radio Button Group */}
                {question?.qType === 'Radio Button' && (
                  <>
                    {question?.radioBtnContent && (
                      <Controller
                        name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                        control={control}
                        render={({ field }) => (
                          <FormControl component="fieldset" required={question?.isRequired}>
                            <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                              {question?.questionTitle}
                              {question?.isRequired && (
                                <span style={{ color: question?.isRequired ? 'red' : '' }}>*</span>
                              )}
                            </Typography>
                            <RadioGroup row {...field}>
                              {question?.radioBtnContent?.map((radio, radioIndex) => (
                                <FormControlLabel
                                  key={radio.id}
                                  value={radio.value}
                                  control={<Radio />}
                                  label={radio?.value || `Option ${radioIndex + 1}`}
                                />
                              ))}
                            </RadioGroup>
                          </FormControl>
                        )}
                        rules={{
                          required: question?.isRequired,
                        }}
                      />
                    )}
                  </>
                )}

                {question?.qType === 'Signature' && (
                  <>
                    <Grid container spacing={2}>
                      <Grid item xs={12} display="flex" justifyContent="start" alignItems="center" flexWrap="wrap">
                        <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                          {question?.questionTitle}
                          <span style={{ color: question?.isRequired ? 'red' : '' }}>*</span>
                        </Typography>
                        <IconButton
                          onClick={() =>
                            clearSignature(`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`)
                          }
                        >
                          <RefreshIcon />
                        </IconButton>
                      </Grid>
                      <Grid item xs={12} display="flex" justifyContent="start" flexWrap="wrap">
                        <Paper>
                          <Controller
                            name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                            control={control}
                            required={question?.isRequired}
                            render={({ field, fieldState }) => {
                              return (
                                <FormControl
                                  sx={{
                                    width: '100%',
                                    borderRadius: '5px',
                                    border: (t) =>
                                      fieldState?.error ? '1px solid red' : `1px solid ${t?.palette?.primary?.main}`,
                                  }}
                                >
                                  <ReactSignatureCanvas
                                    canvasProps={{
                                      width: 250,
                                      height: 200,
                                      className: 'signature-canvas',
                                    }}
                                    ref={signatureRef}
                                    onEnd={() => field.onChange(formatIntoPng())}
                                  />
                                </FormControl>
                              );
                            }}
                            defaultValue=""
                            rules={{
                              required: question?.isRequired,
                            }}
                          />
                        </Paper>
                      </Grid>
                    </Grid>
                  </>
                )}
              </Box>
            ))}
          </Box>
        ))}

      <Button type="submit" variant="contained" fullWidth color="primary">
        Submit
      </Button>
    </Box>
  );
}

export default DynamicForm;
