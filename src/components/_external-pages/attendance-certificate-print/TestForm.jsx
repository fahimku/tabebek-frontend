import React from 'react';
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
  FormGroup,
  Paper,
} from '@mui/material';

import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

function DynamicForm({ content }) {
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

  return (
    <Box>
      {content?.length > 0 &&
        content?.map((section, sectionIndex) => (
          <Box key={section.id} sx={{ mb: 4 }}>
            <Box mt={1}>
              <Typography variant="h5" mb={0}>
                {section.sectionTitle}
              </Typography>
              {section.isShowSectionDesc && section.sectionDescription && (
                <Typography variant="body1" mb={0} sx={{ fontStyle: 'italic' }}>
                  {section?.sectionDescription}
                </Typography>
              )}
            </Box>

            {section.questionsContent.map((question, questionIndex) => (
              <Box key={question?.id} sx={{ mb: 2 }}>
                {/* {question?.isShowQuestionDesc && question?.questionDescription && (
                  <Typography variant="body1" sx={{ fontStyle: 'italic' }}>
                    {question?.questionDescription}
                  </Typography>
                )} */}
                {/* Terms and Conditions */}
                {question?.qType === 'Terms and Conditions' && (
                  <>
                    <Typography variant="h5" mb={0}>
                      {question?.questionTitle}
                    </Typography>
                    {section.isShowSectionDesc && section.sectionDescription && (
                      <Typography variant="body1" mb={0} sx={{ fontStyle: 'italic' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}
                    <Box mt={0.5}>
                      <Typography variant="body2" dangerouslySetInnerHTML={{ __html: question?.termsAndConditions }} />
                    </Box>
                  </>
                )}

                {/* Short Text */}
                {question?.qType === 'Short Text' && (
                  <>
                    <Typography variant="h5" sx={{ textAlign: 'left' }}>
                      {question?.questionTitle}
                    </Typography>
                    {question.isShowQuestionDesc && (
                      <Typography variant="body1" fontStyle={'italic'} sx={{ textAlign: 'left' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}
                    <Box mt={0.5}>
                      <MuiTextField
                        name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                        // label={question?.questionTitle || ''}
                        isRequired={false}
                        control={control}
                        disabled
                        rules={{
                          required: false,
                        }}
                      />
                    </Box>
                  </>
                )}
                {/* Long Text */}
                {question?.qType === 'Long Text' && (
                  <>
                    <Typography variant="h5" sx={{ textAlign: 'left' }}>
                      {question?.questionTitle}
                    </Typography>
                    {question.isShowQuestionDesc && (
                      <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}
                    <Box mt={0.5}>
                      <MuiTextField
                        name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                        // label={question?.questionTitle || ''}
                        isRequired={false}
                        type="textarea"
                        control={control}
                        disabled
                        rules={{
                          required: false,
                        }}
                      />
                    </Box>
                  </>
                )}
                {/* Date Input */}
                {question.qType === 'Date' && (
                  <>
                    <Typography variant="h5" sx={{ textAlign: 'left' }}>
                      {question?.questionTitle}
                    </Typography>
                    {question.isShowQuestionDesc && (
                      <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}

                    <Box mt={0.5}>
                      <MuiDatePicker
                        name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                        // label={question?.questionTitle || ''}
                        inputFormat="dd-MM-yyyy"
                        disabled
                        isfuture={true}
                        isRequired={false}
                        control={control}
                        rules={{
                          required: false,
                        }}
                      />
                    </Box>
                  </>
                )}

                {/* Checkbox Group */}
                {question?.qType === 'Checkboxes' && (
                  <>
                    <Typography variant="h5" sx={{ textAlign: 'left' }}>
                      {question?.questionTitle}
                    </Typography>
                    {question.isShowQuestionDesc && (
                      <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}
                    <Box mb={0.5}>
                      <FormControl component="fieldset" required={question?.isRequired}>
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
                                        disabled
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
                    </Box>
                  </>
                )}

                {/* Radio Button Group */}
                {question?.qType === 'Radio Button' && (
                  <>
                    <Typography variant="h5" sx={{ textAlign: 'left' }}>
                      {question?.questionTitle}
                    </Typography>
                    {question.isShowQuestionDesc && (
                      <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}
                    <Box mb={0.5}>
                      {question?.radioBtnContent && (
                        <Controller
                          name={`content.${sectionIndex}.questionsContent.${questionIndex}.questionAns`}
                          control={control}
                          render={({ field }) => (
                            <FormControl component="fieldset" required={question?.isRequired}>
                              <RadioGroup row {...field}>
                                {question?.radioBtnContent?.map((radio, radioIndex) => (
                                  <FormControlLabel
                                    disabled
                                    key={radio.id}
                                    value={radio.value}
                                    control={<Radio disabled />}
                                    label={radio?.value || `Option ${radioIndex + 1}`}
                                  />
                                ))}
                              </RadioGroup>
                            </FormControl>
                          )}
                          rules={{
                            required: false,
                          }}
                        />
                      )}
                    </Box>
                  </>
                )}

                {question?.qType === 'Signature' && (
                  <>
                    <Typography variant="h5" sx={{ textAlign: 'left' }}>
                      {question?.questionTitle}
                    </Typography>
                    {question.isShowQuestionDesc && (
                      <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                        {question?.questionDescription}
                      </Typography>
                    )}
                    <Box mt={0.5} mb={0.5}>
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
                    </Box>
                  </>
                )}
              </Box>
            ))}
          </Box>
        ))}
    </Box>
  );
}

export default DynamicForm;
