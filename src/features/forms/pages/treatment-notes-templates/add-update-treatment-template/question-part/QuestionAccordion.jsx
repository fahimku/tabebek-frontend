import React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDrag, useDrop } from 'react-dnd';
import { useRef } from 'react';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { Box, IconButton, MenuItem, Select, Typography } from '@mui/material';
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
<<<<<<< Updated upstream
import Grid from 'src/theme/overrides/Grid';
=======
import YesNoToggle from 'src/components/ui/YesNoToggle';
>>>>>>> Stashed changes

const QuestionAccordion = ({ index, moveCard, questionCards, setQuestionCards, questionCard }) => {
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

  const handleQstTitle = (e) => {
    const { value } = e.target;
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionTitle: value } } });
    });
  };
  const handleQstDes = (value) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { questionDescription: value } } });
    });
  };
  const handleQstLmt = (value) => {
    if (Number(value) === 0 || !value) {
      value = 2
    }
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
      signatureType: questionCard?.signatureType,
      signature: questionCard?.signature,
      inputLimit: questionCard?.inputLimit,
      alignmentRdoOrChbx: questionCard?.alignmentRdoOrChbx,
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
              <input
                placeholder="Enter your question here"
                className="secTitleStyle"
                value={questionCard?.questionTitle}
                onChange={(e) => handleQstTitle(e)}
              />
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
<<<<<<< Updated upstream
          <>
            <>
              {questionCard?.isShowQuestionDesc && (
                <Box pb={1}>
                  <MuiTextField
                    inputValue={questionCard?.questionDescription}
                    changehandler={handleQstDes}
                    placeholder="What is question description ?"
                  />
                </Box>
              )}
            </>
            <>
              {questionCard?.qType === 'Short Text' ? (
                <Box sx={{ display: 'flex' }}>
                  <SingleLineInput type="text" />
                  <Box sx={{ ml: '.75rem' }}>
                    <MuiTextField
                      type='number'
                      label='Set Limit'
                      inputValue={questionCard?.inputLimit}
                      changehandler={handleQstLmt}
                      placeholder="Set limit for text"
                    />
                  </Box>
                </Box>
              ) : questionCard?.qType === 'Date' ? (
                <SingleLineInput type="date" />
              ) : questionCard?.qType === 'Long Text' ? (
                <Box>
                  <SingleLineInput type="textarea" rows="4" multiline={true} />
                  <Box sx={{ mt: '.75rem' }}>
                    <MuiTextField
                      type='number'
                      label='Set Limit'
                      inputValue={questionCard?.inputLimit}
                      changehandler={handleQstLmt}
                      placeholder="Set limit for text"
                    />
                  </Box>
                </Box>
              ) : questionCard?.qType === 'Radio Button' ? (
                <RadioDragDrop
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : questionCard?.qType === 'Checkboxes' ? (
                <CheckboxDragDrop
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : questionCard?.qType === 'Yes/No (Boolean)' ? (
                <SwitchBtn />
              ) : questionCard?.qType === 'Drop Down' ? (
                <DropdownDragDrop
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : questionCard?.qType === 'Terms and Conditions' ? (
                <TermsAndConditions
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : questionCard?.qType === 'Star Rating' ? (
                <StarRating
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : questionCard?.qType === 'Select Matrix' ? (
                <SelectMatrix
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : questionCard?.qType === 'Signature' ? (
                <Signature
                  index={index}
                  questionCards={questionCards}
                  setQuestionCards={setQuestionCards}
                  questionCard={questionCard}
                />
              ) : (
                <></>
              )}
            </>
          </>
=======
          {questionCard?.isShowQuestionDesc && (
            <Box pb={1}>
              <MuiTextField
                inputValue={questionCard?.questionDescription}
                changehandler={handleQstDes}
                placeholder="What is question description ?"
              />
            </Box>
          )}
          {questionCard?.qType === 'Short Text' ? (
            <SingleLineInput type="text" />
          ) : questionCard?.qType === 'Date' ? (
            <SingleLineInput type="date" />
          ) : questionCard?.qType === 'Long Text' ? (
            <SingleLineInput type="textarea" rows="4" multiline={true} />
          ) : questionCard?.qType === 'Radio Button' ? (
            <RadioDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Checkboxes' ? (
            <CheckboxDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Yes/No (Boolean)' ? (
            <YesNoToggle disabled={true} />
          ) : questionCard?.qType === 'Drop Down' ? (
            <DropdownDragDrop
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Terms and Conditions' ? (
            <TermsAndConditions
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Star Rating' ? (
            <StarRating
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Select Matrix' ? (
            <SelectMatrix
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : questionCard?.qType === 'Signature' ? (
            <Signature
              index={index}
              questionCards={questionCards}
              setQuestionCards={setQuestionCards}
              questionCard={questionCard}
            />
          ) : (
            ''
          )}
>>>>>>> Stashed changes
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
              {typeList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </Select>
          </Box>
          <Box>
            <MuiSubmitBtn
              type="button"
              text="Duplicate"
              width="6.75rem"
              startIcon={<ContentCopyIcon />}
              variant="text"
              onClick={() => handleDuplicate()}
            />
            {(questionCard?.qType === 'Short Text' ||
              questionCard?.qType === 'Date' ||
              questionCard?.qType === 'Terms and Conditions' ||
              questionCard?.qType === 'Long Text') && (
                <MuiSubmitBtn
                  type="button"
                  text="Required"
                  width="6.75rem"
                  startIcon={questionCard?.isRequired ? <RadioButtonCheckedIcon /> : <RadioButtonUncheckedIcon />}
                  variant="text"
                  onClick={() => handleRequiredQuestion()}
                />
              )}
            {index !== 0 && (
              <MuiSubmitBtn
                type="button"
                text="Delete"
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
const typeList = [
  'Short Text',
  'Long Text',
  'Radio Button',
  'Checkboxes',
  'Date',
  'Yes/No (Boolean)',
  'Drop Down',
  'Star Rating',
  'Select Matrix',
  'Terms and Conditions',
  'Signature',
];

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
//     value: 'Yes/No (Boolean)',
//   },
//   // {
//   //   id: 6,
//   //   value: 'Multiple Textboxes',
//   // },
// ];
