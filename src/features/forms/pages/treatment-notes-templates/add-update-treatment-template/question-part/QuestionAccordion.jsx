import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDrag, useDrop } from 'react-dnd';
import { useRef } from 'react';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { Box, IconButton, MenuItem, Select, Typography, TextField } from '@mui/material';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import DeleteIcon from '@mui/icons-material/Delete';
import { useState } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import RadioButtonCheckedIcon from '@mui/icons-material/RadioButtonChecked';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';
import { RadioDragDrop } from '../choosetype-components/RadioDragDrop';
import { CheckboxDragDrop } from '../choosetype-components/CheckboxDragDrop';
import SingleLineInput from '../choosetype-components/SingleLineInput';
import SwitchBtn from '../choosetype-components/SwitchBtn';
import { useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import update from 'immutability-helper';
import MuiTextField from 'src/components/form/MuiTextField';
import { DropdownDragDrop } from '../choosetype-components/DropdownDragDrop';
import TermsAndConditions from '../TermsAndConditions';
import StarRating from '../StarRating';
import SelectMatrix from '../SelectMatrix';
import Signature from '../Signature';
import Grid from 'src/theme/overrides/Grid';
import YesNoToggle from 'src/components/ui/YesNoToggle';
import { t } from 'i18next';
import CfLongText from '../consent-forms/components/cf-choosetype-components/CfLongText';
import CfTermsAndConditions from '../consent-forms/components/cf-choosetype-components/CfTermsAndConditions';
import ScaleRating from '../ScaleRating';
import GridColumn from '../GridColumn';

const QuestionAccordion = ({
  isSubSection,
  index,
  moveCard,
  questionCards,
  setQuestionCards,
  questionCard,
  language,
}) => {
  const ref = useRef(null);

  const [expand, setExpand] = useState(true);
  // const [radioCards, setRadioCards] = useState(questionCard?.radioBtnContent);
  // const [checkboxCards, setCheckboxCards] = useState(questionCard?.checkBoxContent);

  // useEffect(() => {
  //   var newArr = questionCards?.map((item, qstIndex) =>
  //     qstIndex === index ? { ...item, radioBtnContent: radioCards } : item
  //   );
  //   setQuestionCards(newArr);
  // }, [radioCards]);

  // useEffect(() => {
  //   var newArr = questionCards?.map((item, qstIndex) =>
  //     qstIndex === index ? { ...item, checkBoxContent: checkboxCards } : item
  //   );
  //   setQuestionCards(newArr);
  // }, [checkboxCards]);

  // console.log({ questionCards });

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
      // return update(prevCards, { [index]: { $merge: { questionTitle: value } } });
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };
  const handleQstDes = (e, key) => {
    const { value } = e.target;
    setQuestionCards((prevCards) => {
      // return update(prevCards, { [index]: { $merge: { questionDescription: value } } });
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };
  const handleQstLmt = (value) => {
    // if (Number(value) === 0 || !value) {
    //   value = 2;
    // }
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { inputLimit: value } } });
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
      questionDescription: questionCard?.questionDescription,
      isShowQuestionDesc: questionCard?.isShowQuestionDesc,
      qType: questionCard?.qType,
      questionAns: '',
      termsAndConditions: questionCard?.termsAndConditions,
      isRequired: questionCard?.isRequired,
      isShowDetail: questionCard?.isShowDetail,
      details: questionCard?.details,
      isAttachBodyChart: questionCard?.isAttachBodyChart,
      bodyCharts: [],
      radioBtnContent: questionCard?.radioBtnContent,
      checkBoxContent: questionCard?.checkBoxContent,
      dropDownContent: questionCard?.dropDownContent,
      matrixColumnsArr: questionCard?.matrixColumnsArr,
      matrixRowsArr: questionCard?.matrixRowsArr,
      matrixType: questionCard?.matrixType,
      signatureType: questionCard?.signatureType,
      signature: questionCard?.signature,
      inputLimit: questionCard?.inputLimit,
      alignmentRdoOrChbx: questionCard?.alignmentRdoOrChbx,
      alignmentRdoOrChbxClmns: questionCard?.alignmentRdoOrChbxClmns,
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
      return update(prevCards, { [index]: { $merge: { qType: value, matrixType: "checkbox"  } } });
    });
  };

  const toggleQueDescription = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { isShowQuestionDesc: value } } });
    });
  };
  const typeList = [
    'Short Text',
    'Long Text',
    'Radio Button',
    'Checkboxes',
    'Date',
    'Yes/No',
    'Drop Down',
    'Star Rating',
    'Select Matrix',
    'Terms and Conditions',
    // 'Grid',
    'Scale Rating',
    !isSubSection && 'Signature',
  ];
  // console.log(language,"language");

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
              <Box sx={{ width: '100%', display: 'flex', justifyContent: language === 'arabic' && 'right' }}>
                {language !== 'arabic' && (
                  <input
                    placeholder={t('enter_your_question_here')}
                    className="secTitleStyle"
                    value={questionCard?.questionTitle}
                    onChange={(e) => handleQstTitle(e, 'questionTitle')}
                  />
                )}
                {language !== 'english' && (
                  <input
                    placeholder="أدخل سؤالك بالعربية هنا"
                    className="secTitleStyle"
                    style={{
                      direction: 'rtl',
                    }}
                    value={questionCard?.questionTitleArabic}
                    onChange={(e) => handleQstTitle(e, 'questionTitleArabic')}
                  />
                )}
              </Box>
              <Typography
                variant="overline"
                sx={{ textDecoration: 'underline', fontStyle: 'italic' }}
                color={'#757575'}
              >
                <span onClick={() => toggleQueDescription(!questionCard.isShowQuestionDesc)}>
                  {!questionCard.isShowQuestionDesc ? t('show') : t('hide')} {t('discription')}
                </span>
              </Typography>
            </Box>
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          {questionCard?.isShowQuestionDesc && (
            <Box sx={{ width: '100%', display: 'flex', mb: 1 }}>
              {/* <MuiTextField
                inputValue={questionCard?.questionDescription}
                changehandler={handleQstDes}
                placeholder={t('what_is_question_description')}
              /> */}
              {language !== 'arabic' && (
                <TextField
                  size="small"
                  fullWidth
                  sx={{ mr: 1 }}
                  placeholder={t('what_is_question_description')}
                  value={questionCard?.questionDescription}
                  onChange={(e) => handleQstDes(e, 'questionDescription')}
                />
              )}
              {language !== 'english' && (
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
              )}
            </Box>
          )}
          {questionCard?.qType === 'Short Text' ? (
            <Box sx={{ display: 'flex' }}>
              <SingleLineInput type="text" />
              <Box ml={1.5}>
                <MuiTextField
                  label={t('minimum_limit')}
                  placeholder="Minimum Limit"
                  type={'number'}
                  changehandler={handleQstLmt}
                  inputValue={questionCard?.inputLimit}
                />
              </Box>
            </Box>
          ) : questionCard?.qType === 'Date' ? (
            <SingleLineInput type="date" />
          ) : questionCard?.qType === 'Long Text' ? (
            <>
              {/* <SingleLineInput type="textarea" rows="4" multiline={true} /> */}
              <CfLongText
                index={index}
                questionCards={questionCards}
                setQuestionCards={setQuestionCards}
                questionCard={questionCard}
                language={language}
              />
              <Box mt={1.5}>
                <MuiTextField
                  label={t('minimum_limit')}
                  placeholder="Minimum Limit"
                  type={'number'}
                  changehandler={handleQstLmt}
                  inputValue={questionCard?.inputLimit}
                />
              </Box>
            </>
          ) : questionCard?.qType === 'Radio Button' ? (
            <RadioDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Checkboxes' ? (
            <CheckboxDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Yes/No' ? (
            <YesNoToggle disabled={true} />
          ) : questionCard?.qType === 'Drop Down' ? (
            <DropdownDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Terms and Conditions' ? (
            // <TermsAndConditions
            //   index={index}
            //   questionCards={questionCards}
            //   setQuestionCards={setQuestionCards}
            //   questionCard={questionCard}
            // />
            <CfTermsAndConditions
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Star Rating' ? (
            <StarRating
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Select Matrix' ? (
            <SelectMatrix
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Signature' && !isSubSection ? (
            <Signature
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Scale Rating' ? (
            <ScaleRating
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
            />
          ) : questionCard?.qType === 'Grid' ? (
            <GridColumn
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
              language={language}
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
              MenuProps={{
                PaperProps: {
                  style: {
                    maxHeight: 350, // Set max height for scroll
                    overflowY: 'auto',
                  },
                },
              }}
            >
              {typeList?.map((item) => (
                <MenuItem
                  key={item}
                  value={item}
                  sx={{
                    backgroundColor: questionCard?.qType === item ? '#4fb6bb' : 'inherit',
                    borderLeft: questionCard?.qType === item ? '4px solid #4fb6bb' : 'none',
                    paddingLeft: '12px',
                    '&:hover': {
                      backgroundColor: '#4fb6bb',
                    },
                  }}
                >
                  {item === 'Select Matrix'
                    ? 'Input Table'
                    : item === 'Radio Button'
                      ? 'Single Choice'
                      : item === 'Checkboxes'
                        ? 'Multiple Choice'
                        : item}
                </MenuItem>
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
              questionCard?.qType === 'Yes/No' ||
              questionCard?.qType === 'Select Matrix' ||
              questionCard?.qType === 'Checkboxes' ||
              questionCard?.qType === 'Radio Button' ||
              questionCard?.qType === 'Drop Down' ||
              questionCard?.qType === 'Signature' ||
              questionCard?.qType === 'Grid' ||
              questionCard?.qType === 'Scale Rating' ||
              questionCard?.qType === 'Long Text') && (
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
export default QuestionAccordion;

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

// const typeList = [
//   {
//     id: 0,
//     value: 'Short Text',
//   },
//   {
//     id: 1,
//     value: 'Date',
//   },
//   {
//     id: 2,
//     value: 'Long Text',
//   },
//   {
//     id: 3,
//     value: 'Radio Button',
//   },
//   {
//     id: 4,
//     value: 'Checkboxes',
//   },
//   {
//     id: 5,
//     value: 'Yes/No',
//   },
//   // {
//   //   id: 6,
//   //   value: 'Multiple Textboxes',
//   // },
// ];
