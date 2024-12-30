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

function DynamicFieldNew({ attID, content }) {
  const dispatch = useDispatch();
  const signatureRef = useRef();
  const navigate = useNavigate();
  const reactQuillRef = useRef();

  const [expand, setExpand] = useState(true);
  const [questionCards, setQuestionCards] = useState(content);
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

  const toggleIcon = (
    <IconButton onClick={() => setExpand((prev) => !prev)} className="toggleStyle">
      <ExpandMoreIcon />
    </IconButton>
  );

  const formatIntoPng = (i) => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      handleAnswer(dataURL, i);
      return dataURL;
    }
  };
  const clearSignature = (i) => {
    signatureRef.current.clear();
    handleAnswer('', i);
  };

  const onSubmit = () => {
    let err = false;

    questionCards.some((value) => {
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
      id: attID,
      content: {
        sections: questionCards,
      },
    };

    dispatch(SubmitPatientConsentForm(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/thank-you');
        }
      });
  };

  const handleAnswer = (value, index) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionAns: value } } });
    });
  };

  const changeLongTextValue = (value, index, key) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };

  console.log(questionCards,"DynamicFieldNew");
  console.log(sectionContent,"sectionContent");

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
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={{ marginTop: "20px" }}>

      {sectionContent?.map((section, index) => (
        <React.Fragment key={section.id}>
          {
          <Accordion sx={style} expanded={expand}>
          <AccordionSummary
            expandIcon={toggleIcon}
            aria-controls={section?.id}
            id={`panel-${section?.id}`}
            // ref={preview}
            // data-handler-id={handlerId}
            sx={summaryStyle}
          >
            <Box className="summaryBox">
              <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
                <Box sx={{ width: '100%', display: 'flex', color: "#000", fontSize: "14px" }}>
                  {section.sectionTitle}
                </Box>
                {/* <Typography
                  variant="overline"
                  sx={{ textDecoration: 'underline', fontStyle: 'italic' }}
                  color={'#757575'}
                >
                  <span onClick={() => toggleSectionDescription(!sectionItem.isShowSectionDesc)}>
                    {!sectionItem.isShowSectionDesc ? t('show') : t('hide')} {t('discription')}
                  </span>
                </Typography> */}
              </Box>
              
            </Box>
          </AccordionSummary>
          <AccordionDetails>
            dsd
            {/* <AddQuestion questionCards={questionCards} setQuestionCards={setQuestionCards} language={language}/> */}
          </AccordionDetails>
        </Accordion>
          
          }
        </React.Fragment>
      ))}
      
      {questionCards?.map((question, index) => (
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
                  onChange={(e) => {
                    console.log('e', e.target.value);
                    handleAnswer(e.target.value, index);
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
                  id={`longText${question.id}_${index}_`}
                  reactQuillRef={reactQuillRef}
                  placeholder="Enter English text..."
                  value={question.longText || ''}
                  onChange={(val) => changeLongTextValue(val, index ,'longText')}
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
                  onChange={(date) => {
                    handleAnswer(date, index);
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
                      <IconButton onClick={() => clearSignature(index)}>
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
              <Grid item xs={6}>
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
              </Grid>
              <Grid item xs={12} display="flex" justifyContent="center">
                {question.signatureType === 'Type' ? (
                  <TextField
                    name=""
                    label=""
                    error={question?.isRequired && Boolean(question?.questionAns)}
                    value={question?.questionAns || ''}
                    size="small"
                    onChange={(e) => {
                      handleAnswer(e.target.value, index);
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
                              onEnd={() => formatIntoPng(index)}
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
                    onChange={(e) => handleAnswer(e.target.checked, index)}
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
                                handleAnswer(newValue, index, radioIndex); // Update the answer on change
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
          // (
          //   <Grid container my={2} spacing={2}>
          //     {['en', 'ar'].map((lang) => (
          //       <Grid item xs={6} key={lang} sx={{ direction: lang === 'ar' ? 'rtl' : 'ltr' }}>
          //         <Box sx={{ mb: 0 }}>
          //           {question?.qType === 'Terms and Conditions' ? (
          //             <FormControlLabel
          //               control={
          //                 <Checkbox
          //                   checked={question.questionAns}
          //                   onChange={(e) => handleAnswer(e.target.checked, index)}
          //                   size="small"
          //                 />
          //               }
          //               label={
          //                 <Typography variant="h6" fontSize={16} fontWeight="bold" color="primary">
          //                   {lang === 'ar' ? question?.questionTitleArabic : question?.questionTitle}
          //                   {question?.isRequired && (
          //                     <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
          //                       *
          //                     </Typography>
          //                   )}
          //                 </Typography>
          //               }
          //             />
          //           ) : (
          //             <Typography variant="h6" mb={0} sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
          //               {lang === 'ar' ? question?.questionTitleArabic : question?.questionTitle}
          //               {question?.isRequired && (
          //                 <Typography
          //                   component={'span'}
          //                   color={
          //                     question?.qType === 'Checkboxes'
          //                       ? question.checkBoxContent.some(({ valueAns }) => Boolean(valueAns))
          //                         ? 'primary'
          //                         : 'error'
          //                       : Boolean(question?.questionAns)
          //                         ? 'primary'
          //                         : 'error'
          //                   }
          //                 >
          //                   *
          //                 </Typography>
          //               )}
          //             </Typography>
          //           )}
          //           {question.isShowQuestionDesc && (
          //             <Typography
          //               variant="body1"
          //               mb={0}
          //               sx={{ textAlign: lang === 'ar' ? 'right' : 'left', fontStyle: 'italic' }}
          //             >
          //               {lang === 'ar' ? question?.questionDescriptionArabic : question?.questionDescription}
          //             </Typography>
          //           )}
          //           {question?.qType === 'Long Text' && (
          //             <Typography
          //               variant="body2"
          //               dangerouslySetInnerHTML={{
          //                 __html: lang === 'ar' ? question?.longTextArabic : question?.longText,
          //               }}
          //               sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
          //             />
          //           )}

          //           {/* Render various question types */}
          //           {question?.qType === 'Terms and Conditions' && (
          //             <Box sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
          //               <Typography
          //                 variant="body2"
          //                 dangerouslySetInnerHTML={{
          //                   __html: lang === 'ar' ? question?.termsAndConditionsArabic : question?.termsAndConditions,
          //                 }}
          //               />
          //             </Box>
          //           )}

          //           {question?.qType === 'Checkboxes' && (
          //             <FormControl
          //               component="fieldset"
          //               required={question?.isRequired}
          //               sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
          //             >
          //               <FormGroup row sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}>
          //                 {question?.checkBoxContent?.map(
          //                   (checkbox, checkboxIndex) =>
          //                     checkbox?.isAdd && (
          //                       <Controller
          //                         key={checkbox.id}
          //                         name={`content.${index}.questionsContent.${index}.checkBoxContent.${checkboxIndex}.valueAns`}
          //                         control={control}
          //                         render={({ field }) => (
          //                           <FormControlLabel
          //                             control={
          //                               <Checkbox
          //                                 {...field}
          //                                 checked={field.value || false} // Ensure checkbox reflects the value from state
          //                                 onChange={(e) => {
          //                                   const newValue = e.target.checked;
          //                                   field.onChange(newValue); // Update form state
          //                                   handleCheckboxAnswer(newValue, index, checkboxIndex); // Update internal state
          //                                 }}
          //                               />
          //                             }
          //                             label={lang === 'ar' ? checkbox?.valueArabic : checkbox?.value}
          //                             sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
          //                           />
          //                         )}
          //                       />
          //                     )
          //                 )}
          //               </FormGroup>
          //             </FormControl>
          //           )}

          //           {question?.qType === 'Radio Button' && (
          //             <FormControl
          //               component="fieldset"
          //               required={question?.isRequired}
          //               sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
          //             >
          //               <RadioGroup row>
          //                 {question?.radioBtnContent?.map(
          //                   (radio, radioIndex) =>
          //                     radio?.isAdd && (
          //                       <FormControlLabel
          //                         key={radio.id}
          //                         control={
          //                           <Radio
          //                             value={radio.value} // Use the radio value directly
          //                             checked={question.questionAns === radio.value} // Check if this radio button is selected
          //                             onChange={(e) => {
          //                               const newValue = e.target.value === question.questionAns ? '' : e.target.value;
          //                               handleAnswer(newValue, index, radioIndex); // Update the answer on change
          //                             }}
          //                           />
          //                         }
          //                         // label={lang === 'ar' ? radio?.valueArabic : radio?.value}
          //                         label={lang === 'ar' ? radio?.valueArabic : radio?.value}
          //                         sx={{ textAlign: lang === 'ar' ? 'right' : 'left' }}
          //                       />
          //                     )
          //                 )}
          //               </RadioGroup>
          //             </FormControl>
          //           )}
          //         </Box>
          //       </Grid>
          //     ))}
          //   </Grid>
          // )
          }
        </React.Fragment>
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