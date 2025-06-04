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
import { SubmitPatientTemplate, UpdatePatientTemplate } from 'src/features/schedules/add-update-appt/appt-forms/config/ApptFormsApi';
import { Rating } from 'react-simple-star-rating';
import styled from '@emotion/styled';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import TemplateNoteBodyChart from './TemplateNoteBodyChart';
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { useSelector } from 'react-redux';
import { handleClincalProvisionalDiagnosis, handleClinicalActivityLogs, handleResetAllClinical } from '../../../features/clinical/config/ClinicalSlice';

function DynamicFieldNew({ templateData, content, editTemplate, newTemplate, onAddNewTemplate, onUpdateTemplate, preview, view, form }) {
  const dispatch = useDispatch();
  const signatureRef = useRef();
  const navigate = useNavigate();
  const reactQuillRef = useRef(null);
  const { provisionalDiagnosisArr, activityLogs } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const [isSubmitting, setIsSubmitting] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);
  const [sectionContent, setSectionContent] = useState(editTemplate ? content?.sections || content : content);
  const [selectedSubOptions, setSelectedSubOptions] = useState({});
  const language = templateData?.template_information?.language || templateData?.language || "english";

  const diagnosis = provisionalDiagnosisArr.map(item => ({
    diagnosis_id: item.id,
    type: item.type
  }))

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

  useEffect(() => {
    return () => {
      dispatch(handleResetAllClinical());
    };
  }, [dispatch]);

  useEffect(() => {
    if (templateData?.id) {
      dispatch(handleClincalProvisionalDiagnosis({
        check: "list",
        value: templateData?.diagnosis || []
      }))
    }
  }, [])

  const tableStyles = {
    borderCollapse: 'collapse',
    width: '100%',
    border: '1px solid #ddd',
    marginBottom: '0.5rem'
  };

  const cellStyles = {
    border: '1px solid #ddd',
    padding: '8px',
    boxShadow: 'none',
    borderRadius: 0,
  };
  

  const formatIntoPng = (sectionIndex, subSectionIndex = null, questionIndex, language, view) => {
    if (signatureRef.current) {
      const dataURL = signatureRef.current.toDataURL();
      handleAnswer(dataURL, sectionIndex, subSectionIndex, questionIndex, "english");
      return dataURL;
    }

  };

  const clearSignature = (sectionIndex, subSectionIndex = null, questionIndex, language) => {
    signatureRef.current.clear();
    handleAnswer('', sectionIndex, subSectionIndex, questionIndex, "english");
  };
  // let errorFound = false; // Track if an error is found

  const onSubmit = async () => {

    if (isSubmitting) return;
     setIsSubmitting(true);
     setSubmitting(true);

    let errorFound = false;

    // Recursive function to validate questions and sub-sections
    const validateQuestions = (questions) => {
      return questions.some((question) => {
        if (question.type === "section") {
          // If the question is a sub-section, recursively validate its content
          return validateQuestions(question.questionsContent || []);
        }

        if (question.isRequired) {
          // Determine the title to use based on the language
          const questionTitle =
            language === "arabic"
              ? question.questionTitleArabic
              : language === "both"
                ? question.questionTitle
                : question.questionTitle || question.questionTitleArabic;

          // Validate Short Text, Date, Drop Down, Yes/No, Signature, Star Rating
          if (
            ["Short Text", "Date", "Drop Down", "Star Rating", "Scale Rating"].includes(
              question.qType
            )
          ) {
            const answer =
              language === "arabic"
                ? question.questionAnsArabic
                : question.questionAns;

            if (!answer || (typeof answer === "string" && answer.trim() === "")) {
              // toast.warn(`${questionTitle} is required. Please fill it.`, {
              //   toastId: "form-error",
              //   autoClose: 3000,
              // });
              errorFound = true;
              return true; // Exit loop as soon as the first error is found
            }
          }

          // Validate Checkboxes
          if (question.qType === "Checkboxes") {
            const isAnyChecked = question.checkBoxContent.some(
              (checkbox) => checkbox.valueAns || checkbox.valueAnsArabic
            );
            if (!isAnyChecked) {
              // toast.warn(
              //   `${questionTitle} requires at least one checkbox to be selected.`,
              //   {
              //     toastId: "form-error",
              //     autoClose: 3000,
              //   }
              // );
              errorFound = true;
              return true;
            }
          }

          // Check for Radio Button
          if (question.qType === 'Radio Button') {
            if (!question.questionAns || question.questionAns === null) {
              // toast.warn(`${questionTitle} is required. Please select an option.`, {
              //   toastId: 'form-error',
              //   autoClose: 3000,
              // });
              errorFound = true;
              return true; // Exit loop as soon as the first error is found
            }
          }

          // Validate Select Matrix
          if (question.qType === "Select Matrix") {
            const isAnyChecked = question.matrixRowsArr.some((row) =>
              row.columns.some((col) => col === true)
            );
            if (!isAnyChecked) {
              // toast.warn(
              //   `${questionTitle} requires at least one selection in the matrix.`,
              //   {
              //     toastId: "form-error",
              //     autoClose: 3000,
              //   }
              // );
              errorFound = true;
              return true;
            }
          }

          // Check for Long Text
          if (question.qType === 'Long Text') {
            console.log({ question });
            if (language === "arabic") {
              // Check if longTextArabic is missing or equals empty HTML strings
              if (
                typeof question.longTextArabic === 'undefined' ||
                question.longTextArabic === '<p class="ql-align-right"><br></p>' ||
                question.longTextArabic === "<p><br></p>"
              ) {
                console.log("Error");
                errorFound = true;
                return true;
              }
            } else {
              // Check if longText is missing or equals empty HTML string
              if (
                typeof question.longText === 'undefined' ||
                question.longText === '<p><br></p>'
              ) {
                errorFound = true;
                return true;
              }
            }
          }

          // Check for Terms and Conditions
          if (question.qType === 'Terms and Conditions') {
            if (language === 'arabic' ? !question.questionAnsArabic : !question.questionAns) {
              // toast.warn(`You must agree to the Terms and Conditions: ${questionTitle}.`, {
              //   toastId: 'form-error',
              //   autoClose: 3000,
              // });
              errorFound = true;
              return true; // Exit loop as soon as the first error is found
            }
          }

          // Check for Terms and Conditions
          if (question.qType === "Yes/No") {
            if (language === 'arabic' ? !question.questionAnsArabic : !question.questionAns) {
              // toast.warn(`${questionTitle} is required. Please select an option.`, {
              //   toastId: 'form-error',
              //   autoClose: 3000,
              // });
              errorFound = true;
              return true; // Exit loop as soon as the first error is found
            }
          }

          // Check for Terms and Conditions
          if (question.qType === "Signature") {
            if (!question.questionAns) {
              // toast.warn(`${questionTitle} is required. Please select an option.`, {
              //   toastId: 'form-error',
              //   autoClose: 3000,
              // });
              errorFound = true;
              return true; // Exit loop as soon as the first error is found
            }
          }

        }
        return false;
      });
    };

    const sections = sectionContent?.sections || sectionContent;
    // Validate all sections and their content
    sections?.some((section) => {
      return validateQuestions(section.questionsContent || []);
    });

    if (errorFound) {
      toast.warn("Please, fill all fields", {
        toastId: "validation-error",
      });
      setIsSubmitting(false);
      setSubmitting(false);
      return;
    }

    const body = {
      id: templateData.id,
      name: templateData?.template_information?.name || templateData?.name,
      comment: "",
      diagnosis,
      activity_log: activityLogs?.length ? activityLogs : "",
      content: {
        sections: sectionContent,
      },
    };

    const updateBody = {
      id: templateData?.id,
      body: {
        template_id: templateData.template_id,
        name: templateData?.template_information?.name,
        template_type: templateData?.template_type,
        version_code: templateData?.version_code,
        version_date: templateData?.version_date,
        diagnosis: provisionalDiagnosisArr?.map(item => ({
          id: item?.main_id,
          diagnosis_id: item.id,
          type: item.type
        })),
        comment: "",
        activity_log: activityLogs?.length ? activityLogs : "",
        content: {
          sections: sectionContent,
        },
      }
    };

    if (editTemplate) {
      if (templateData?.share_status === "Draft") {
        if (form === "clinical") {
          try {
            const response = await dispatch(UpdatePatientTemplate(updateBody)).unwrap();
            if (response?.data?.success) {
              dispatch(handleResetAllClinical());
              onUpdateTemplate()
            }
          } catch (error) {
            console.log(error, "error");
            toast.error('An error occurred while updating the form.');
          }
          finally {
            setIsSubmitting(false);

          }
        }
        else {
          try {
            const response = await dispatch(SubmitPatientTemplate(body)).unwrap();
            if (response?.data?.success) {
              dispatch(handleResetAllClinical());
              onUpdateTemplate()
            }
          } catch (error) {
            toast.error('An error occurred while submitting the form.');
          } finally {
            setIsSubmitting(false); // Reset loading state after API call

          }
        }

      }
      else {
        try {
          const response = await dispatch(UpdatePatientTemplate(updateBody)).unwrap();
          console.log(response, "response");
          if (response?.data?.success) {
            dispatch(handleResetAllClinical());
            onUpdateTemplate()


          }
        } catch (error) {
          console.log(error, "error");
          toast.error('An error occurred while updating the form.');
        }
        finally {
          setIsSubmitting(false);

        }
      }
      setSubmitting(false)
    }
    else {
      if (newTemplate) {
        try {
          await onAddNewTemplate(sectionContent, diagnosis);
        } catch (error) {
          toast.error('An error occurred while submitting the form.');
        } finally {
          setIsSubmitting(false); // Reset loading state after API call

        }
        return
      }
      else {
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
      }



    }

  };

  const handleAnswer = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {
    let originalQuestion;
    if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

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
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

   const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      // Get the current radio options to find the corresponding Arabic/English values
      const sections = prevContent?.sections || prevContent;
      const radioOptions = subSectionIndex !== null
        ? sections[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex].radioBtnContent
        : sections[sectionIndex].questionsContent[questionIndex].radioBtnContent;

      // Find the corresponding Arabic/English value for the selected option
      const selectedRadio = radioOptions.find(
        (radio) =>
          radio.value === value || radio.valueArabic === value
      );

      const englishValue = selectedRadio?.value || ""; // English option
      const arabicValue = selectedRadio?.valueArabic || ""; // Arabic option

      if (subSectionIndex !== null) {
        // Update in sub-section
        return update(sections, {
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
        return update(sections, {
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
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value,
        updatedBy: userData?.name || "",
        prevValue: prevValue,
      })
    );
    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(sections, {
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
        return update(sections, {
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
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

   const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value === true ? "true" : "false",
        updatedBy: userData?.name || "",
        prevValue: prevValue === true ? "true" : "false",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(sections, {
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
        return update(sections, {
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
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevCards) => {
      const sections = prevCards?.sections || prevCards;
      const updatedCheckboxValues = (
        subSectionIndex !== null
          ? sections[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex].checkBoxContent
          : sections[sectionIndex].questionsContent[questionIndex].checkBoxContent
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
        return update(sections, {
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
        return update(sections, {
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

  const handleMatrixChange = (sectionIndex,subSectionIndex = null,questionIndex,rowId,colIndex,newValue = null) => {
    setSectionContent((prevCards) => {
      const sections = prevCards?.sections || prevCards;
  
      // Utility to update matrix row content
      const updateMatrix = (question) => {
        const updatedRows = question.matrixRowsArr.map((row) => {
          if (row.id !== rowId) return row;
  
          const updatedColumns = row.columns.map((col, index) =>
            index === colIndex
              ? question.matrixType === "text"
                ? newValue // assign the text input directly
                : !col     // toggle the checkbox
              : col
          );
  
          return {
            ...row,
            columns: updatedColumns,
          };
        });
  
        // Generate `questionAns` depending on matrix type
        const updatedAns =
          question.matrixType === "text"
            ? updatedRows.map((row) => ({
                name: row.name,
                values: row.columns,
              }))
            : updatedRows.every((row) =>
                row.columns.every((col) => !col)
              )
            ? ""
            : updatedRows.map((row) => ({
                name: row.name,
                selectedIndex: row.columns.findIndex((col) => col),
              }));
  
        return {
          ...question,
          matrixRowsArr: updatedRows,
          questionAns: updatedAns,
        };
      };
  
      // Handle section vs. sub-section update
      const updatePath = subSectionIndex !== null
        ? {
            [sectionIndex]: {
              questionsContent: {
                [subSectionIndex]: {
                  questionsContent: {
                    [questionIndex]: { $apply: updateMatrix },
                  },
                },
              },
            },
          }
        : {
            [sectionIndex]: {
              questionsContent: {
                [questionIndex]: { $apply: updateMatrix },
              },
            },
          };
  
      return update(sections, updatePath);
    });
  };

  const handleRowNameChange = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

   const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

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
                      ? { matrixFirstRowName: value }
                      : { matrixFirstRowName: value },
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
                  ? { matrixFirstRowName: value }
                  : { matrixFirstRowName: value },
              },
            },
          },
        });
      }
    });
  };

  const handleMatrixRowNameChange = (sectionIndex, subSectionIndex, questionIndex, rowId, newValue) => {
    setSectionContent((prevCards) => {
      const sections = prevCards?.sections || prevCards;
  
      const updateMatrix = (question) => {
        const updatedRows = question.matrixRowsArr.map((row) =>
          row.id === rowId ? { ...row, name: newValue } : row
        );
  
        const updatedAns = question.matrixType === 'text'
          ? updatedRows.map((row) => ({
              name: row.name,
              values: row.columns,
            }))
          : question.questionAns;
  
        return {
          ...question,
          matrixRowsArr: updatedRows,
          questionAns: updatedAns,
        };
      };
  
      const updatePath = subSectionIndex !== null
        ? {
            [sectionIndex]: {
              questionsContent: {
                [subSectionIndex]: {
                  questionsContent: {
                    [questionIndex]: { $apply: updateMatrix },
                  },
                },
              },
            },
          }
        : {
            [sectionIndex]: {
              questionsContent: {
                [questionIndex]: { $apply: updateMatrix },
              },
            },
          };
  
      return update(sections, updatePath);
    });
  };

  const handleMatrixHeaderChange = (sectionIndex, subSectionIndex, questionIndex, colIndex, newValue) => {
    setSectionContent((prevCards) => {
      const sections = prevCards?.sections || prevCards;
  
      const updateMatrix = (question) => {
        const updatedColumns = [...question.matrixColumnsArr];
        updatedColumns[colIndex] = newValue;
  
        return {
          ...question,
          matrixColumnsArr: updatedColumns,
          gridColumnsArr: updatedColumns // keep them in sync if needed
        };
      };
  
      const updatePath = subSectionIndex !== null
        ? {
            [sectionIndex]: {
              questionsContent: {
                [subSectionIndex]: {
                  questionsContent: {
                    [questionIndex]: { $apply: updateMatrix },
                  },
                },
              },
            },
          }
        : {
            [sectionIndex]: {
              questionsContent: {
                [questionIndex]: { $apply: updateMatrix },
              },
            },
          };
  
      return update(sections, updatePath);
    });
  };
  
  const handleStarRatingChange = (newValue, sectionIndex, subSectionIndex = null, questionIndex, questionCard) => {

    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: newValue || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    // Calculate the value to update for both English and Arabic
    const valueToSet = {
      questionAns: newValue === questionCard?.questionAns ? 0 : newValue, // Update English rating
      questionAnsArabic: newValue === questionCard?.questionAnsArabic ? 0 : newValue, // Update Arabic rating
    };

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(sections, {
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
        return update(sections, {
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
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      // Get the dropdown options to find the corresponding English/Arabic values
      const dropDownOptions = subSectionIndex !== null
        ? sections[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex].dropDownContent
        : sections[sectionIndex].questionsContent[questionIndex].dropDownContent;

      // Find the corresponding English and Arabic values
      const selectedOption = dropDownOptions.find(
        (option) =>
          option.value === value || option.valueArabic === value
      );

      const englishValue = selectedOption?.value || ""; // English option
      const arabicValue = selectedOption?.valueArabic || ""; // Arabic option

      if (subSectionIndex !== null) {
        // Update in sub-section
        return update(sections, {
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
        return update(sections, {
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

  const handleSubDropDownChange = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;

      const questionPath = subSectionIndex !== null
        ? sections[sectionIndex].questionsContent[subSectionIndex].questionsContent[questionIndex]
        : sections[sectionIndex].questionsContent[questionIndex];

      // Get selectedOption from currently selected main dropDownContent
      const selectedMain = questionPath?.dropDownContent?.find(
        (mainOpt) => mainOpt?.value === questionPath?.questionAns
      );

      const subOptions = selectedMain?.subDropDownContent || [];

      const selectedSub = subOptions.find(
        (opt) => opt?.value === value || opt?.valueArabic === value
      );

      const subEnglishValue = selectedSub?.value || "";
      const subArabicValue = selectedSub?.valueArabic || "";

      const updatedValues = {
        subQuestionAns: subEnglishValue,
        subQuestionAnsArabic: subArabicValue,
      };

      if (subSectionIndex !== null) {
        return update(sections, {
          [sectionIndex]: {
            questionsContent: {
              [subSectionIndex]: {
                questionsContent: {
                  [questionIndex]: {
                    $merge: updatedValues,
                  },
                },
              },
            },
          },
        });
      } else {
        return update(sections, {
          [sectionIndex]: {
            questionsContent: {
              [questionIndex]: {
                $merge: updatedValues,
              },
            },
          },
        });
      }
    });
  };

  const handleDateChange = (value, sectionIndex, subSectionIndex = null, questionIndex) => {
    let originalQuestion;
     if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update in sub-section
        return update(sections, {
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
        return update(sections, {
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

    let originalQuestion;
    if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update in sub-section
        return update(sections, {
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
        return update(sections, {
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
    let originalQuestion;
    if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

   const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(sections, {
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
        return update(sections, {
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
    let originalQuestion;
    if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(sections, {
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
        return update(sections, {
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

  const handleScaleRatingChange = (value, sectionIndex, subSectionIndex = null, questionIndex, language) => {
    let originalQuestion;
    if (subSectionIndex !== null) {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex] :
      templateData?.content?.[sectionIndex]?.questionsContent?.[subSectionIndex]?.questionsContent?.[questionIndex]
    } else {
      originalQuestion = templateData?.content?.sections ? 
      templateData?.content?.sections?.[sectionIndex]?.questionsContent?.[questionIndex] : 
      templateData?.content?.[sectionIndex]?.questionsContent?.[questionIndex]
    }

    const prevValue = (language === "english" || language === "both")
      ? originalQuestion?.questionAns || ""
      : originalQuestion?.questionAnsArabic || "";

    dispatch(
      handleClinicalActivityLogs({
        check: 'addUpdate',
        id: `Clinical Treatment Plan - ${originalQuestion?.questionTitle}`,
        newLog: value || "N/A",
        updatedBy: userData?.name || "",
        prevValue: prevValue || "N/A",
      })
    );

    setSectionContent((prevContent) => {
      const sections = prevContent?.sections || prevContent;
      if (subSectionIndex !== null) {
        // Update a question in a sub-section
        return update(sections, {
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
        return update(sections, {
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

  const modules = {
    toolbar: [
      [{ header: [1, 2, false] }], // Heading
      ["bold", "italic", "underline"], // Formatting
      [{ list: "ordered" }, { list: "bullet" }], // Lists
      [{ align: [] }], // Alignment (Left, Center, Right, Justify)
      ["image"],
      ["clean"], // Remove formatting
    ],
  };

  const renderSections = (sectionContent, language) => {
    const sections = sectionContent?.sections || sectionContent;
    return sections?.map((section, sectionIndex) => (
      <React.Fragment key={section.id}>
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

        {section?.questionsContent?.map((subSection, subSectionIndex) =>
          renderQuestions(subSection, sectionIndex, null, subSectionIndex, language)
        )}
      </React.Fragment>
    ));
  };

  const renderQuestions = (question, sectionIndex, subSectionIndex, questionIndex, language) => {
    const alignment = question?.alignmentRdoOrChbx;
    const columns = question?.alignmentRdoOrChbxClmns || 1;
    const range = Array.from({ length: question?.scaleRating?.max - question?.scaleRating?.min + 1 }, (_, i) => question?.scaleRating?.min + i);
    const errorLongText =
      // Only show error if:
      submitting && // 1. Form is submitting
      question?.isRequired && // 2. Question is required
      (
        (language === 'arabic'
          ? typeof question.longTextArabic === 'undefined' ||
          question.longTextArabic === '<p class="ql-align-right"><br></p>' ||
          question.longTextArabic === "<p><br></p>"
          : typeof question.longText === 'undefined' ||
          question.longText === '<p><br></p>'
        )
      );

    // const errorCheckBox = !question?.questionAns && submitting;

    const errorInput = !question?.questionAns && submitting && question?.isRequired;

    return (
      <React.Fragment key={question.id}>
        {question.type === 'section' ? (
          <>
            <Box
              sx={{
                display: 'flex',
                alignItems: 'center',
                padding: '2px 5px',
                fontSize: '12px',
                minHeight: '32px',
                background: 'linear-gradient(90deg, rgba(128,128,128,1) 0%, rgba(192,192,192,1) 100%)',
                marginTop: '5px',
                direction: language === 'arabic' ? 'rtl' : language === 'english' ? 'ltr' : 'ltr', // Default to LTR for both
              }}
            >
              {language === 'arabic' && (
                <Typography
                  variant="p"
                  sx={{
                    fontSize: '12px',
                    fontWeight: '500',
                    textAlign: 'right',
                  }}
                >
                  {question?.sectionTitleArabic}
                  {question?.isShowSectionDesc && question?.sectionDescriptionArabic && (
                    <Typography
                      variant="body1"
                      fontStyle="italic"
                      mb={1}
                      sx={{
                        textAlign: 'right',
                        fontSize: '10px',
                      }}
                    >
                      {question?.sectionDescriptionArabic}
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
                  {question?.sectionTitle}
                  {question?.isShowSectionDesc && question?.sectionDescription && (
                    <Typography
                      variant="body1"
                      fontStyle="italic"
                      mb={1}
                      sx={{
                        textAlign: 'left',
                        fontSize: '10px',
                      }}
                    >
                      {question?.sectionDescription}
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
                    {question?.sectionTitle}
                    {question?.isShowSectionDesc && question?.sectionDescription && (
                      <Typography
                        variant="body1"
                        fontStyle="italic"
                        mb={1}
                        sx={{
                          textAlign: 'left',
                          fontSize: '10px',
                        }}
                      >
                        {question?.sectionDescription}
                      </Typography>
                    )}
                  </Typography>

                  <Typography
                    variant="p"
                    sx={{
                      fontSize: '12px',
                      fontWeight: '500',
                      textAlign: 'right',
                      flex: 1,
                      marginRight: '10px',
                      color: errorInput ? "red" : "#000"
                    }}
                  >
                    {question?.sectionTitleArabic}
                    {question?.isShowSectionDesc && question?.sectionDescriptionArabic && (
                      <Typography
                        variant="body1"
                        fontStyle="italic"
                        mb={1}
                        sx={{
                          textAlign: 'right',
                          fontSize: '10px',
                        }}
                      >
                        {question?.sectionDescriptionArabic}
                      </Typography>
                    )}
                  </Typography>
                </Box>
              )}
            </Box>

            {question.questionsContent &&
              // question.questionsContent.map((subSection, subSectionIndex) =>
              //   renderQuestions(subSection, sectionIndex, subSectionIndex, questionIndex, language)
              // )
              question.questionsContent?.map((subQuestion, subQuestionIndex) =>
                renderQuestions(
                  subQuestion,
                  sectionIndex,
                  questionIndex,
                  subQuestionIndex,
                  language
                )
              )
            }
          </>
        ) : (
          <>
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>

                          <TextField
                            // label={question?.questionTitle}
                            error={question?.isRequired && !Boolean(question?.questionAns)}
                            disabled={view}
                            defaultValue={question?.questionAns || ''}
                            size="small"
                            onChange={(e) => {
                              handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "english");
                            }}
                            fullWidth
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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.questionTitleArabic && question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          <TextField
                            // label={question?.questionTitleArabic}
                            error={question?.isRequired && !Boolean(question?.questionAnsArabic)}
                            value={question?.questionAnsArabic || ''}
                            disabled={view}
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
                      display: 'flex',
                      justifyContent: 'space-between', // English left, Arabic right
                      alignItems: 'flex-start', // Align titles to the top
                      gap: '10px', // Add gap between titles
                      mb: 1, // Margin below titles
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
                              color: errorLongText ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.longText && question?.longText !== "<p><br></p>" ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          {/* <QuillEditor
                                      key={`longText${sectionIndex}_${subSectionIndex}_${questionIndex}_${question.id}`}
                                      style={{ width: '100%' }}
                                      id={`longText${sectionIndex}_${subSectionIndex}_${questionIndex}_${question.id}`}
                                      reactQuillRef={reactQuillRef}
                                      placeholder="Enter English text..."
                                      value={question?.longText || ''}
                                      onChange={(val) => {
                                        // const newValue = val === "<p><br></p>" ? '' : val;
                                        changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex, "english");
                                      }}
                                      sx={{
                                        direction: 'ltr',
                                      }}
                                    /> */}
                          {/* <StyledQuillWrapper error={question?.isRequired && errorFound}> */}
                          <StyledQuillWrapper>
                            <ReactQuill
                              ref={reactQuillRef} // Correctly passing ref
                              style={{ width: "100%" }}
                              id={`longText${question.id}_${questionIndex}_`}
                              placeholder=""
                              value={question?.longText || question?.questionAns || ""}
                              onChange={(val) => {
                                changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex, "english");
                              }}
                              modules={modules}
                              sx={{
                                direction: "ltr",
                              }}
                              readOnly={view || templateData?.template_type === "For Consent" ? true : false}
                            />
                          </StyledQuillWrapper>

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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.questionTitleArabic && question?.isRequired && (
                              <Typography component="span" color={question?.longTextArabic && question?.longTextArabic !== "<p><br></p>" ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic || "-"}
                              </Typography>
                            )}
                          </Typography>

                          {/* <QuillEditor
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
                                    /> */}
                          <style>
                            {`
                                        .arabic-quill .ql-editor {
                                          direction: rtl !important;
                                          text-align: right !important;
                                        }
                                        
                                        .arabic-quill .ql-editor::before {
                                          direction: rtl !important;
                                          text-align: right !important;
                                        }
                                      `}
                          </style>
                          <StyledQuillWrapper>
                            <ReactQuill
                              className='arabic-quill'
                              ref={reactQuillRef} // Correctly passing ref
                              style={{ width: "100%", textAlign: "right" }}
                              id={`longText${question.id}_${questionIndex}_`}
                              placeholder=""
                              value={question?.longTextArabic || ""}
                              onChange={(val) => {
                                changeLongTextValue(val, sectionIndex, subSectionIndex, questionIndex, "arabic");
                              }}
                              modules={modules}
                              sx={{
                                direction: 'rtl',
                                textAlign: "right"
                              }}
                              readOnly={view || templateData?.template_type === "For Consent" ? true : false}
                            />
                          </StyledQuillWrapper>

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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}

                          <CustomDatePicker
                            label={""}
                            selected={question?.questionAns || ''}
                            disabled={view}
                            onChange={(date) => {
                              handleDateChange(date, sectionIndex, subSectionIndex, questionIndex, "english");
                            }}
                            sx={{
                              direction: 'ltr', // English is left-aligned
                            }}
                            language='english'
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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          <CustomDatePicker
                            label={""}
                            selected={question?.questionAnsArabic || ''}
                            disabled={view}
                            onChange={(date) => {
                              handleDateChange(date, sectionIndex, subSectionIndex, questionIndex, "arabic");
                            }}
                            sx={{
                              direction: 'rtl',
                            }}
                            language='arabic'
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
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
                              <ToggleButton size="small" value={'yes'} style={{ flex: 1, justifyContent: 'flex-start' }} disabled={view}>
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

                              <ToggleButton size="small" value={'no'} style={{ flex: 1, justifyContent: 'flex-start' }} disabled={view}>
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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Box display="flex" width="100%">
                            <ToggleButtonGroup
                              value={question.questionAnsArabic}
                              disabled={view}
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Select
                            size="small"
                            id={question.id}
                            displayEmpty
                            disabled={view}
                            fullWidth
                            value={question?.questionAns || ""}
                            onChange={(e) => {
                              // const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                              // handleDropDownChange(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                              const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                              const selectedOption = question.dropDownContent.find(d => d.value === newValue);
                              const subOptions = selectedOption?.subDropDownContent || [];

                              setSelectedSubOptions(prev => ({
                                ...prev,
                                [question.id]: subOptions
                              }));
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
                          {selectedSubOptions[question.id] && selectedSubOptions[question.id].length > 0 && (
                            <Box mt={1}>
                              <Select
                                size="small"
                                fullWidth
                                displayEmpty
                                value={question?.subQuestionAns || ''}
                                onChange={(e) => {
                                  // Update sub value
                                  const newSubValue = e.target.value;
                                  handleSubDropDownChange(newSubValue, sectionIndex, subSectionIndex, questionIndex);
                                }}
                              >
                                <MenuItem value="" disabled>
                                  Choose sub-option
                                </MenuItem>
                                {selectedSubOptions[question.id].map((subOption) => (
                                  <MenuItem key={subOption.id} value={subOption.value}>
                                    {subOption.value}
                                  </MenuItem>
                                ))}
                              </Select>
                            </Box>
                          )}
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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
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
                              // const newValue = e.target.value === question.questionAnsArabic ? '' : e.target.value;
                              const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                              // Get sub options from dropDownContent
                              const selectedOption = question.dropDownContent.find(d => d.value === newValue);
                              const subOptions = selectedOption?.subDropDownContent || [];

                              // Set sub options state by question id
                              setSelectedSubOptions(prev => ({
                                ...prev,
                                [question.id]: subOptions
                              }));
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
                          {selectedSubOptions[question.id] && selectedSubOptions[question.id].length > 0 && (
                            <Box mt={1}>
                              <Select
                                size="small"
                                fullWidth
                                displayEmpty
                                value={question?.subQuestionAnsArabic || ''} // You might want to store this separately
                                onChange={(e) => {
                                  // Update sub value
                                  const newSubValue = e.target.value;
                                  handleSubDropDownChange(newSubValue, sectionIndex, subSectionIndex, questionIndex);
                                }}
                              >
                                <MenuItem value="" disabled>
                                  Choose sub-option
                                </MenuItem>
                                {selectedSubOptions[question.id].map((subOption) => (
                                  <MenuItem key={subOption.id} value={subOption.valueArabic}>
                                    {subOption.valueArabic}
                                  </MenuItem>
                                ))}
                              </Select>
                            </Box>
                          )}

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
                          disabled={view}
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
                          view={view}
                        />
                      </Box>
                    )}
                  </>
                </Grid>
              </Grid>
              <Box sx={sectionStyle}></Box>
            </>
            )}
            {(question.qType === 'Radio Button' || question.qType === "Radio Button Group") && (<>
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }} disabled={view}>
                              <RadioGroup
                              // row={question?.alignmentRdoOrChbx === 'horizontal'}
                              >
                                <Grid container spacing={1}>
                                  {question?.radioBtnContent?.map(
                                    (radio, radioIndex) =>
                                      radio?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={radioIndex}
                                        >
                                          <FormControlLabel
                                            key={radio.id}
                                            control={
                                              <Radio
                                                sx={{ paddingTop: '2px', alignItems: "start" }}
                                                value={radio.value} // Use the radio value directly
                                                checked={question.questionAns === radio.value} // Check if this radio button is selected
                                                onChange={(e) => {
                                                  const newValue = e.target.value === question.questionAns ? '' : e.target.value;
                                                  handleRadioAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                                                }}
                                              />
                                            }
                                            label={radio?.value}
                                            sx={{ textAlign: 'left', alignItems: "start" }}
                                          />
                                        </Grid>
                                      )
                                  )}
                                </Grid>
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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }} disabled={view}>
                              <RadioGroup
                              // row={question?.alignmentRdoOrChbx === 'horizontal'}
                              >
                                <Grid container spacing={1}
                                  sx={{
                                    textAlign: 'right',
                                    direction: 'rtl',
                                  }}
                                >
                                  {question?.radioBtnContent?.map(
                                    (radio, radioIndex) =>
                                      radio.valueArabic && (
                                        radio?.isAdd && (
                                          <Grid
                                            item
                                            xs={
                                              alignment === 'columns'
                                                ? 12 / columns // Multi-column layout
                                                : alignment === 'vertical'
                                                  ? 12 // Full width for vertical
                                                  : 'auto' // Inline for horizontal
                                            }
                                            key={radioIndex}
                                          >
                                            <FormControlLabel
                                              key={radio.id_ + "arabic"}
                                              control={
                                                <Radio
                                                  sx={{ paddingTop: '2px', alignItems: "start" }}
                                                  value={radio.valueArabic}
                                                  checked={question.questionAnsArabic === radio.valueArabic}
                                                  onChange={(e) => {
                                                    const newValue = e.target.value === question.questionAnsArabic ? '' : e.target.value;
                                                    handleRadioAnswer(newValue, sectionIndex, subSectionIndex, questionIndex, "arabic");
                                                  }}
                                                />
                                              }
                                              label={radio?.valueArabic}
                                              sx={{ textAlign: 'right', direction: 'rtl', marginRight: "-11px", marginLeft: "16px", alignItems: "start" }}
                                            />
                                          </Grid>
                                        ))
                                  )}
                                </Grid>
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
                          disabled={view}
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }} disabled={view}>
                              <FormGroup
                              // row={question?.alignmentRdoOrChbx === 'horizontal'} 
                              // sx={{ textAlign: 'left' }}
                              >
                                <Grid container spacing={1}>
                                  {question?.checkBoxContent?.map((checkbox, checkboxIndex) =>
                                    checkbox?.value && (
                                      checkbox?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={checkboxIndex}
                                        >
                                          <FormControlLabel
                                            key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}`}
                                            control={
                                              <Checkbox
                                                sx={{ paddingTop: '2px', alignItems: "start" }}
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
                                            sx={{ textAlign: 'left', alignItems: "start" }}
                                          />
                                        </Grid>
                                      ))
                                  )}
                                </Grid>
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
                            {question?.questionTitleArabic || <span>&nbsp;</span>}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Box display="flex" width="100%">
                            <FormControl component="fieldset" required={question?.isRequired} sx={{ textAlign: 'left' }} disabled={view}>
                              <FormGroup
                                // row={question?.alignmentRdoOrChbx === 'horizontal'} 
                                sx={{ textAlign: 'left' }}
                              >
                                <Grid container spacing={1}
                                  sx={{
                                    textAlign: 'right',
                                    direction: 'rtl',
                                  }}
                                >
                                  {question?.checkBoxContent?.map((checkbox, checkboxIndex) =>
                                    checkbox?.valueArabic && (
                                      checkbox?.isAdd && (
                                        <Grid
                                          item
                                          xs={
                                            alignment === 'columns'
                                              ? 12 / columns // Multi-column layout
                                              : alignment === 'vertical'
                                                ? 12 // Full width for vertical
                                                : 'auto' // Inline for horizontal
                                          }
                                          key={checkboxIndex}
                                        >
                                          <FormControlLabel
                                            key={`${sectionIndex}-${subSectionIndex}-${questionIndex}-${checkboxIndex}-arabic`}
                                            control={
                                              <Checkbox
                                                sx={{ paddingTop: '2px', alignItems: "start" }}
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
                                            sx={{ alignItems: "start", extAlign: 'right', direction: 'rtl', marginRight: "-11px", marginLeft: "16px" }}
                                          />
                                        </Grid>
                                      )
                                    )
                                  )}
                                </Grid>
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
                          disabled={view}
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Box>
                            <StyledRating
                              value={question?.questionAns || 0}
                              initialValue={question?.questionAns || 0}
                              readonly={view}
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
                            {question?.questionTitleArabic || "-"}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>

                          <Box>
                            <StyledRating
                              value={question?.questionAnsArabic || 0}
                              initialValue={question?.questionAnsArabic || 0}
                              readOnly={view}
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
                        <>
                          {/* English Title */}
                          <Typography
                            variant="p"
                            sx={{
                              fontWeight: '500',
                              fontSize: '12px',
                              textAlign: 'left',
                              direction: 'ltr',
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question.signatureType === 'Draw' && (
                              <IconButton disabled={view} onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex, "english")}>
                                <RefreshIcon />
                              </IconButton>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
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
                            <IconButton disabled={view} onClick={() => clearSignature(sectionIndex, subSectionIndex, questionIndex, "english")}>
                              <RefreshIcon />
                            </IconButton>
                          )}
                          {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                            <Typography
                              variant="body1"
                              fontStyle="italic"
                              mb={1}
                              sx={{
                                textAlign: 'left',
                                fontSize: '10px',
                              }}
                            >
                              {question?.questionDescriptionArabic}
                            </Typography>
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
                      disabled={view}
                      value={question?.questionAns || ''}
                      size="small"
                      // onChange={(e) => {
                      //   handleAnswer(e.target.value, index);
                      // }}
                      onChange={(e) => {
                        handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "english");
                      }}
                    />
                  ) : (
                    <Paper>
                      <Controller
                        name={`content.questionsContent.${0}.questionAns`}
                        control={control}
                        required={question?.isRequired}
                        disabled={view}
                        render={({ field, fieldState }) => {
                          return (
                            <FormControl
                              disabled={view}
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
                                  style: { pointerEvents: view ? "none" : "auto" },
                                  className: 'signature-canvas',
                                  onTouchStart: (e) => e.stopPropagation(), // Prevent duplicate touch events on mobile
                                }}
                                // ref={signatureRef}
                                //   ref={(ref) => {
                                //     if (ref && question?.questionAns) {
                                //         ref.fromDataURL(question.questionAns); // Load default signature
                                //     }
                                //     signatureRef.current = ref;
                                // }}
                                ref={(ref) => {
                                  if (ref) {
                                    if (!signatureRef.current) {
                                      signatureRef.current = ref;
                                      if (question?.questionAns) {
                                        setTimeout(() => {
                                          signatureRef.current.fromDataURL(question.questionAns); // Load only ONCE
                                        }, 0); // Ensures execution happens after initial render
                                      }
                                    }
                                  }
                                }}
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
                      // alignItems: 'center',
                    }}
                  >
                    {(language === 'english' || language === 'both') && (
                      <Grid item xs={language === 'both' ? 6 : 12} sx={{ marginRight: '10px', }}>
                        {/* Question Titles */}
                        <>
                          {/* English Title */}
                          {/* <Typography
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
                                        
                                    </Typography> */}
                          {/* Inputs for English and Arabic */}
                          <Box>
                            <FormControlLabel
                              disabled={view}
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
                                <Typography variant="p" mt={1} fontSize={16} fontWeight="500" color="primary" sx={{ marginTop: "6px", color: errorInput ? "red" : "#000" }}>
                                  {question?.questionTitle}
                                  {question?.isRequired && (
                                    <Typography component={'span'} color={question?.questionAns ? 'primary' : 'error'}>
                                      *
                                    </Typography>
                                  )}
                                  {question?.isShowQuestionDesc && question?.questionDescription && (
                                    <Typography
                                      variant="body1"
                                      fontStyle="italic"
                                      mb={1}
                                      sx={{
                                        textAlign: 'left',
                                        fontSize: '10px',
                                      }}
                                    >
                                      {question?.questionDescription}
                                    </Typography>
                                  )}
                                </Typography>
                              }
                              sx={{ alignItems: "start" }}
                            />
                            {question.termsAndConditions !== "<p><br></p>" && (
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
                                  // maxHeight: '150px', 
                                  // height:'150px',
                                  // overflow: 'auto', 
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
                          {/* <Typography
                                        variant="p"
                                        sx={{
                                            fontWeight: '500',
                                            fontSize: '12px',
                                            textAlign: 'right',
                                            direction: 'rtl',
                                            marginTop: "6px"
                                        }}
                                    >
                                        {question?.questionTitleArabic}
                                        {question?.isRequired && (
                                            <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                                *
                                            </Typography>
                                        )}
                                        
                                    </Typography> */}

                          <Box>
                            <FormControlLabel
                              disabled={view}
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
                                  {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                                    <Typography
                                      variant="body1"
                                      fontStyle="italic"
                                      mb={1}
                                      sx={{
                                        textAlign: 'right',
                                        fontSize: '10px',
                                      }}
                                    >
                                      {question?.questionDescriptionArabic}
                                    </Typography>
                                  )}
                                </Typography>
                              }
                              sx={{ textAlign: 'right', direction: 'rtl', marginRight: "-11px", marginLeft: "16px", alignItems: "start" }}
                            />
                            {question.termsAndConditionsArabic !== "<p class=\"ql-align-right\"><br></p>" && (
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
                                  // maxHeight: '150px',
                                  // height:'150px',
                                  // overflow: 'auto',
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
                                color: errorInput ? "red" : "#000"
                              }}
                            >
                              {question?.questionTitle}
                              {question?.isRequired && (
                                <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                  *
                                </Typography>
                              )}
                              {question?.isShowQuestionDesc && question?.questionDescription && (
                                <Typography
                                  variant="body1"
                                  fontStyle="italic"
                                  mb={1}
                                  sx={{
                                    textAlign: 'left',
                                    fontSize: '10px',
                                  }}
                                >
                                  {question?.questionDescription}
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
                              {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                                <Typography
                                  variant="body1"
                                  fontStyle="italic"
                                  mb={1}
                                  sx={{
                                    textAlign: 'right',
                                    fontSize: '10px',
                                  }}
                                >
                                  {question?.questionDescriptionArabic}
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
                            <TableCell style={cellStyles}>
                              {question.matrixType === 'text' ?
                                <TextField
                                  size="small"
                                  variant="standard"
                                  multiline
                                  fullWidth
                                  value={question?.matrixFirstRowName || ""}
                                  onChange={(e) =>
                                    handleRowNameChange(e.target.value, sectionIndex, subSectionIndex, questionIndex, "english")
                                  }
                                  InputProps={{
                                    disableUnderline: true,
                                    style: {
                                      textAlign: 'center',
                                      padding: 0,
                                    },
                                  }}
                                  sx={{
                                    '& .MuiInputBase-root': {
                                      padding: 0,
                                      // fontSize: '14px',
                                    },
                                  }}
                                />
                                : 
                                ""
                              }
                            </TableCell>
                            {question?.matrixColumnsArr &&
                              question?.matrixColumnsArr.map((col, colIndex) => (
                                <TableCell key={colIndex} style={cellStyles} sx={{ textAlign: "center" }}>
                                  {/* <Typography component={'p'}>{col}</Typography> */}
                                  {question.matrixType === 'text' ? (
                                  <TextField
                                    size="small"
                                    variant="standard"
                                    multiline
                                    fullWidth
                                    value={col}
                                    onChange={(e) =>
                                      handleMatrixHeaderChange(sectionIndex, subSectionIndex, questionIndex, colIndex, e.target.value)
                                    }
                                    InputProps={{
                                      disableUnderline: true,
                                      style: {
                                        textAlign: 'center',
                                        padding: 0,
                                      },
                                    }}
                                    sx={{
                                      '& .MuiInputBase-root': {
                                        padding: 0,
                                        // fontSize: '14px',
                                      },
                                    }}
                                  />
                                ) : (
                                  <Typography component={'p'}>{col}</Typography>
                                )}
                                </TableCell>
                              ))}
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {question?.matrixRowsArr &&
                            question?.matrixRowsArr.map((row) => (
                              <TableRow key={row.id}>
                                <TableCell style={cellStyles}>
                                  {question.matrixType === 'text' ? (
                                  <TextField
                                    size="small"
                                    variant="standard"
                                    multiline
                                    fullWidth
                                    value={row.name}
                                    onChange={(e) =>
                                      handleMatrixRowNameChange(sectionIndex, subSectionIndex, questionIndex, row.id, e.target.value)
                                    }
                                    InputProps={{
                                      disableUnderline: true,
                                      style: {
                                        textAlign: 'center',
                                        padding: 0,
                                      },
                                    }}
                                    sx={{
                                      '& .MuiInputBase-root': {
                                        padding: 0,
                                        // fontSize: '14px',
                                      },
                                    }}
                                  />
                                ) : (
                                  <Typography>{row.name}</Typography>
                                )}
                                </TableCell>
                                {/* Read-Only Cells with Checkboxes */}
                                {row.columns.map((col, colIndex) => (
                                  <TableCell key={colIndex} style={cellStyles}>
                                    <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center' }}>
                                      {question.matrixType === 'text' ? (
                                      <TextField
                                          size="small"
                                          variant="standard"
                                          multiline
                                          fullWidth
                                          value={col}
                                          onChange={(e) =>
                                            handleMatrixChange(sectionIndex, subSectionIndex, questionIndex, row.id, colIndex, e.target.value)
                                          }
                                          InputProps={{
                                            disableUnderline: true,
                                            style: {
                                              padding: 0,
                                              // fontSize: '14px',
                                              whiteSpace: 'pre-wrap',
                                              wordBreak: 'break-word',
                                            },
                                          }}
                                          sx={{
                                            width: '100%',
                                            '& .MuiInputBase-root': {
                                              padding: 0,
                                              minHeight: 'fit-content',
                                            },
                                            '& textarea': {
                                              resize: 'none',
                                              overflow: 'hidden',
                                            },
                                          }}
                                        />
                                    ) : (
                                      <Checkbox  
                                        checked={col} 
                                        onChange={() => handleMatrixChange(sectionIndex, subSectionIndex, questionIndex, row.id, colIndex)}
                                      />
                                    )}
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
            {question.qType === 'Single-Line Input' && (<>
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>

                          <TextField
                            // label={question?.questionTitle}
                            error={question?.isRequired && !Boolean(question?.questionAns)}
                            defaultValue={question?.questionAns || ''}
                            size="small"
                            onChange={(e) => {
                              handleAnswer(e.target.value, sectionIndex, subSectionIndex, questionIndex, "english");
                            }}
                            fullWidth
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
                            {question?.questionTitleArabic || "-"}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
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
            {question.qType === 'Yes/No (Boolean)' && (<>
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
                              color: errorInput ? "red" : "#000"
                            }}
                          >
                            {question?.questionTitle}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescription && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'left',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescription}
                              </Typography>
                            )}
                          </Typography>
                          {/* Inputs for English and Arabic */}
                          <Box display="flex" width="100%">
                            <ToggleButtonGroup
                              value={question.questionAns}
                              disabled={view}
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
                            {question?.questionTitleArabic || "-"}
                            {question?.isRequired && (
                              <Typography component="span" color={question?.questionAnsArabic ? 'primary' : 'error'}>
                                *
                              </Typography>
                            )}
                            {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                              <Typography
                                variant="body1"
                                fontStyle="italic"
                                mb={1}
                                sx={{
                                  textAlign: 'right',
                                  fontSize: '10px',
                                }}
                              >
                                {question?.questionDescriptionArabic}
                              </Typography>
                            )}
                          </Typography>
                          <Box display="flex" width="100%">
                            <ToggleButtonGroup
                              value={question.questionAnsArabic}
                              disabled={view}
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
            {question.qType === 'Scale Rating' && (<>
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
                                color: errorInput ? "red" : "#000"
                              }}
                            >
                              {question?.questionTitle}
                              {question?.isRequired && (
                                <Typography component="span" color={question?.questionAns ? 'primary' : 'error'}>
                                  *
                                </Typography>
                              )}
                              {question?.isShowQuestionDesc && question?.questionDescription && (
                                <Typography
                                  variant="body1"
                                  fontStyle="italic"
                                  mb={1}
                                  sx={{
                                    textAlign: 'left',
                                    fontSize: '10px',
                                  }}
                                >
                                  {question?.questionDescription}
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
                              {question?.isShowQuestionDesc && question?.questionDescriptionArabic && (
                                <Typography
                                  variant="body1"
                                  fontStyle="italic"
                                  mb={1}
                                  sx={{
                                    textAlign: 'right',
                                    fontSize: '10px',
                                  }}
                                >
                                  {question?.questionDescriptionArabic}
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
                  <Box display="flex" alignItems="center" justifyContent="center" mb={2} flexWrap="wrap">
                    <Typography variant="caption" color="textSecondary" sx={{ mr: 1 }}>
                      {question?.scaleRating?.lowestText}
                    </Typography>

                    {range.map((value) => (
                      <CircleButton
                        key={value}
                        selected={question.questionAns === value}
                        onClick={() => {
                          const newValue = value === question?.questionAns ? '' : value;
                          handleScaleRatingChange(newValue, sectionIndex, subSectionIndex, questionIndex, "english");
                        }}
                      >
                        {value}
                      </CircleButton>
                    ))}

                    <Typography variant="caption" color="textSecondary" sx={{ ml: 1 }}>
                      {question?.scaleRating?.highestText}
                    </Typography>
                  </Box>
                </Grid>

              </Grid>
              <Box sx={sectionStyle}></Box>
            </>
            )}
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

  console.log(sectionContent, "sectionContent");
  console.log(templateData, "templateData");

  return (
    <Box component="form" noValidate onSubmit={handleSubmit(onSubmit)} sx={formStyle}>
      {sectionContent && renderSections(sectionContent, language)}

      {!preview && !view && <Button
        type="submit"
        variant="contained"
        onClick={() => onSubmit()}
        fullWidth
        color="primary"
        sx={{ marginTop: '20px' }}
      >
        {editTemplate ? "Update" : "Submit"}
      </Button>
      }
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

const StyledQuillWrapper = styled.div`
  .ql-toolbar {
    background-color: #f4f6f8 !important;
    padding-top: 2px;
    padding-bottom: 2px;
    border: ${(props) =>
    props.error ? '1px solid #d32f2f !important' : 'none !important'};
    border-bottom: none !important;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }

  .ql-container.ql-snow {
    border: ${(props) =>
    props.error ? '1px solid #d32f2f !important' : '1px solid #ccc !important'};
    border-top: none !important;
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
  }

  .ql-snow.ql-toolbar button:hover,
  .ql-snow.ql-toolbar button:focus {
    border-color: transparent !important;
  }

  & .quill:focus-within {
    box-shadow: 0 0 0 2px rgba(79, 182, 187, 0.5);
    border-color: #4fb6bb;
  }
    
`;

const CircleButton = styled(Button)(({ selected }) => ({
  minWidth: 40,
  height: 40,
  borderRadius: '50%',
  margin: '0 5px',
  backgroundColor: selected ? '#4fb6bb' : '#fff',
  color: selected ? '#fff' : '#000',
  border: selected ? '1px solid #4fb6bb' : '1px solid #ccc',
  boxShadow: selected ? '0 0 0 4px rgba(41, 121, 255, 0.3)' : 'none',
  transition: 'all 0.3s ease',
  '&:hover': {
    backgroundColor: selected ? '#4fb6bb' : '#4fb6bb',
    borderColor: '#4fb6bb',
    color: '#fff',
  },
}));