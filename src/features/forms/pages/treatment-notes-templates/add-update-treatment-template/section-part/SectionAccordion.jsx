import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDrag, useDrop } from 'react-dnd';
import { useRef } from 'react';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import AddQuestion from '../question-part/AddQuestion';
import { useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { Box, Button, IconButton, TextField, Typography } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import update from 'immutability-helper';
import { useEffect } from 'react';
import { newTempObj, newTempQstObj } from '../AddUpdateTreatmentForm';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';

export default function SectionAccordion({
  index,
  sectionItem,
  sectionContent,
  setSectionContent,
  moveCard,
  language,
}) {
  const ref = useRef(null);

  const [expand, setExpand] = useState(true);
  const [questionCards, setQuestionCards] = useState(sectionItem?.questionsContent);

  useEffect(() => {
    var newArr = sectionContent?.map((item, secIndex) =>
      secIndex === index ? { ...item, questionsContent: questionCards } : item
    );
    setSectionContent(newArr);
  }, [questionCards]);

  const [{ handlerId }, drop] = useDrop({
    accept: 'section',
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
    type: 'section',
    item: () => {
      return { id: sectionItem?.id, index };
    },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const opacity = isDragging ? 0 : 1;
  drag(drop(ref));

  const toggleIcon = (
    <IconButton onClick={() => setExpand((prev) => !prev)} className="toggleStyle">
      <ExpandMoreIcon />
    </IconButton>
  );

  const handleRemoveTemp = () => {
    setSectionContent((prevCards) => {
      return update(prevCards, {
        $splice: [[index, 1]],
      });
    });
  };

  const handleAddQuestion = () => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        $push: [newTempQstObj()],
      });
    });
  };

  const handleAddTemp = () => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        $push: [newTempObj('section')],
      });
    });
  };

  const handleSecTitle = (e, key) => {
    const { value } = e.target;
    setSectionContent((prevCards) => {
      // return update(prevCards, { [index]: { $merge: { sectionTitle: value } } });
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };

  const handleSecDesc = (value, key) => {
    setSectionContent((prevCards) => {
      // return update(prevCards, { [index]: { $merge: { sectionDescription: value } } });
      return update(prevCards, { [index]: { $merge: { [key]: value } } });
    });
  };

  const toggleSectionDescription = (value) => {
    setSectionContent((prevCards) => {
      return update(prevCards, { [index]: { $merge: { isShowSectionDesc: value } } });
    });
  };

  return (
    <>
      <Accordion sx={style} expanded={expand}>
        <AccordionSummary
          expandIcon={toggleIcon}
          aria-controls={sectionItem?.id}
          id={`panel-${sectionItem?.id}`}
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
                    placeholder={t('what_is_your_section_title')}
                    className="secTitleStyle"
                    value={sectionItem?.sectionTitle}
                    // onChange={(e) => handleSecTitle(e)}
                    onChange={(e) => handleSecTitle(e, 'sectionTitle')}
                  />
                )}
                {language !== 'english' && (
                  <input
                    placeholder="ما هو عنوان القسم الخاص بك؟"
                    className="secTitleStyle"
                    style={{
                      direction: 'rtl',
                    }}
                    value={sectionItem?.sectionTitleArabic}
                    onChange={(e) => handleSecTitle(e, 'sectionTitleArabic')}
                  />
                )}
              </Box>
              <Typography
                variant="overline"
                sx={{ textDecoration: 'underline', fontStyle: 'italic' }}
                color={'#757575'}
              >
                <span onClick={() => toggleSectionDescription(!sectionItem.isShowSectionDesc)}>
                  {!sectionItem.isShowSectionDesc ? t('show') : t('hide')} {t('discription')}
                </span>
              </Typography>
            </Box>
            {/* {index !== 0 && ( */}
            <MuiSubmitBtn
              type="button"
              text="Remove"
              width="8rem"
              startIcon={<DeleteIcon />}
              variant="contained"
              onClick={() => handleRemoveTemp()}
            />
            {/* )} */}
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          {sectionItem.isShowSectionDesc && (
            <>
              <Box sx={{ width: '100%', display: 'flex', mb: 1 }}>
                {language !== 'arabic' && (
                  <MuiTextField
                    sx={{ fontStyle: 'italic' }}
                    placeholder={t('what_is_your_section_description')}
                    className="secTitleStyle"
                    inputValue={sectionItem?.sectionDescription}
                    changehandler={(e) => handleSecDesc(e, 'sectionDescription')}
                  />
                )}
                {language !== 'english' && (
                  <TextField
                    size="small"
                    sx={{ ml: 1 }}
                    fullWidth
                    placeholder="ما هو وصف القسم الخاص بك؟"
                    style={{
                      direction: 'rtl',
                    }}
                    value={sectionItem?.sectionDescriptionArabic}
                    onChange={(e) => handleSecDesc(e.target.value, 'sectionDescriptionArabic')}
                  />
                )}
              </Box>
            </>
          )}

          <AddQuestion questionCards={questionCards} setQuestionCards={setQuestionCards} language={language} />
        </AccordionDetails>
        <AccordionDetails sx={sectionFooter}>
          <MuiSubmitBtn
            type="button"
            text={t('add_question')}
            width="15rem"
            variant="contained"
            onClick={() => handleAddQuestion()}
          />
          <MuiSubmitBtn
            type="button"
            text={t('add_sub_section')}
            width="15rem"
            variant="contained"
            onClick={() => handleAddTemp()}
          />
        </AccordionDetails>
      </Accordion>
    </>
  );
}

const style = {
  marginBottom: '.5rem',
  backgroundColor: 'white',
  borderRadius: '5px',
};

const sectionFooter = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  height: '5rem',
  backgroundColor: (t) => t.palette.grey[300],
  borderRadius: '0 0 5px 5px',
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
