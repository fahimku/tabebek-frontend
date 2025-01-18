import React, { useRef, useState, useEffect } from 'react';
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
  TextField,
  Accordion,
  Select,
  MenuItem,
  ToggleButton,
  ToggleButtonGroup,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';
import update from 'immutability-helper';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import ReactSignatureCanvas from 'react-signature-canvas';
import { toast } from 'react-toastify';
import { QuillEditor } from 'src/components/form/editor';
import { SubmitPatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { Rating } from 'react-simple-star-rating';
import styled from '@emotion/styled';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import TemplateNoteBodyChart from './TemplateNoteBodyChart';

function DynamicFieldNew({ templateData, content }) {
  const dispatch = useDispatch();
  const signatureRef = useRef();
  const navigate = useNavigate();
  const reactQuillRef = useRef();

  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [sectionContent, setSectionContent] = useState(content);
  const language = templateData?.template_information?.language;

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
  const tableStyles = {
    borderCollapse: 'collapse',
    width: '100%',
    border: '1px solid #ddd',
    marginBottom:'0.5rem'
  };
  
  const cellStyles = {
    border: '1px solid #ddd',
    padding: '8px',
  };

  const formatIntoPng = (sectionIndex, subSectionIndex = null, questionIndex, language) => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      handleAnswer(dataURL, sectionIndex, subSectionIndex, questionIndex, "english");
      return dataURL;
    }
  };

  const clearSignature = (sectionIndex, subSectionIndex = null, questionIndex,language) => {
    signatureRef.current.clear();
    handleAnswer('', sectionIndex, subSectionIndex, questionIndex, "english");
  };

  const onSubmit = async () => {
    // Use a functional update to ensure the latest value of isSubmitting
    setIsSubmitting((prevSubmitting) => {
      if (prevSubmitting) {
        return true; // Prevent further execution if already submitting
      }
      return true;
    });
  
    // Prevent multiple dispatch calls
    if (isSubmitting) {
      return;
    }
  
    let errorFound = false; // Track if an error is found
  
    sectionContent.some((section) => {
      return section.questionsContent.some((question) => {
        if (question.isRequired) {
          // Determine the title to use based on the language
          const questionTitle =
            language === 'arabic'
              ? question.questionTitleArabic
              : language === 'both'
              ? question.questionTitle
              : question.questionTitle || question.questionTitleArabic;
  
          // Validate Short Text, Date, Drop Down, Yes/No, Signature, Star Rating
          if (
            ['Short Text', 'Date', 'Drop Down', 'Yes/No', 'Star Rating'].includes(
              question.qType
            )
          ) {
            if (
              language === 'arabic'
                ? !question.questionAnsArabic ||
                  (typeof question.questionAnsArabic === 'string' &&
                    question.questionAnsArabic.trim() === '')
                : !question.questionAns ||
                  (typeof question.questionAns === 'string' &&
                    question.questionAns.trim() === '')
            ) {
              toast.warn(`${questionTitle} is required. Please fill it.`, {
                toastId: 'form-error',
                autoClose: 3000,
              });
              errorFound = true;
              return true; // Exit loop as soon as the first error is found
            }
          }
  
          // Validate Checkboxes
          if (question.qType === 'Checkboxes') {
            const isAnyChecked = question.checkBoxContent.some(
              (checkbox) => checkbox.valueAns || checkbox.valueAnsArabic
            );
            if (!isAnyChecked) {
              toast.warn(
                `${questionTitle} requires at least one checkbox to be selected.`,
                {
                  toastId: 'form-error',
                  autoClose: 3000,
                }
              );
              errorFound = true;
              return true;
            }
          }
  
          // Validate Select Matrix
          if (question.qType === 'Select Matrix') {
            const isAnyChecked = question.matrixRowsArr.some((row) =>
              row.columns.some((col) => col === true)
            );
  
            if (!isAnyChecked) {
              toast.warn(
                `${questionTitle} requires at least one selection in the matrix.`,
                {
                  toastId: 'form-error',
                  autoClose: 3000,
                }
              );
              errorFound = true;
              return true;
            }
          }
  
          // Validate other field types here...
        }
        return false; // Continue if no error found for this question
      });
    });
  
    if (errorFound) {
      setIsSubmitting(false); // Reset the submitting state if validation fails
      return;
    }
  
    const body = {
      id: templateData.id,
      name: templateData?.template_information?.name,
      comment: '',
      activity_log: '',
      content: {
        sections: sectionContent,
      },
    };
  
    console.log(body, 'body');
  
    try {
      const response = await dispatch(SubmitPatientTemplate(body)).unwrap();
      if (response?.data?.success) {
        navigate('/thank-you');
      }
    } catch (error) {
      toast.error('An error occurred while submitting the form.');
    } finally {
      setIsSubmitting(false); // Reset loading state after API call
    }
  };
  
  const handleAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {    
    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update a question in a sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: language === "english" 
                                        ? { questionAns: value } 
                                        : { questionAnsArabic: value },
                                },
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
                        [questionIndex]: {
                            $merge: language === "english" 
                                ? { questionAns: value } 
                                : { questionAnsArabic: value },
                        },
                    },
                },
            });
        }
    });
  };

  const handleRadioAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {
    setSectionContent((prevContent) => {
        // Get the current radio options to find the corresponding Arabic/English values
        const radioOptions = subSectionIndex !== null
            ? prevContent[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex].radioBtnContent
            : prevContent[sectionIndex].questionsContent[questionIndex].radioBtnContent;

        // Find the corresponding Arabic/English value for the selected option
        const selectedRadio = radioOptions.find(
            (radio) =>
                radio.value === value || radio.valueArabic === value
        );

        const englishValue = selectedRadio?.value || ""; // English option
        const arabicValue = selectedRadio?.valueArabic || ""; // Arabic option

        if (subSectionIndex !== null) {
            // Update in sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: {
                                        questionAns: englishValue, // Set the English option
                                        questionAnsArabic: arabicValue, // Set the Arabic option
                                    },
                                },
                            },
                        },
                    },
                },
            });
        } else {
            // Update in main section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [questionIndex]: {
                            $merge: {
                                questionAns: englishValue, // Set the English option
                                questionAnsArabic: arabicValue, // Set the Arabic option
                            },
                        },
                    },
                },
            });
        }
    });
  };

  const changeLongTextValue = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {
    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update a question in a sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: language === "english"
                                        ? { longText: value }
                                        : { longTextArabic: value },
                                },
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
                        [questionIndex]: {
                            $merge: language === "english"
                                ? { longText: value }
                                : { longTextArabic: value },
                        },
                    },
                },
            });
        }
    });
  };

  const handleTermConditonAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update a question in a sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: {
                                        questionAns: value, // Update English value
                                        questionAnsArabic: value, // Sync Arabic value
                                    },
                                },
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
                        [questionIndex]: {
                            $merge: {
                                questionAns: value, // Update English value
                                questionAnsArabic: value, // Sync Arabic value
                            },
                        },
                    },
                },
            });
        }
    });
};

  const handleCheckboxAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex, checkboxIndex, language) => {
    setSectionContent((prevCards) => {
        const updatedCheckboxValues = (
            subSectionIndex !== null
                ? prevCards[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex].checkBoxContent
                : prevCards[sectionIndex].questionsContent[questionIndex].checkBoxContent
        ).map((checkbox, index) => {
            if (index === checkboxIndex) {
                // Update both valueAns and valueAnsArabic
                return {
                    ...checkbox,
                    valueAns: value, // Update English valueAns
                    valueAnsArabic: value, // Sync Arabic valueAnsArabic
                };
            }
            return checkbox;
        });

        // Prepare new `questionAns` and `questionAnsArabic` as lists of checked values
        const updatedQuestionAns = updatedCheckboxValues
            .filter((checkbox) => checkbox.valueAns)
            .map((checkbox) => checkbox.value);

        const updatedQuestionAnsArabic = updatedCheckboxValues
            .filter((checkbox) => checkbox.valueAnsArabic)
            .map((checkbox) => checkbox.valueArabic);

        // Normalize values (set to empty string if no values are selected)
        const normalizedQuestionAns = updatedQuestionAns.length > 0 ? updatedQuestionAns : "";
        const normalizedQuestionAnsArabic = updatedQuestionAnsArabic.length > 0 ? updatedQuestionAnsArabic : "";

        if (subSectionIndex !== null) {
            // Update in sub-section
            return update(prevCards, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: {
                                        questionAns: normalizedQuestionAns,
                                        questionAnsArabic: normalizedQuestionAnsArabic,
                                    },
                                    checkBoxContent: { $set: updatedCheckboxValues },
                                },
                            },
                        },
                    },
                },
            });
        } else {
            // Update in main section
            return update(prevCards, {
                [sectionIndex]: {
                    questionsContent: {
                        [questionIndex]: {
                            $merge: {
                                questionAns: normalizedQuestionAns,
                                questionAnsArabic: normalizedQuestionAnsArabic,
                            },
                            checkBoxContent: { $set: updatedCheckboxValues },
                        },
                    },
                },
            });
        }
    });
  };
  
  const handleMatrixChange = (sectionIndex, subSectionIndex = null, questionIndex, rowId, colIndex ) => {
    setSectionContent((prevCards) => {
      // Utility function to update matrix rows and `questionAns`
      const updateMatrix = (questions) => {
        // Update matrix rows
        const updatedRows = questions.matrixRowsArr.map((row) =>
          row.id === rowId
            ? {
                ...row,
                columns: row.columns.map((col, index) =>
                  index === colIndex ? !col : col
                ),
              }
            : row
        );
  
        // Check if all columns in all rows are unchecked
        const allUnchecked = updatedRows.every((row) =>
          row.columns.every((col) => !col)
        );
  
        // Generate `questionAns` value
        const updatedAns = allUnchecked
          ? "" // If all unchecked, set to an empty string
          : updatedRows.map((row) => ({
              name: row.name,
              selectedIndex: row.columns.findIndex((col) => col),
            }));
  
        return {
          ...questions,
          matrixRowsArr: updatedRows,
          questionAns: updatedAns, // Update questionAns
        };
      };
  
      if (subSectionIndex !== null) {
        // Update a matrix in a sub-section
        return update(prevCards, {
          [sectionIndex]: {
            questionsContent: {
              [subSectionIndex]: {
                questionsContent: {
                  [questionIndex]: {
                    $apply: updateMatrix,
                  },
                },
              },
            },
          },
        });
      } else {
        // Update a matrix in the main section
        return update(prevCards, {
          [sectionIndex]: {
            questionsContent: {
              [questionIndex]: {
                $apply: updateMatrix,
              },
            },
          },
        });
      }
    });
  };
  
  const handleStarRatingChange = (newValue, sectionIndex, subSectionIndex = null, questionIndex, questionCard) => {
    // Calculate the value to update for both English and Arabic
    const valueToSet = {
        questionAns: newValue === questionCard?.questionAns ? 0 : newValue, // Update English rating
        questionAnsArabic: newValue === questionCard?.questionAnsArabic ? 0 : newValue, // Update Arabic rating
    };

    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update a question in a sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: { $merge: valueToSet },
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
                        [questionIndex]: { $merge: valueToSet },
                    },
                },
            });
        }
    });
  };

  const handleDropDownChange = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
    setSectionContent((prevContent) => {
        // Get the dropdown options to find the corresponding English/Arabic values
        const dropDownOptions = subSectionIndex !== null
            ? prevContent[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex].dropDownContent
            : prevContent[sectionIndex].questionsContent[questionIndex].dropDownContent;

        // Find the corresponding English and Arabic values
        const selectedOption = dropDownOptions.find(
            (option) =>
                option.value === value || option.valueArabic === value
        );

        const englishValue = selectedOption?.value || ""; // English option
        const arabicValue = selectedOption?.valueArabic || ""; // Arabic option

        if (subSectionIndex !== null) {
            // Update in sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: {
                                        questionAns: englishValue, // Update English answer
                                        questionAnsArabic: arabicValue, // Update Arabic answer
                                    },
                                },
                            },
                        },
                    },
                },
            });
        } else {
            // Update in main section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [questionIndex]: {
                            $merge: {
                                questionAns: englishValue, // Update English answer
                                questionAnsArabic: arabicValue, // Update Arabic answer
                            },
                        },
                    },
                },
            });
        }
    });
  };

  const handleDateChange = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update in sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: {
                                        questionAns: value, // Update English date
                                        questionAnsArabic: value, // Update Arabic date
                                    },
                                },
                            },
                        },
                    },
                },
            });
        } else {
            // Update in main section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [questionIndex]: {
                            $merge: {
                                questionAns: value, // Update English date
                                questionAnsArabic: value, // Update Arabic date
                            },
                        },
                    },
                },
            });
        }
    });
  };

  const handleYesNoChange = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {
    // Map values based on language
    const valueMapping = {
        english: {
            yes: "نعم",
            no: "لا",
        },
        arabic: {
            نعم: "yes",
            لا: "no",
        },
    };

    const englishValue = language === "english" ? value : valueMapping.arabic[value];
    const arabicValue = language === "arabic" ? value : valueMapping.english[value];

    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update in sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: {
                                        questionAns: englishValue, // English value
                                        questionAnsArabic: arabicValue, // Arabic value
                                    },
                                },
                            },
                        },
                    },
                },
            });
        } else {
            // Update in main section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [questionIndex]: {
                            $merge: {
                                questionAns: englishValue, // English value
                                questionAnsArabic: arabicValue, // Arabic value
                            },
                        },
                    },
                },
            });
        }
    });
  };

  const handleDetailAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {    
    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update a question in a sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: language === "english" 
                                        ? { details: value } 
                                        : { detailsArabic: value },
                                },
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
                        [questionIndex]: {
                            $merge: language === "english" 
                                ? { details: value } 
                                : { detailsArabic: value },
                        },
                    },
                },
            });
        }
    });
  };

  const handleBodyChart = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {    
    setSectionContent((prevContent) => {
        if (subSectionIndex !== null) {
            // Update a question in a sub-section
            return update(prevContent, {
                [sectionIndex]: {
                    questionsContent: {
                        [subSectionIndex]: {
                            questionsContent: {
                                [questionIndex]: {
                                    $merge: language === "english" 
                                        ? { bodyCharts: value } 
                                        : { bodyCharts: value },
                                },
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
                        [questionIndex]: {
                            $merge: language === "english" 
                                ? { bodyCharts: value } 
                                : { bodyCharts: value },
                        },
                    },
                },
            });
        }
    });
  };

  const renderQuestions1 = (question, sectionIndex, subSectionIndex, questionIndex, language) => {
    const isArabic = language === 'arabic';
    
    return (
      <React.Fragment key={question.id}>
        {question.qType === 'Short Text' ? (
          <Grid container marginTop marginBottom spacing={1}>
          <Grid item xs={12}>
            <Box 
              sx={{
                mb: 0,
                textAlign: isArabic ? 'right' : 'left',
                direction: isArabic ? 'rtl' : 'ltr',
              }}
              >
              <Typography
                variant="p"
                mb={0}
                sx={{
                  
                  fontWeight: '500',
                  fontSize: '12px',
                }}
              >
                {isArabic ? question?.questionTitleArabic : question?.questionTitle}
                {question?.isRequired && (
                  <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                    *
                  </Typography>
                )}
              </Typography>
              {question?.isShowQuestionDesc && (
                question?.questionDescription && (
                  <Typography
                    variant="body1"
                    fontStyle="italic"
                    mb={1}
                    sx={{
                      textAlign: isArabic ? 'right' : 'left',
                      fontSize: '10px',
                    }}
                  >
                    {isArabic ? question?.questionDescriptionArabic : question?.questionDescription}
                  </Typography>
                )
              )}
            </Box>
          </Grid>
          <Grid item xs={12}>
            <TextField
              name=""
              label=""
              error={question?.isRequired && Boolean(question?.questionAns)}
              value={question?.questionAns || ''}
              size="small"
              onChange={(e) => {
                handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex);
              }}
              fullWidth
              sx={{
                direction: isArabic ? 'rtl' : 'ltr',
              }}
            />
          </Grid>
          </Grid>
        ) : question.qType === 'Long Text' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box 
                sx={{
                  mb: 0,
                  textAlign: isArabic ? 'right' : 'left',
                  direction: isArabic ? 'rtl' : 'ltr',
                }}
                >
                <Typography
                  variant="p"
                  mb={0}
                  sx={{
                    
                    fontWeight: '500',
                    fontSize: '12px',
                  }}
                >
                  {isArabic ? question?.questionTitleArabic : question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question?.isShowQuestionDesc && (
                  question?.questionDescription && (
                    <Typography
                      variant="body1"
                      fontStyle="italic"
                      mb={1}
                      sx={{
                        textAlign: isArabic ? 'right' : 'left',
                        fontSize: '10px',
                      }}
                    >
                      {isArabic ? question?.questionDescriptionArabic : question?.questionDescription}
                    </Typography>
                  )
                )}
              </Box>
              {/* <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box> */}
            </Grid>
            <Grid item xs={12}>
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
                sx={{
                  direction: isArabic ? 'rtl' : 'ltr',
                }}
              />
            </Grid>
          </Grid>
        ) : question.qType === 'Date' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              {/* <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box> */}
              <Box 
                sx={{
                  mb: 0,
                  textAlign: isArabic ? 'right' : 'left',
                  direction: isArabic ? 'rtl' : 'ltr',
                }}
                >
                <Typography
                  variant="p"
                  mb={0}
                  sx={{
                    
                    fontWeight: '500',
                    fontSize: '12px',
                  }}
                >
                  {isArabic ? question?.questionTitleArabic : question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question?.isShowQuestionDesc && (
                  question?.questionDescription && (
                    <Typography
                      variant="body1"
                      fontStyle="italic"
                      mb={1}
                      sx={{
                        textAlign: isArabic ? 'right' : 'left',
                        fontSize: '10px',
                      }}
                    >
                      {isArabic ? question?.questionDescriptionArabic : question?.questionDescription}
                    </Typography>
                  )
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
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
        ) : question.qType === 'Signature' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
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
                  question?.questionDescription &&
                  <Typography variant="body1" mb={0} sx={{ textAlign: 'left', fontStyle: 'italic' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12} display="flex" justifyContent="left">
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
        ) : question.qType === 'Terms and Conditions' ? (
          <Grid container spacing={1}>
            {/* <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid> */}
            <Grid item xs={12} sx={{ mt: 2 }}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={question?.questionAns}
                    // onChange={(e) => handleAnswer(e.target.checked, index)}
                    onChange={(e) => {
                      handleAnswer(e.target.checked, sectionIndex, subSectionIndex, questionIndex);
                    }}
                    size="small"
                  />
                }
                label={
                  <Typography variant="p" fontSize={16} fontWeight="500" color="primary">
                    {question?.questionTitle}
                    {question?.isRequired && (
                      <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                        *
                      </Typography>
                    )}
                    {/* {question.isShowQuestionDesc && (
                    <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left',fontSize:"10px" }}>
                      {question?.questionDescription}
                    </Typography>
                    )} */}
                  </Typography>
                }
              />
            </Grid>
          </Grid>
        ) : question.qType === 'Radio Button' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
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
        ) : question.qType === 'Checkboxes' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
                <FormGroup row sx={{ textAlign: 'left' }}>
                  {question?.checkBoxContent?.map((checkbox, checkboxIndex) => 
                    checkbox?.isAdd && (
                      <FormControlLabel
                        key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}`}
                        control={
                          <Checkbox
                            checked={checkbox?.valueAns || false} // Ensure unique binding
                            onChange={(e) => {
                              const newValue = e.target.checked;
                              handleCheckboxAnswer(
                                newValue,
                                sectionIndex,
                                subSectionIndex,
                                questionIndex,
                                checkboxIndex // Pass the specific checkbox index
                              );
                            }}
                          />
                        }
                        label={checkbox?.value}
                        sx={{ textAlign: 'left' }}
                      />
                    )
                  )}
                </FormGroup>
              </FormControl>
            </Grid>
          </Grid>
        ) : question.qType === 'Star Rating' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box>
                <StyledRating
                  value={question?.questionAns || 0}
                  initialValue={question?.questionAns || 0}
                  onClick={(newValue) => {
                    handleInputAreaChange(newValue, sectionIndex, subSectionIndex, questionIndex, question);
                  }}
                  name="customized-color"
                />
              </Box>
            </Grid>
          </Grid>
        ) : question.qType === 'Drop Down' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box>
                <Select
                  size="small"
                  id={question.id}
                  placeholder={`Choose`}
                  fullWidth
                  value={question?.questionAns}
                  onChange={(e) => {
                    const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                    handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
                  }}
                >
                  {question?.dropDownContent?.map(
                    (dropDown, dropDownIndex) =>
                      // dropDown?.isAdd && (
                        <MenuItem key={dropDown.id} value={dropDown.value}>
                          {dropDown.value}
                        </MenuItem>
                      // )
                  )}
                  {/* {defaultCountries.map((c) => {
                        const countryData = parseCountry(c);
                        return (
                          <MenuItem key={countryData.iso2} value={countryData.iso2}>
                            <FlagImage iso2={countryData.iso2} style={{ marginRight: '8px' }} />
                            <Typography marginRight="8px">{countryData.name}</Typography>
                            <Typography color="gray">+{countryData.dialCode}</Typography>
                          </MenuItem>
                        );
                      })} */}
                </Select>
                {/* <StyledRating
                    value={question?.questionAns || 0}
                    initialValue={question?.questionAns || 0}
                    onClick={(newValue) =>{
                      handleInputAreaChange(newValue, sectionIndex, subSectionIndex, questionIndex, question)}
                    }
                    name="customized-color"
                  /> */}
              </Box>
            </Grid>
          </Grid>
        ) : question.qType === 'Yes/No' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" width="100%">
                <ToggleButtonGroup
                  value={question.questionAns}
                  exclusive
                  onChange={(e) => {
                    const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                    handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
                  }}
                  fullWidth
                >
                  <ToggleButton size="small" value={'yes'} style={{ flex: 1, justifyContent: 'flex-start' }}>
                    <Box display="flex" alignItems="center">
                      <Radio
                        checked={question.questionAns === 'yes'}
                        value={'yes'}
                        color="primary"
                        size="small"
                        // disabled={disabled}
                        // disableRipple={disableRipple}
                      />
                      <Typography variant="button">{'Yes'}</Typography>
                    </Box>
                  </ToggleButton>

                  <ToggleButton size="small" value={'no'} style={{ flex: 1, justifyContent: 'flex-start' }}>
                    <Box display="flex" alignItems="center">
                      <Radio
                        checked={question.questionAns === 'no'}
                        value={'no'}
                        // disabled={disabled}
                        color="primary"
                        size="small"
                        // disableRipple={disableRipple}
                      />
                      <Typography variant="button">{'No'}</Typography>
                    </Box>
                  </ToggleButton>
                </ToggleButtonGroup>
              </Box>
            </Grid>
          </Grid>
        ) : question.qType === 'Select Matrix' ? (
          <Grid container spacing={1}>
            <Grid item xs={12}>
              <Box sx={{ mb: 0 }}>
                <Typography variant="p" mb={0} sx={{ textAlign: 'left', fontWeight: '500', fontSize: '12px' }}>
                  {question?.questionTitle}
                  {question?.isRequired && (
                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                      *
                    </Typography>
                  )}
                </Typography>
                {question.isShowQuestionDesc && (
                  question?.questionDescription &&
                  <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                    {question?.questionDescription}
                  </Typography>
                )}
              </Box>
            </Grid>
            <Grid item xs={12}>
              <Box display="flex" width="100%">
              <TableContainer component={Paper}>
                <Table style={tableStyles}>
                  <TableHead>
                    <TableRow>
                      {/* Static First Column */}
                      <TableCell style={cellStyles}></TableCell>
                      {/* Editable Column Headers */}
                      {question?.matrixColumnsArr &&
                        question?.matrixColumnsArr.map((col, colIndex) => (
                          <TableCell key={colIndex} style={cellStyles}>
                            <Typography component={'p'}>{col}</Typography>
                          </TableCell>
                        ))}
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {question?.matrixRowsArr &&
                      question?.matrixRowsArr.map((row) => (
                        <TableRow key={row.id}>
                          {/* Editable First Cell with Row Management */}
                          <TableCell style={cellStyles}>
                            <Typography> {row.name}</Typography>
                          </TableCell>
                          {/* Read-Only Cells with Checkboxes */}
                          {row.columns.map((col, colIndex) => (
                            <TableCell key={colIndex} style={cellStyles}>
                              <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                <Checkbox 
                                  checked={col} 
                                  //  onChange={() => handleMatrixChange(row.id, colIndex)} 
                                  onChange={() =>
                                    handleMatrixChange(sectionIndex, subSectionIndex, questionIndex, row.id, colIndex)
                                  }
                                />
                              </Box>
                            </TableCell>
                          ))}
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
              </Box>
            </Grid>
          </Grid>
        ): (
          ''
        )}
      </React.Fragment>
    );
  };

  const renderQuestions = (question, sectionIndex, subSectionIndex, questionIndex, language) => {
    return (
        <React.Fragment key={question.id}>
            {question.qType === 'Short Text' && (<>
                <Grid container marginTop marginBottom spacing={1}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                mb: 1,
                                display: 'flex',
                                justifyContent: 'space-between', // English left, Arabic right
                                alignItems: 'center',
                            }}
                        >
                          {(language === 'english' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                            {/* Question Titles */}
                              <>
                                    {/* English Title */}
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'left',
                                            direction: 'ltr',
                                        }}
                                    >
                                        {question?.questionTitle}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    {/* Inputs for English and Arabic */}
                                    <TextField
                                        // label={question?.questionTitle}
                                        error={question?.isRequired && !Boolean(question?.questionAns)}
                                        value={question?.questionAns || ''}
                                        size="small"
                                        onChange={(e) => {
                                            handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "english");
                                        }}
                                        fullWidth
                                        sx={{
                                            direction: 'ltr', // English is left-aligned
                                        }}
                                    />
                              </>
                          </Grid>
                          )}
                          {(language === 'arabic' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} 
                                sx={{
                                      textAlign: 'right',
                                      direction: 'rtl',
                                  }}
                              >
                                <>
                                    {/* Arabic Title */}                                 
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    
                                      <TextField
                                        // label={question?.questionTitleArabic}
                                        error={question?.isRequired && !Boolean(question?.questionAnsArabic)}
                                        value={question?.questionAnsArabic || ''}
                                        size="small"
                                        onChange={(e) => {
                                            handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "arabic");
                                        }}
                                        fullWidth
                                        sx={{
                                            direction: 'rtl', // Arabic is right-aligned
                                        }}
                                    />
                                </>
                          </Grid>
                          )}
                        </Box>
                    </Grid> 
                </Grid>
                <Box sx={sectionStyle}></Box>
                </>
            )}
            {question.qType === 'Long Text' && (<>
                <Grid container marginTop marginBottom spacing={1}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                mb: 1,
                                display: 'flex',
                                justifyContent: 'space-between', // English left, Arabic right
                                alignItems: 'center',
                            }}
                        >
                          {(language === 'english' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                            {/* Question Titles */}
                              <>
                                    {/* English Title */}
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'left',
                                            direction: 'ltr',
                                        }}
                                    >
                                        {question?.questionTitle}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.longText !== "<p><br></p>" ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    {/* Inputs for English and Arabic */}
                                    <QuillEditor
                                      style={{ width: '100%' }}
                                      id={`longText${question.id}_${questionIndex}_`}
                                      reactQuillRef={reactQuillRef}
                                      placeholder="Enter English text..."
                                      value={question.longText || ''}
                                      onChange={(val) => {
                                        console.log(val,"val");
                                        // const newValue = val === "<p><br></p>" ? '' : val;
                                        changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex, "english");
                                      }}
                                      sx={{
                                        direction: 'ltr',
                                      }}
                                    />
                                    
                              </>
                          </Grid>
                          )}
                          {(language === 'arabic' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} 
                                sx={{
                                      textAlign: 'right',
                                      direction: 'rtl',
                                  }}
                              >
                                <>
                                    {/* Arabic Title */}                                 
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.longTextArabic !== "<p><br></p>" ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>

                                    <QuillEditor
                                      style={{ width: '100%', textAlign: "right"}}
                                      id={`longText${question.id}_${questionIndex}_arabic`}
                                      reactQuillRef={reactQuillRef}
                                      placeholder="أدخل النص الإنجليزي..."
                                      value={question?.longTextArabic || ''}
                                      onChange={(val) => {
                                        // const newValue = val === "<p><br></p>" ? '' : val;
                                        changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex, "arabic");
                                      }}
                                      sx={{
                                        direction: 'rtl',
                                        textAlign: "right" 
                                      }}
                                    />
                                </>
                          </Grid>
                          )}
                        </Box>
                    </Grid>   
                </Grid>
                <Box sx={sectionStyle}></Box>
                </>
            )}
            {question.qType === 'Date' && (<>
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between', // English left, Arabic right
                        alignItems: 'center',
                    }}
                    >
                    {(language === 'english' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                    {/* Question Titles */}
                      <>
                            {/* English Title */}
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'left',
                                    direction: 'ltr',
                                }}
                            >
                                {question?.questionTitle}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            {/* Inputs for English and Arabic */}
                            
                            <CustomDatePicker
                              label={""}
                              selected={question?.questionAns || ''}
                              onChange={(date) => {
                                handleDateChange(date, sectionIndex, subSectionIndex, questionIndex, "english");
                              }}
                              sx={{
                                direction: 'ltr', // English is left-aligned
                            }}
                            />
                      </>
                    </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} 
                        sx={{
                              textAlign: 'right',
                              direction: 'rtl',
                          }}
                      >
                        <>
                            {/* Arabic Title */}                                 
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'right',
                                    direction: 'rtl',
                                }}
                            >
                                {question?.questionTitleArabic}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                          
                            <CustomDatePicker
                              label={""}
                              selected={question?.questionAnsArabic || ''}
                              onChange={(date) => {
                                handleDateChange(date, sectionIndex, subSectionIndex, questionIndex, "arabic");
                              }}
                              sx={{
                                direction: 'rtl',
                            }}
                            />
                        </>
                    </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
              <Box sx={sectionStyle}></Box>
              </>
            )}
            {question.qType === 'Yes/No' && (<>
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between', // English left, Arabic right
                        alignItems: 'center',
                    }}
                    >
                    {(language === 'english' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                      <>
                            {/* English Title */}
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'left',
                                    direction: 'ltr',
                                }}
                            >
                                {question?.questionTitle}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            {/* Inputs for English and Arabic */}
                            <Box display="flex" width="100%">
                              <ToggleButtonGroup
                                value={question.questionAns}
                                exclusive
                                onChange={(e) => {
                                  const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                                  handleYesNoChange(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                                }}
                                fullWidth
                              >
                                <ToggleButton size="small" value={'yes'} style={{ flex: 1, justifyContent: 'flex-start' }}>
                                  <Box display="flex" alignItems="center">
                                    <Radio
                                      checked={question.questionAns === 'yes'}
                                      value={'yes'}
                                      color="primary"
                                      size="small"
                                      // disabled={disabled}
                                      // disableRipple={disableRipple}
                                    />
                                    <Typography variant="button">{'Yes'}</Typography>
                                  </Box>
                                </ToggleButton>

                                <ToggleButton size="small" value={'no'} style={{ flex: 1, justifyContent: 'flex-start' }}>
                                  <Box display="flex" alignItems="center">
                                    <Radio
                                      checked={question.questionAns === 'no'}
                                      value={'no'}
                                      // disabled={disabled}
                                      color="primary"
                                      size="small"
                                      // disableRipple={disableRipple}
                                    />
                                    <Typography variant="button">{'No'}</Typography>
                                  </Box>
                                </ToggleButton>
                              </ToggleButtonGroup>
                            </Box>
                      </>
                    </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} 
                        sx={{
                              textAlign: 'right',
                              direction: 'rtl',
                          }}
                      >
                        <>
                            {/* Arabic Title */}                                 
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'right',
                                    direction: 'rtl',
                                }}
                            >
                                {question?.questionTitleArabic}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            <Box display="flex" width="100%">
                              <ToggleButtonGroup
                                value={question.questionAnsArabic}
                                exclusive
                                onChange={(e) => {
                                  const newValue = e.target.value === question.questionAnsArabic ? '' : e.target.value;
                                  handleYesNoChange(newValue, sectionIndex, subSectionIndex, questionIndex, "arabic");
                                }}
                                fullWidth
                              >
                                <ToggleButton size="small" value={'نعم'} style={{ flex: 1, justifyContent: 'flex-start' }}>
                                  <Box display="flex" alignItems="center">
                                    <Radio
                                      checked={question.questionAnsArabic === 'نعم'}
                                      value={'نعم'}
                                      color="primary"
                                      size="small"
                                      // disabled={disabled}
                                      // disableRipple={disableRipple}
                                    />
                                    <Typography variant="button">{'نعم'}</Typography>
                                  </Box>
                                </ToggleButton>

                                <ToggleButton size="small" value={'لا'} 
                                style={{ 
                                  flex: 1, 
                                  justifyContent: 'flex-start', 
                                  borderLeft: "1px solid rgba(145, 158, 171, 0.24)",
                                  borderRadius: "8px"

                                }}>
                                  <Box display="flex" alignItems="center">
                                    <Radio
                                      checked={question.questionAnsArabic === 'لا'}
                                      value={'لا'}
                                      // disabled={disabled}
                                      color="primary"
                                      size="small"
                                      // disableRipple={disableRipple}
                                    />
                                    <Typography variant="button">{'لا'}</Typography>
                                  </Box>
                                </ToggleButton>
                              </ToggleButtonGroup>
                            </Box>
                            
                        </>
                    </Grid>
                    )}
                  </Box>
                </Grid>
              </Grid>
              <Box sx={sectionStyle}></Box>
              </>
            )}
            {question.qType === 'Drop Down' && (<>
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between', // English left, Arabic right
                        alignItems: 'center',
                    }}
                    >
                    {(language === 'english' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                      <>
                            {/* English Title */}
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'left',
                                    direction: 'ltr',
                                }}
                            >
                                {question?.questionTitle}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            {/* Inputs for English and Arabic */}
                            <Select
                              size="small"
                              id={question.id}
                              displayEmpty
                              fullWidth
                              value={question?.questionAns || ""}
                              onChange={(e) => {
                                const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                                handleDropDownChange(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                              }}
                            >
                              {/* Placeholder */}
                              <MenuItem value="" disabled>
                                  Choose
                              </MenuItem>
                              {question?.dropDownContent?.map(
                                (dropDown, dropDownIndex) =>
                                  // dropDown?.isAdd && (
                                    <MenuItem key={dropDown.id} value={dropDown.value}>
                                      {dropDown.value}
                                    </MenuItem>
                                  // )
                              )}
                              
                            </Select>
                      </>
                    </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} 
                        sx={{
                              textAlign: 'right',
                              direction: 'rtl',
                          }}
                      >
                        <>
                            {/* Arabic Title */}                                 
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'right',
                                    direction: 'rtl',
                                }}
                            >
                                {question?.questionTitleArabic}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            <Select
                              size="small"
                              id={question.id}
                              displayEmpty // Ensures the placeholder is visible when no value is selected
                              fullWidth
                              value={question?.questionAnsArabic || ''} // Ensure an empty string is set when no value is selected
                              onChange={(e) => {
                                  const newValue = e.target.value === question.questionAnsArabic ? '' : e.target.value;
                                  handleDropDownChange(newValue, sectionIndex, subSectionIndex, questionIndex, "arabic");
                              }}
                              sx={{
                                  direction: 'rtl', // Ensures options are displayed in RTL
                                  textAlign: 'right', // Aligns placeholder and selected value to the right
                              }}
                          >
                              {/* Placeholder */}
                              <MenuItem value="" disabled>
                                  اختر
                              </MenuItem>

                              {/* Dropdown Options */}
                              {question?.dropDownContent?.map((dropDown, dropDownIndex) => (
                                  <MenuItem
                                      key={dropDown.id}
                                      value={dropDown.valueArabic}
                                      sx={{
                                          direction: 'rtl',
                                          textAlign: 'right',
                                      }}
                                  >
                                      {dropDown.valueArabic}
                                  </MenuItem>
                              ))}
                          </Select>

                            
                        </>
                    </Grid>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <>
                    {question?.isShowDetail && (
                      <Box mt="1rem">
                        <MuiTextField
                          changehandler={(newValue) => {
                            handleDetailAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                          }}
                          inputValue={question?.details || ''}
                          name=""
                          label={t('details')}
                          multiline
                          rows={2}
                        />
                      </Box>
                    )}
                    {question?.isAttachBodyChart && (
                      <Box mt="1rem">
                        <TemplateNoteBodyChart 
                          sectionIndex={sectionIndex} 
                          subSectionIndex={subSectionIndex} 
                          questionIndex={questionIndex} 
                          question={question} 
                          handleBodyChart={handleBodyChart}
                        />
                      </Box>
                    )}
                  </>
                </Grid>
              </Grid>
              <Box sx={sectionStyle}></Box>
              </>
            )}
            {question.qType === 'Radio Button' && (<>
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between', // English left, Arabic right
                        alignItems: 'center',
                    }}
                    >
                    {(language === 'english' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                      <>
                            {/* English Title */}
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'left',
                                    direction: 'ltr',
                                }}
                            >
                                {question?.questionTitle}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            {/* Inputs for English and Arabic */}
                            <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
                              <RadioGroup 
                                row={question?.alignmentRdoOrChbx === 'horizontal'}
                              >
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
                                              handleRadioAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                                            }}
                                          />
                                        }
                                        label={radio?.value}
                                        sx={{ textAlign: 'left' }}
                                      />
                                    )
                                )}
                              </RadioGroup>
                            </FormControl>
                            </Box>
                      </>
                    </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} 
                        sx={{
                              textAlign: 'right',
                              direction: 'rtl',
                          }}
                      >
                        <>
                            {/* Arabic Title */}                                 
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'right',
                                    direction: 'rtl',
                                }}
                            >
                                {question?.questionTitleArabic}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
                              <RadioGroup 
                                row={question?.alignmentRdoOrChbx === 'horizontal'}
                              >
                                {question?.radioBtnContent?.map(
                                  (radio, radioIndex) =>
                                    radio.valueArabic && (
                                    radio?.isAdd && (
                                      <FormControlLabel
                                        key={radio.id_+"arabic"}
                                        control={
                                          <Radio
                                            value={radio.valueArabic}
                                            checked={question.questionAnsArabic === radio.valueArabic}
                                            onChange={(e) => {
                                              const newValue = e.target.value === question.questionAnsArabic ? '' : e.target.value;
                                              handleRadioAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "arabic");
                                            }}
                                          />
                                        }
                                        label={radio?.valueArabic}
                                        sx={{ textAlign: 'right', direction: 'rtl', marginRight:"-11px", marginLeft: "16px" }}
                                      />
                                    ))
                                )}
                              </RadioGroup>
                            </FormControl>
                            </Box>
                            
                        </>
                    </Grid>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <>
                    {question?.isShowDetail && (
                      <Box mt="1rem">
                        <MuiTextField
                          changehandler={(newValue) => {
                            handleDetailAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                          }}
                          inputValue={question?.details || ''}
                          name=""
                          label={t('details')}
                          multiline
                          rows={2}
                        />
                      </Box>
                    )}
                    {question?.isAttachBodyChart && (
                      <Box mt="1rem">
                        <TemplateNoteBodyChart 
                          sectionIndex={sectionIndex} 
                          subSectionIndex={subSectionIndex} 
                          questionIndex={questionIndex} 
                          question={question} 
                          handleBodyChart={handleBodyChart}
                        />
                      </Box>
                    )}
                  </>
                </Grid>
              </Grid>
              <Box sx={sectionStyle}></Box>
              </>
            )}
            {question.qType === 'Checkboxes' && (<>
              <Grid container marginTop marginBottom spacing={1}>
                <Grid item xs={12}>
                  <Box
                    sx={{
                        mb: 1,
                        display: 'flex',
                        justifyContent: 'space-between', // English left, Arabic right
                        alignItems: 'center',
                    }}
                    >
                    {(language === 'english' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                      <>
                            {/* English Title */}
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'left',
                                    direction: 'ltr',
                                }}
                            >
                                {question?.questionTitle}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            {/* Inputs for English and Arabic */}
                            <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
                              <FormGroup 
                                row={question?.alignmentRdoOrChbx === 'horizontal'} 
                                sx={{ textAlign: 'left' }}
                              >
                                {question?.checkBoxContent?.map((checkbox, checkboxIndex) => 
                                  checkbox?.value && (
                                  checkbox?.isAdd && (
                                    <FormControlLabel
                                      key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}`}
                                      control={
                                        <Checkbox
                                          checked={checkbox?.valueAns || false} // Ensure unique binding
                                          onChange={(e) => {
                                            const newValue = e.target.checked;
                                            handleCheckboxAnswer(
                                              newValue,
                                              sectionIndex,
                                              subSectionIndex,
                                              questionIndex,
                                              checkboxIndex,
                                              "english"
                                            );
                                          }}
                                        />
                                      }
                                      label={checkbox?.value}
                                      sx={{ textAlign: 'left' }}
                                    />
                                  ))
                                )}
                              </FormGroup>
                            </FormControl>
                            </Box>
                      </>
                    </Grid>
                    )}
                    {(language === 'arabic' || language === 'both') && (
                    <Grid item xs={language === 'both' ? 6 : 12} 
                        sx={{
                              textAlign: 'right',
                              direction: 'rtl',
                          }}
                      >
                        <>
                            {/* Arabic Title */}                                 
                            <Typography
                                variant="p"
                                sx={{
                                    fontWeight: '500',
                                    fontSize: '12px',
                                    textAlign: 'right',
                                    direction: 'rtl',
                                }}
                            >
                                {question?.questionTitleArabic}
                                {question?.isRequired && (
                                    <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                        *
                                    </Typography>
                                )}
                            </Typography>
                            <Box display="flex" width="100%">
                              <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }}>
                                <FormGroup 
                                  row={question?.alignmentRdoOrChbx === 'horizontal'} 
                                  sx={{ textAlign: 'left' }}
                                >
                                  {question?.checkBoxContent?.map((checkbox, checkboxIndex) => 
                                  checkbox?.valueArabic && (
                                    checkbox?.isAdd && (
                                      <FormControlLabel
                                        key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}-arabic`}
                                        control={
                                          <Checkbox
                                            checked={checkbox?.valueAnsArabic || false} // Ensure unique binding
                                            onChange={(e) => {
                                              const newValue = e.target.checked;
                                              handleCheckboxAnswer(
                                                newValue,
                                                sectionIndex,
                                                subSectionIndex,
                                                questionIndex,
                                                checkboxIndex,
                                                "arabic"
                                              );
                                            }}
                                          />
                                        }
                                        label={checkbox?.valueArabic}
                                        sx={{ textAlign: 'right', direction: 'rtl', marginRight:"-11px", marginLeft: "16px" }}
                                      />
                                    )
                                  )
                                  )}
                                </FormGroup>
                              </FormControl>
                            </Box>
                            
                        </>
                    </Grid>
                    )}
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <>
                    {question?.isShowDetail && (
                      <Box mt="1rem">
                        <MuiTextField
                          changehandler={(newValue) => {
                            handleDetailAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                          }}
                          inputValue={question?.details || ''}
                          name=""
                          label={t('details')}
                          multiline
                          rows={2}
                        />
                      </Box>
                    )}
                    {question?.isAttachBodyChart && (
                      <Box mt="1rem">
                        <TemplateNoteBodyChart 
                          sectionIndex={sectionIndex} 
                          subSectionIndex={subSectionIndex} 
                          questionIndex={questionIndex} 
                          question={question} 
                          handleBodyChart={handleBodyChart}
                        />
                      </Box>
                    )}
                  </>
                </Grid>
              </Grid>
              <Box sx={sectionStyle}></Box>
              </>
            )}
            {question.qType === 'Star Rating' && (<>
                <Grid container marginTop marginBottom spacing={1}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                mb: 1,
                                display: 'flex',
                                justifyContent: 'space-between', // English left, Arabic right
                                alignItems: 'center',
                            }}
                        >
                          {(language === 'english' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                            {/* Question Titles */}
                              <>
                                    {/* English Title */}
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'left',
                                            direction: 'ltr',
                                        }}
                                    >
                                        {question?.questionTitle}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    {/* Inputs for English and Arabic */}
                                    <Box>
                                      <StyledRating
                                        value={question?.questionAns || 0}
                                        initialValue={question?.questionAns || 0}
                                        onClick={(newValue) => {
                                          handleStarRatingChange(newValue, sectionIndex, subSectionIndex, questionIndex, question, "english");
                                        }}
                                        name="customized-color"
                                      />
                                    </Box>
                              </>
                          </Grid>
                          )}
                          {(language === 'arabic' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} 
                                sx={{
                                      textAlign: 'right',
                                      direction: 'rtl',
                                  }}
                              >
                                    <>
                                    {/* Arabic Title */}                                 
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    
                                    <Box>
                                    <StyledRating
                                      value={question?.questionAnsArabic || 0}
                                      initialValue={question?.questionAnsArabic || 0}
                                      onClick={(newValue) => {
                                        handleStarRatingChange(newValue, sectionIndex, subSectionIndex, questionIndex, question, "arabic");
                                      }}
                                      name="customized-color"
                                    />
                                  </Box>
                                </>
                          </Grid>
                          )}
                        </Box>
                    </Grid>

                    

                    
                </Grid>
                <Box sx={sectionStyle}></Box>
                </>
            )}
            {question.qType === 'Signature' && (<>
                <Grid container marginTop marginBottom spacing={1}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                mb: 1,
                                display: 'flex',
                                justifyContent: 'space-between', // English left, Arabic right
                                alignItems: 'center',
                            }}
                        >
                          {(language === 'english' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                            {/* Question Titles */}
                              <>
                                    {/* English Title */}
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'left',
                                            direction: 'ltr',
                                        }}
                                    >
                                        {question?.questionTitle}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                        {question.signatureType === 'Draw' && (
                                          <IconButton onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex,"english")}>
                                            <RefreshIcon />
                                          </IconButton>
                                        )}
                                    </Typography>
                              </>
                            
                          </Grid>
                          )}
                          {(language === 'arabic' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} 
                                sx={{
                                      textAlign: 'right',
                                      direction: 'rtl',
                                  }}
                              >
                                <>
                                    {/* Arabic Title */}                                 
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    {question.signatureType === 'Draw' && (
                                      <IconButton onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex,"english")}>
                                        <RefreshIcon />
                                      </IconButton>
                                    )}
                          
                                </>
                          </Grid>
                          )}
                        </Box>
                    </Grid>
                    <Grid item xs={12} display="flex" justifyContent="center">
                      {question.signatureType === 'Type' ? (
                        <TextField
                          name=""
                          fullWidth
                          label=""
                          error={question?.isRequired && Boolean(question?.questionAns)}
                          value={question?.questionAns || ''}
                          size="small"
                          // onChange={(e) => {
                          //   handleAnswer(e.target.value, index);
                          // }}
                          onChange={(e) => {
                            handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex,"english");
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
                                    onEnd={() => formatIntoPng(sectionIndex, subSectionIndex, questionIndex, "english")}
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
                {/* <Box sx={sectionStyle}></Box> */}
                </>
            )}
            {question.qType === 'Terms and Conditions' && (<>
                <Grid container marginTop marginBottom spacing={1}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                mb: 1,
                                display: 'flex',
                                justifyContent: 'space-between', // English left, Arabic right
                                alignItems: 'center',
                            }}
                        >
                          {(language === 'english' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                            {/* Question Titles */}
                              <>
                                    {/* English Title */}
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'left',
                                            direction: 'ltr',
                                        }}
                                    >
                                        {question?.questionTitle}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    {/* Inputs for English and Arabic */}
                                    <Box>
                                      <FormControlLabel
                                        key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-ENGLISH`}
                                        control={
                                          <Checkbox
                                            checked={question?.questionAns || false}
                                            // onChange={(e) => handleAnswer(e.target.checked, index)}
                                            onChange={(e) => {
                                              handleTermConditonAnswer(e.target.checked, sectionIndex, subSectionIndex, questionIndex, "english");
                                            }}
                                            size="small"
                                          />
                                        }
                                        label={
                                          <Typography variant="p" mt={1} fontSize={16} fontWeight="500" color="primary">
                                            {question?.questionTitle}
                                            {question?.isRequired && (
                                              <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                              </Typography>
                                            )}
                                            {question.isShowQuestionDesc && (
                                            <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left',fontSize:"10px" }}>
                                              {question?.questionDescription}
                                            </Typography>
                                            )}
                                          </Typography>
                                        }
                                      />
                                      {question.termsAndConditions && (
                                          <Box
                                              dangerouslySetInnerHTML={{ __html: question.termsAndConditions || '' }}
                                              sx={{
                                                padding: '8px',
                                                fontSize: "13px",
                                                border: '1px solid #ddd',
                                                borderRadius: '4px',
                                                marginTop: '8px',
                                                background: '#f9f9f9',
                                                direction: 'ltr', 
                                                maxHeight: '150px', 
                                                height:'150px',
                                                overflow: 'auto', 
                                              }}
                                            />
                                        
                                        )}
                                    </Box>
                              </>
                          </Grid>
                          )}
                          {(language === 'arabic' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} 
                                sx={{
                                      textAlign: 'right',
                                      direction: 'rtl',
                                  }}
                              >        
                                <>
                                    {/* Arabic Title */}                                 
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    
                                    <Box>
                                    <FormControlLabel
                                      key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-arabic`}
                                      control={
                                        <Checkbox
                                          checked={question?.questionAnsArabic || false}
                                          onChange={(e) => {
                                            handleTermConditonAnswer(e.target.checked, sectionIndex, subSectionIndex, questionIndex, "arabic");
                                          }}
                                          size="small"
                                        />
                                      }
                                      label={
                                        <Typography variant="p" fontSize={16} fontWeight="500" color="primary">
                                          {question?.questionTitleArabic}
                                          {question?.isRequired && (
                                            <Typography component={'span'} color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                              *
                                            </Typography>
                                          )}
                                          {question.isShowQuestionDesc && (
                                          <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left',fontSize:"10px" }}>
                                            {question?.questionDescriptionArabic}
                                          </Typography>
                                          )}
                                        </Typography>
                                      }
                                      sx={{ textAlign: 'right', direction: 'rtl', marginRight:"-11px", marginLeft: "16px" }}
                                    />
                                    {question.termsAndConditionsArabic && (
                                      <Box
                                        dangerouslySetInnerHTML={{ __html: question.termsAndConditionsArabic || '' }}
                                        sx={{
                                          padding: '8px',
                                          fontSize: "13px",
                                          border: '1px solid #ddd',
                                          borderRadius: '4px',
                                          marginTop: '8px',
                                          background: '#f9f9f9',
                                          textAlign: 'right',
                                          direction: 'rtl',
                                          maxHeight: '150px',
                                          height:'150px',
                                          overflow: 'auto',
                                        }}
                                      />
                                    )}
                                  </Box>
                                </>            
                          </Grid>
                          )}
                        </Box>
                    </Grid>    
                </Grid>
                <Box sx={sectionStyle}></Box>
                </>
            )}
            {question.qType === 'Select Matrix' && (<>
                <Grid container marginTop marginBottom spacing={1}>
                    <Grid item xs={12}>
                        <Box
                            sx={{
                                mb: 1,
                                display: 'flex',
                                justifyContent: 'space-between', // English left, Arabic right
                                alignItems: 'center',
                            }}
                        >
                          {(language === 'english' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                            {/* Question Titles */}
                            {language !== 'arabic' && (
                              <>
                                    {/* English Title */}
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'left',
                                            direction: 'ltr',
                                        }}
                                    >
                                        {question?.questionTitle}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                              </>
                            )}
                          </Grid>
                          )}
                          {(language === 'arabic' || language === 'both') && (
                          <Grid item xs={language === 'both' ? 6 : 12} 
                                sx={{
                                      textAlign: 'right',
                                      direction: 'rtl',
                                  }}
                              >
                            {language !== 'english' && (
                                    <>
                                    {/* Arabic Title */}                                 
                                    <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                    </Typography>
                                    
                          
                                </>
                            )}  
                          </Grid>
                          )}
                        </Box>
                    </Grid>
                    <Grid item xs={12} display="flex" justifyContent="center">
                    <Box display="flex" width="100%">
                    <TableContainer component={Paper}>
                      <Table style={tableStyles}>
                        <TableHead>
                          <TableRow>
                            {/* Static First Column */}
                            <TableCell style={cellStyles}></TableCell>
                            {/* Editable Column Headers */}
                            {question?.matrixColumnsArr &&
                              question?.matrixColumnsArr.map((col, colIndex) => (
                                <TableCell key={colIndex} style={cellStyles} sx= {{textAlign:"center"}}>
                                  <Typography component={'p'}>{col}</Typography>
                                </TableCell>
                              ))}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {question?.matrixRowsArr &&
                            question?.matrixRowsArr.map((row) => (
                              <TableRow key={row.id}>
                                {/* Editable First Cell with Row Management */}
                                <TableCell style={cellStyles}>
                                  <Typography> {row.name}</Typography>
                                </TableCell>
                                {/* Read-Only Cells with Checkboxes */}
                                {row.columns.map((col, colIndex) => (
                                  <TableCell key={colIndex} style={cellStyles}>
                                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                      <Checkbox 
                                        checked={col} 
                                        //  onChange={() => handleMatrixChange(row.id, colIndex)} 
                                        onChange={() =>
                                          handleMatrixChange(sectionIndex, subSectionIndex, questionIndex, row.id, colIndex)
                                        }
                                      />
                                    </Box>
                                  </TableCell>
                                ))}
                              </TableRow>
                            ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                    </Box>
                    </Grid>
   
                </Grid>
                <Box sx={sectionStyle}></Box>
                </>
            )}
        </React.Fragment>
    );
  };

  const StyledRating = styled(Rating)({
    '& .MuiRating-iconFilled': {
      color: '#ff6d75',
    },
    '& .MuiRating-iconHover': {
      color: '#ff6d75',
      pointerEvents: 'none',
    },
    '& .MuiRating-iconEmpty': {
      color: '#ff6d75',
      pointerEvents: 'none',
    },
  });

  console.log(sectionContent,"section");
  
  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={formStyle}>
      {sectionContent?.map((section, sectionIndex) => (
        <>
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            padding: '2px 5px',
            fontSize: '12px',
            minHeight: '32px',
            background: 'linear-gradient(90deg, rgba(79,182,187,1) 0%, rgba(0,224,255,1) 100%)',
            marginTop: '5px',
            direction: language === 'arabic' ? 'rtl' : language === 'english' ? 'ltr' : 'ltr', // Default to LTR for both
          }}
        >
          {/* Show Arabic or English based on language */}
          {language === 'arabic' && (
            <Typography
              variant="p"
              sx={{
                fontSize: '12px',
                fontWeight: '500',
                textAlign: 'right',
              }}
            >
              {section?.sectionTitleArabic}
              {section?.isShowSectionDesc && section?.sectionDescriptionArabic && (
                <Typography
                  variant="body1"
                  fontStyle="italic"
                  mb={1}
                  sx={{
                    textAlign: 'right',
                    fontSize: '10px',
                  }}
                >
                  {section?.sectionDescriptionArabic}
                </Typography>
              )}
            </Typography>
          )}

          {language === 'english' && (
            <Typography
              variant="p"
              sx={{
                fontSize: '12px',
                fontWeight: '500',
                textAlign: 'left',
              }}
            >
              {section?.sectionTitle}
              {section?.isShowSectionDesc && section?.sectionDescription && (
                <Typography
                  variant="body1"
                  fontStyle="italic"
                  mb={1}
                  sx={{
                    textAlign: 'left',
                    fontSize: '10px',
                  }}
                >
                  {section?.sectionDescription}
                </Typography>
              )}
            </Typography>
          )}

          {language === 'both' && (
            <Box
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                width: '100%',
              }}
            >
              {/* English Section */}
              <Typography
                variant="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'left',
                  flex: 1,
                  marginLeft: '10px',
                }}
              >
                {section?.sectionTitle}
                {section?.isShowSectionDesc && section?.sectionDescription && (
                  <Typography
                    variant="body1"
                    fontStyle="italic"
                    mb={1}
                    sx={{
                      textAlign: 'left',
                      fontSize: '10px',
                    }}
                  >
                    {section?.sectionDescription}
                  </Typography>
                )}
              </Typography>

              {/* Arabic Section */}
              <Typography
                variant="p"
                sx={{
                  fontSize: '12px',
                  fontWeight: '500',
                  textAlign: 'right',
                  flex: 1,
                  marginRight: '10px',
                }}
              >
                {section?.sectionTitleArabic}
                {section?.isShowSectionDesc && section?.sectionDescriptionArabic && (
                  <Typography
                    variant="body1"
                    fontStyle="italic"
                    mb={1}
                    sx={{
                      textAlign: 'right',
                      fontSize: '10px',
                    }}
                  >
                    {section?.sectionDescriptionArabic}
                  </Typography>
                )}
              </Typography> 
              </Box>
            )}
        </Box>

          {/* <Box
            sx={{
              display: 'flex',
              alignItems: 'center',
              padding: '2px 5px',
              fontSize: '12px',
              minHeight: '32px',
              background: 'linear-gradient(90deg, rgba(79,182,187,1) 0%, rgba(0,224,255,1) 100%)',
              marginTop: "5px",
            }}
          >
            <Typography
              variant="p"
              sx={{
                fontSize: '12px',
                fontWeight: '500',
              }}
            >
              {section?.sectionTitle}
              {section?.isShowSectionDesc && (
                section?.sectionDescription &&
                <Typography variant="body1" fontStyle={'italic'} mb={1} sx={{ textAlign: 'left', fontSize: '10px' }}>
                  {section?.sectionDescription}
                </Typography>
              )}
            </Typography>
             
          </Box> */}
          {section?.questionsContent?.map((subSection, subSectionIndex) =>
            subSection?.type === 'section'
              ? ''
              : renderQuestions(subSection, sectionIndex, null, subSectionIndex, language)
          )}
        </>
      ))}

      <Button
        type="submit"
        variant="contained"
        onClick={() => onSubmit()}
        fullWidth
        color="primary"
        sx={{ marginTop: '20px' }}
      >
        Submit
      </Button>
    </Box>
  );
}

export default DynamicFieldNew;

const formStyle = { 
  marginTop: '20px'
};

const sectionStyle = { 
    border: "1px solid rgba(145, 158, 171, 0.24)",
    margin: "10px 0px"
};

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
