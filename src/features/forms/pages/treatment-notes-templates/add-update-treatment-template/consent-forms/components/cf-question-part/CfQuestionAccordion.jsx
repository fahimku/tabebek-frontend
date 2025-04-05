import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDrag, useDrop } from 'react-dnd';
import { useRef } from 'react';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { Box, Grid, IconButton, MenuItem, Select, TextField, Typography } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { CfRadioDragDrop } from '../cf-choosetype-components/CfRadioDragDrop';
import { CfCheckboxDragDrop } from '../cf-choosetype-components/CfCheckboxDragDrop';

import { v4 as uuidv4 } from 'uuid';
import update from 'immutability-helper';
import MuiTextField from 'src/components/form/MuiTextField';

import CfTermsAndConditions from '../cf-choosetype-components/CfTermsAndConditions';

import CfSignature from '../cf-choosetype-components/CfSignature';

import CfSingleLineInput from '../cf-choosetype-components/CfSingleLineInput';
import CfLongText from '../cf-choosetype-components/CfLongText';
import { t } from 'i18next';

const CfQuestionAccordion = ({ isSubSection, index, moveCard, questionCards, setQuestionCards, questionCard }) => {
  const ref = useRef(null);

  const [expand, setExpand] = useState(true);

  const [{ handlerId }, drop] = useDrop({
    accept: 'sectioncard',
    collect(monitor) {
      return {
        handlerId: monitor.getHandlerId(),
      };
    },
    hover(item, monitor) {
      if (!ref.current) {
        return;
      }
      const dragIndex = item.index;
      const hoverIndex = index;
      // Don't replace items with themselves
      if (dragIndex === hoverIndex) {
        return;
      }
      // Determine rectangle on screen
      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      // Get vertical middle
      const hoverMiddleY = (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      // Determine mouse position
      const clientOffset = monitor.getClientOffset();
      // Get pixels to the top
      const hoverClientY = clientOffset.y - hoverBoundingRect.top;
      // Only perform the move when the mouse has crossed half of the items height
      // When dragging downwards, only move when the cursor is below 50%
      // When dragging upwards, only move when the cursor is above 50%
      // Dragging downwards
      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) {
        return;
      }
      // Dragging upwards
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) {
        return;
      }
      // Time to actually perform the action
      moveCard(dragIndex, hoverIndex);
      // Note: we're mutating the monitor item here!
      // Generally it's better to avoid mutations,
      // but it's good here for the sake of performance
      // to avoid expensive index searches.
      item.index = hoverIndex;
    },
  });

  const [{ isDragging }, drag, preview] = useDrag({
    type: 'sectioncard',
    item: () => {
      return { id: questionCard?.id, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const opacity = isDragging ? 0 : 1;
  drag(drop(ref));

  const toggleIcon = (
    <IconButton
      onClick={() => setExpand((prev) => !prev)}
      sx={{
        borderRadius: '50%',
        width: '3rem',
        height: '3rem',
      }}
    >
      <ExpandMoreIcon />
    </IconButton>
  );

  const handleQstTitle = (e, key) => {
    const { value } = e.target;
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };
  const handleQstDes = (e, key) => {
    const { value } = e.target;
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };

  const handleRemoveQuestion = () => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        $splice: [[index, 1]],
      });
    });
  };

  const handleRequiredQuestion = () => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { isRequired: !questionCard?.isRequired } } });
    });
  };

  const handleDuplicate = () => {
    const dupObj = {
      id: uuidv4(),
      questionTitle: questionCard?.questionTitle,
      questionTitleArabic: questionCard?.questionTitleArabic,
      questionDescription: questionCard?.questionDescription,
      questionDescriptionArabic: questionCard?.questionDescriptionArabic,
      isShowQuestionDesc: questionCard?.isShowQuestionDesc,
      qType: questionCard?.qType,
      questionAns: '',
      longText: questionCard?.longText,
      longTextArabic: questionCard?.longTextArabic,
      termsAndConditions: questionCard?.termsAndConditions,
      termsAndConditionsArabic: questionCard?.termsAndConditionsArabic,
      isRequired: questionCard?.isRequired,
      radioBtnContent: questionCard?.radioBtnContent,
      checkBoxContent: questionCard?.checkBoxContent,
      signatureType: questionCard?.signatureType,
      signature: questionCard?.signature,
      detailsArabic: questionCard?.detailsArabic,
      details: questionCard?.details,
      scaleRating: questionCard?.scaleRating,
      isShowDetail: false,
    };

    setQuestionCards((prevCards) => {
      return update(prevCards, {
        $splice: [[index + 1, 0, dupObj]],
      });
    });
  };

  const handleChoosType = (e) => {
    const { value } = e.target;
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { qType: value } } });
    });
  };

  const toggleQueDescription = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { isShowQuestionDesc: value } } });
    });
  };
  const cfTypeList = [
    'Short Text',
    'Long Text',
    'Radio Button',
    'Checkboxes',
    'Date',
    'Terms and Conditions',
    'Signature',
  ];
  return (
    <>
      <Accordion key={questionCard?.id} sx={style} expanded={expand}>
        <AccordionSummary
          expandIcon={toggleIcon}
          aria-controls={questionCard?.id}
          id={questionCard?.id}
          ref={preview}
          data-handler-id={handlerId}
          sx={{ ...summaryStyle, opacity }}
        >
          <Box className="summaryBox">
            <IconButton ref={drag(drop(ref))} className="dragIcon">
              <DragIndicatorIcon />
            </IconButton>

            <Box sx={{ display: 'flex', flexDirection: 'column', width: '100%' }}>
              <Box sx={{ width: '100%', display: 'flex' }}>
                <input
                  placeholder={t('enter_your_question_here')}
                  className="secTitleStyle"
                  value={questionCard?.questionTitle}
                  onChange={(e) => handleQstTitle(e, 'questionTitle')}
                />
                <input
                  placeholder="أدخل سؤالك بالعربية هنا"
                  className="secTitleStyle"
                  style={{
                    direction: 'rtl',
                  }}
                  value={questionCard?.questionTitleArabic}
                  onChange={(e) => handleQstTitle(e, 'questionTitleArabic')}
                />
              </Box>
              <Typography
                variant="overline"
                sx={{ textDecoration: 'underline', fontStyle: 'italic' }}
                color={'#757575'}
              >
                <span onClick={() => toggleQueDescription(!questionCard.isShowQuestionDesc)}>
                  {!questionCard.isShowQuestionDesc ? 'Show' : 'Hide'} Description
                </span>
              </Typography>
            </Box>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          {questionCard?.isShowQuestionDesc && (
            <Box sx={{ width: '100%', display: 'flex', mb: 1 }}>
              <TextField
                size="small"
                fullWidth
                sx={{ mr: 1 }}
                placeholder={t('what_is_question_description')}
                value={questionCard?.questionDescription}
                onChange={(e) => handleQstDes(e, 'questionDescription')}
              />
              <TextField
                size="small"
                sx={{ ml: 1 }}
                fullWidth
                placeholder="ما هو وصف السؤال؟"
                style={{
                  direction: 'rtl',
                }}
                value={questionCard?.questionDescriptionArabic}
                onChange={(e) => handleQstDes(e, 'questionDescriptionArabic')}
              />
            </Box>
          )}
          {questionCard?.qType === 'Short Text' ? (
            <CfSingleLineInput type="text" />
          ) : questionCard?.qType === 'Date' ? (
            <CfSingleLineInput type="date" />
          ) : questionCard?.qType === 'Long Text' ? (
            <CfLongText
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Radio Button' ? (
            <CfRadioDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Checkboxes' ? (
            <CfCheckboxDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Terms and Conditions' ? (
            <CfTermsAndConditions
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Signature' ? (
            <CfSignature
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : (
            ''
          )}
        </AccordionDetails>
        <AccordionDetails sx={sectionFooter}>
          <Box width={175}>
            <Select
              size="small"
              sx={{
                width: '13rem',
              }}
              value={questionCard?.qType}
              onChange={(e) => {
                handleChoosType(e);
              }}
            >
              {cfTypeList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </Select>
          </Box>
          <Box>
            <MuiSubmitBtn
              type="button"
              text={t('duplicate')}
              width="6.75rem"
              startIcon={<ContentCopyIcon />}
              variant="text"
              onClick={() => handleDuplicate()}
            />
            {(questionCard?.qType === 'Short Text' ||
              questionCard?.qType === 'Date' ||
              questionCard?.qType === 'Terms and Conditions' ||
              questionCard?.qType === 'Checkboxes' ||
              questionCard?.qType === 'Radio Button' ||
              questionCard?.qType === 'Signature') && (
              <MuiSubmitBtn
                type="button"
                text={t('required')}
                width="6.75rem"
                startIcon={questionCard?.isRequired ? <RadioButtonCheckedIcon /> : <RadioButtonUncheckedIcon />}
                variant="text"
                onClick={() => handleRequiredQuestion()}
              />
            )}
            {index !== 0 && (
              <MuiSubmitBtn
                type="button"
                text={t('delete')}
                width="6.75rem"
                startIcon={<DeleteIcon />}
                variant="text"
                onClick={() => handleRemoveQuestion()}
              />
            )}
          </Box>
        </AccordionDetails>
      </Accordion>
    </>
  );
};
export default CfQuestionAccordion;

const style = {
  border: '1px dashed gray',
  borderRadius: '5px',
  marginTop: '.5rem !important',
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
    width: '95%',
    ':hover': {
      border: (t) => `2px solid ${t.palette.primary.main}`,
      borderRadius: '5px',
    },
    ':focus': {
      outlineColor: (t) => t.palette.primary.main,
    },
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

const sectionFooter = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '5rem',
  backgroundColor: (t) => t.palette.grey[300],
  borderRadius: '0 0 5px 5px',
};
