import React, { useRef, useState,useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import {
  Box,
  Typography,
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
  TextField, Accordion, AccordionSummary, AccordionDetails
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import update from 'immutability-helper';
import MuiTextField from 'src/components/form/MuiTextField';
import { SubmitPatientConsentForm } from 'src/services/shared/SharedApi';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import ReactSignatureCanvas from 'react-signature-canvas';
import { toast } from 'react-toastify';
import { QuillEditor } from 'src/components/form/editor';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { SubmitPatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';

function DynamicFieldNew({ templateData, content }) {
  const dispatch = useDispatch();
  const signatureRef = useRef();
  const navigate = useNavigate();
  const reactQuillRef = useRef();

  const [expand, setExpand] = useState(true);
  const [expandedSections, setExpandedSections] = useState({}); // Track individual Accordion states

  // const [questionCards, setQuestionCards] = useState(content);
  const [sectionContent, setSectionContent] = useState(content);

  const { control, handleSubmit, setValue } = useForm({
    // defaultValues: {
    //   content: content?.map((section) => ({
    //     ...section,
    //     questionsContent: section?.questionsContent?.map((question) => ({
    //       ...question,
    //       questionAns: question?.questionAns || null,
    //     })),
    //   })),
    // },
  });

  const toggleAccordion = (sectionId) => {
    setExpandedSections((prev) => ({
      ...prev,
      [sectionId]: !prev[sectionId],
    }));
  };

  const toggleIcon = (
    <IconButton onClick={() => setExpand((prev) => !prev)} className="toggleStyle">
      <ExpandMoreIcon />
    </IconButton>
  );

  const formatIntoPng = (sectionIndex, subSectionIndex = null, questionIndex) => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      handleAnswer(dataURL, sectionIndex, subSectionIndex, questionIndex);
      return dataURL;
    }
  };
  const clearSignature = (sectionIndex, subSectionIndex = null, questionIndex) => {
    signatureRef.current.clear();
    handleAnswer('', sectionIndex, subSectionIndex, questionIndex);
  };

  const onSubmit = () => {
    let err = false;

    sectionContent.some((value) => {
      if (value.isRequired && value.qType !== 'Long Text') {
        if (value.qType === 'Checkboxes') {
          if (!value.checkBoxContent.some(({ valueAns }) => Boolean(valueAns))) {
            err = true;
            return true;
          }
        } else if (!value.questionAns) {
          err = true;
          return true;
        }
      }
      return false;
    });

    if (err) {
      return toast.warn('Please fill required fields');
    }

    // content?.forEach((section, sIndex) => {
    //   const newQ = section?.questionsContent?.map((question, qIndex) => {
    //     const newAns = data?.content[sIndex]?.questionsContent[qIndex]?.questionAns || '';
    //     return {
    //       ...question,
    //       questionAns: newAns,
    //     };
    //   });
    //   formArr.push({
    //     ...section,
    //     questionsContent: newQ,
    //   });
    // });

    const body = {
      id: templateData.id,
      name: templateData?.template_information?.name,
      comment: "",
      activity_log: "",
      content: {
        sections: sectionContent,
      },
    };
    console.log(body,"body");
    

    dispatch(SubmitPatientTemplate(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/thank-you');
        }
      });
  };

  const handleAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex) => {    
    setSectionContent((prevContent) => {
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(prevContent, {
          [sectionIndex]: {
            questionsContent: {
              [subSectionIndex]: {
                questionsContent: {
                  [questionIndex]: { $merge: { questionAns: value } },
                },
              },
            },
          },
        });
      } else {
        // Update a question in the main section
        return update(prevContent, {
          [sectionIndex]: {
            questionsContent: {
              [questionIndex]: { $merge: { questionAns: value } },
            },
          },
        });
      }
    });
  };
  
  // const handleAnswer = (value, index) => {
  //   setSectionContent((prevCards) => {      
  //     return update(prevCards, { [index]: { $merge: { questionAns: value } } });
  //   });
  // };

  const changeLongTextValue = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
    setSectionContent((prevContent) => {
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(prevContent, {
          [sectionIndex]: {
            questionsContent: {
              [subSectionIndex]: {
                questionsContent: {
                  [questionIndex]: { $merge: { longText: value } },
                },
              },
            },
          },
        });
      } else {
        // Update a question in the main section
        return update(prevContent, {
          [sectionIndex]: {
            questionsContent: {
              [questionIndex]: { $merge: { longText: value } },
            },
          },
        });
      }
    });
  };

  console.log(sectionContent,"sectionContent");
  const handleCheckboxAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex, checkboxIndex) => {
    setSectionContent((prevCards) => {
      if (subSectionIndex !== null) {
        // Update a checkbox in a sub-section
        return update(prevCards, {
          [sectionIndex]: {
            questionsContent: {
              [subSectionIndex]: {
                questionsContent: {
                  [questionIndex]: {
                    checkBoxContent: {
                      [checkboxIndex]: {
                        valueAns: { $set: value },
                      },
                    },
                  },
                },
              },
            },
          },
        });
      } else {
        // Update a checkbox in the main section
        return update(prevCards, {
          [sectionIndex]: {
            questionsContent: {
              [questionIndex]: {
                checkBoxContent: {
                  [checkboxIndex]: {
                    valueAns: { $set: value },
                  },
                },
              },
            },
          },
        });
      }
    });
  };
  
  // const handleCheckboxAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
  //   setSectionContent((prevCards) => {
  //     return update(prevCards, {
  //       [index]: {
  //         checkBoxContent: {
  //           [checkBoxIndex]: {
  //             valueAns: { $set: value },
  //           },
  //         },
  //       },
  //     });
  //   });
  // };

  const renderQuestions = (question, sectionIndex, subSectionIndex, questionIndex) => {
      return (
        <React.Fragment key={question.id}>
          {
          question.qType === 'Short Text' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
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
              <Grid item xs={6}>
                <TextField
                  name=""
                  label=""
                  error={question?.isRequired && Boolean(question?.questionAns)}
                  value={question?.questionAns || ''}
                  size="small"
                  // onChange={(e) => {
                  //   handleAnswer(e.target.value, index);
                  // }}
                  onChange={(e) => {
                    handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex);
                  }}
                  fullWidth
                />
              </Grid>
            </Grid>
          ) 
          : question.qType === 'Long Text' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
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
              <Grid item xs={6}>
                <QuillEditor
                  style={{ width: '100%' }}
                  id={`longText${question.id}_${questionIndex}_`}
                  reactQuillRef={reactQuillRef}
                  placeholder="Enter English text..."
                  value={question.longText || ''}
                  // onChange={(val) => changeLongTextValue(val, index ,'longText')}
                  onChange={(val) => {
                    changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex);
                  }}
                />
              </Grid>
            </Grid>
          ) 
          : question.qType === 'Date' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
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
              <Grid item xs={6}>
                <CustomDatePicker
                  label={''}
                  selected={question?.questionAns || ''}
                  // onChange={(date) => {
                  //   handleAnswer(date, index);
                  // }}
                  onChange={(date) => {
                    handleAnswer(date, sectionIndex, subSectionIndex, questionIndex);
                  }}
                />
              </Grid>
            </Grid>
          ) 
          : question.qType === 'Signature' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
                    {question?.questionTitle}
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
                    {question.signatureType === 'Draw' && (
                      <IconButton onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex)}>
                        <RefreshIcon />
                      </IconButton>
                    )}
                  </Typography>
                  {question.isShowQuestionDesc && (
                    <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
                      {question?.questionDescription}
                    </Typography>
                  )}
                </Box>
              </Grid>
              {/* <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'right' }}>
                    {question.signatureType === 'Draw' && (
                      <IconButton onClick={() => clearSignature(index)}>
                        <RefreshIcon />
                      </IconButton>
                    )}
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
              </Grid> */}
              <Grid item xs={12} display="flex" justifyContent="center">
                {question.signatureType === 'Type' ? (
                  <TextField
                    name=""
                    label=""
                    error={question?.isRequired && Boolean(question?.questionAns)}
                    value={question?.questionAns || ''}
                    size="small"
                    // onChange={(e) => {
                    //   handleAnswer(e.target.value, index);
                    // }}
                    onChange={(e) => {
                      handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex);
                    }}
                  />
                ) : (
                  <Paper>
                    <Controller
                      name={`content.questionsContent.${0}.questionAns`}
                      control={control}
                      required={question?.isRequired}
                      render={({ field, fieldState }) => {
                        return (
                          <FormControl
                            sx={{
                              width: '100%',
                              borderRadius: '5px',
                              border: (t) =>
                                // fieldState?.error ? '1px solid red' : `1px solid ${t?.palette?.primary?.main}`,
                                !question?.questionAns ? '1px solid red' : `1px solid ${t?.palette?.primary?.main}`,
                            }}
                          >
                            <ReactSignatureCanvas
                              canvasProps={{
                                width: 250,
                                height: 200,
                                className: 'signature-canvas',
                              }}
                              ref={signatureRef}
                              // onEnd={() => formatIntoPng(index)}
                              onEnd={() => formatIntoPng(sectionIndex, subSectionIndex, questionIndex)}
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
                )}
              </Grid>
            </Grid>
          ) 
          : question.qType === 'Terms and Conditions' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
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
              <Grid item xs={6}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={question.questionAns}
                    // onChange={(e) => handleAnswer(e.target.checked, index)}
                    onChange={(e) => {
                      handleAnswer(e.target.checked, sectionIndex, subSectionIndex, questionIndex);
                    }}
                    size="small"
                  />
                }
                label={
                  <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
                    {question?.questionTitle}
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
                    {/* {question.isShowQuestionDesc && (
                    <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left' }}>
                      {question?.questionDescription}
                    </Typography>
                    )} */}
                    
                  </Typography>
                }
              />
              </Grid>
            </Grid>
          ) 
          :  question.qType === 'Radio Button' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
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
              <Grid item xs={6}>
              <FormControl
                component="fieldset"
                required={question?.isRequired}
                sx={{ textAlign: 'left' }}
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
                                // handleAnswer(newValue, index, radioIndex);
                                handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
                              }}
                              
                            />
                          }
                          // label={lang === 'ar' ? radio?.valueArabic : radio?.value}
                          label={radio?.value}
                          sx={{ textAlign: 'left' }}
                        />
                      )
                  )}
                </RadioGroup>
              </FormControl>
              </Grid>
            </Grid>
          ) 
          : question.qType === 'Checkboxes' ? (
            <Grid container my={2} spacing={2}>
              <Grid item xs={6}>
                <Box sx={{ mb: 0 }}>
                  <Typography variant="h6" mb={0} sx={{ textAlign: 'left' }}>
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
              <Grid item xs={6}>
              <FormControl
                component="fieldset"
                required={question?.isRequired}
                sx={{ textAlign: 'left' }}
              >
                <FormGroup row sx={{ textAlign: 'left' }}>
                  {question?.checkBoxContent?.map(
                    (checkbox, checkboxIndex) =>
                      checkbox?.isAdd && (
                        <Controller
                          key={checkbox.id}
                          name={`content.${sectionIndex}.questionsContent.${subSectionIndex}.checkBoxContent.${checkboxIndex}.valueAns`}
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
                                    // handleCheckboxAnswer(newValue, sectionIndex, subSectionIndex, questionIndex); // Update internal state
                                    handleCheckboxAnswer(
                                      newValue,
                                      sectionIndex,
                                      subSectionIndex,
                                      questionIndex,
                                      checkboxIndex
                                    ); // Update internal state
                                    
                                  }}
                                  
                                />
                              }
                              label={checkbox?.value}
                              sx={{ textAlign: 'left' }}
                            />
                          )}
                        />
                      )
                  )}
                </FormGroup>
              </FormControl>
              </Grid>
            </Grid>
          )
          : ""
          }
        </React.Fragment>
      )
  }; 

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={{ marginTop: "20px" }}>
      {sectionContent?.map((section, sectionIndex) => (
        // <Accordion key={section.id} sx={style} expanded={!!expandedSections[section.id]}>
        //   <AccordionSummary
        //     // expandIcon={toggleIcon}
        //     expandIcon={
        //       <IconButton onClick={() => toggleAccordion(section.id)} className="toggleStyle">
        //         <ExpandMoreIcon />
        //       </IconButton>
        //     }
        //     aria-controls={section?.id}
        //     id={`panel-${section?.id}`}
        //     sx={summaryStyle}
        //   >
            // <Box key={section.id} className="summaryBox">
            //   <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
            //     <Box sx={{ width: '100%', display: 'flex', color: '#000', fontSize: '14px' }}>
            //       {section.sectionTitle}
            //     </Box>
            //   </Box>
            // </Box>
            <>
              <Box 
                sx={{
                  marginTop: '1rem',
                  backgroundColor: '#f3f3f3',
                  padding: '5px 10px',
                  fontSize: '12px',
                }}
              >
                <Typography variant="h6" fontWeight="bold">
                  {section.sectionTitle}
                </Typography>
              </Box>
              {section.questionsContent?.map((subSection, subSectionIndex) => (
                subSection.type === 'section' ? (
                  <Box key={subSection.id} >
                    {/* Subsection Title */}
                    <Typography variant="h6" fontWeight="light" sx={{ marginTop: '1rem', backgroundColor: '#f3f3f3', padding: '3px 10px', fontSize: '11px' }}>
                      {subSection.sectionTitle}
                    </Typography>

                    {/* Render Subsection Questions */}
                    {subSection.questionsContent?.length > 0 ? (
                      <Box>
                        {subSection.questionsContent.map((question, questionIndex) => (
                          renderQuestions(question, sectionIndex, subSectionIndex, questionIndex)
                        ))}
                      </Box>
                    ) : (
                      <Typography>No content available.</Typography>
                    )}
                  </Box>
                ) : (
                  // If subSection.type is not 'section', render it directly as a question
                  renderQuestions(subSection, sectionIndex, null, subSectionIndex)
                )
              ))}
          {/* // </AccordionSummary> */}
          {/* // <AccordionDetails> */}
            {/* {section.questionsContent?.map((subSection, subSectionIndex) => (
              subSection.type === 'section' ? (
                    <Box 
                    sx={{
                      marginTop: '1rem',
                      backgroundColor: '#f3f3f3',
                      padding: '3px 10px',
                      fontSize: '11px',
                    }}
                  >
                    <Typography variant="h6" fontWeight="light">
                    {subSection.sectionTitle}
                    </Typography>
                  </Box>

                  <Box key={subSection.id}>
                    {subSection.questionsContent?.length > 0 ? (
                      subSection.questionsContent.map((question, questionIndex) => (
                        renderQuestions(question, sectionIndex, subSectionIndex, questionIndex)
                      ))
                    ) : (
                      <Typography>No content available.</Typography>
                    )}
                  </Box>
                  
                  //     {subSection.questionsContent?.length > 0 ? (
                //       subSection.questionsContent.map((question, questionIndex) => (
                //         renderQuestions(question, sectionIndex, subSectionIndex, questionIndex)
                //       ))
                //     ) : (
                //       <Typography>No content available.</Typography>
                //     )}
                // <Accordion key={subSection.id} sx={style} expanded={!!expandedSections[subSection.id]}>
                //   <AccordionSummary
                //     // expandIcon={toggleIcon}
                //     expandIcon={
                //       <IconButton onClick={() => toggleAccordion(subSection.id)} className="toggleStyle">
                //         <ExpandMoreIcon />
                //       </IconButton>
                //     }
                //     aria-controls={subSection?.id}
                //     id={`sub-panel-${subSection?.id}`}
                //     sx={summaryStyle}
                //   >
                //     <Box className="summaryBox">
                //       <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                //         <Box sx={{ width: '100%', display: 'flex', color: '#000', fontSize: '14px' }}>
                //           {subSection.sectionTitle}
                //         </Box>
                //       </Box>
                //     </Box>
                //   </AccordionSummary>
                //   <AccordionDetails>
                //     {subSection.questionsContent?.length > 0 ? (
                //       subSection.questionsContent.map((question, questionIndex) => (
                //         renderQuestions(question, sectionIndex, subSectionIndex, questionIndex)
                //       ))
                //     ) : (
                //       <Typography>No content available.</Typography>
                //     )}
                //   </AccordionDetails>
                // </Accordion>
              ) : (
                renderQuestions(subSection, sectionIndex, null, subSectionIndex)
              )
            ))} */}
          {/* // </AccordionDetails> */}
        {/* // </Accordion> */}
        </>
      ))}

      <Button type="submit" variant="contained" onClick={() => onSubmit()} fullWidth color="primary" sx={{marginTop: "20px" }}>
        Submit
      </Button>
    </Box>
  );
}

export default DynamicFieldNew;

const style = {
  marginBottom: '.5rem',
  backgroundColor: 'white',
  borderRadius: '5px',
};

const summaryStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  fontSize: { xs: '12px', lg: '16px' },
  fontWeight: '600',
  textTransform: 'capitalize',
  width: '100%',
  backgroundColor: (t) => t.palette.grey[300],
  color: (t) => t.palette.grey[300],
  borderRadius: '5px 5px 0 0',
  '.secTitleStyle': {
    height: '2.2rem',
    background: 'transparent',
    border: 'none',
    padding: '5px',
    width: '80%',
    ':hover': {
      border: (t) => `2px solid ${t.palette.primary.main}`,
      borderRadius: '5px',
    },
    ':focus': {
      outlineColor: (t) => t.palette.primary.main,
    },
  },
  '.toggleStyle': {
    borderRadius: '50%',
    width: '3rem',
    height: '3rem',
  },
  '.summaryBox': {
    display: 'flex',
    alignItems: 'center',
    width: '95%',
  },
  '.dragIcon': {
    marginRight: '5px',
    cursor: 'move',
    borderRadius: '50%',
    '.MuiSvgIcon-root': {
      cursor: 'move',
      fontSize: '1.6rem',
    },
  },
};