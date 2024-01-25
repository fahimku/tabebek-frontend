import { Accordion, AccordionDetails, AccordionSummary, Grid, IconButton } from '@mui/material';
import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useCallback } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PatientTNoteQuestionAccordion from './PatientTNoteQuestionAccordion';
import { useEffect } from 'react';

const AddPatientTreatmentNote = ({
  // questionCards,
  // setQuestionCards,
  index,
  sectionCard,
  sectionContent,
  setSectionContent,
  control,
}) => {
  const dispatch = useDispatch();

  const [questionCards, setQuestionCards] = useState(sectionCard?.questionsContent);
  const [isExpand, setIsExpand] = useState(false);

  useEffect(() => {
    var newArr = sectionContent?.map((item, secIndex) =>
      secIndex === index ? { ...item, questionsContent: questionCards } : item
    );
    setSectionContent(newArr);
  }, [questionCards]);

  const renderQuestions = useCallback(
    (card, index) => {
      return (
        <PatientTNoteQuestionAccordion
          key={card?.id}
          index={index}
          questionCard={card}
          questionCards={questionCards}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      );
    },
    [questionCards]
  );

  return (
    <>
      <Accordion sx={sectionAccStyle} expanded={isExpand}>
        <AccordionSummary
          onClick={() => setIsExpand(!isExpand)}
          expandIcon={
            <IconButton className="toggleStyle">
              <ExpandMoreIcon />
            </IconButton>
          }
          aria-controls={sectionCard?.id}
          id={`panel-${sectionCard?.id}`}
          className="summaryStyle"
        >
          {sectionCard?.sectionTitle}
        </AccordionSummary>
        <AccordionDetails>{questionCards?.map((card, i) => renderQuestions(card, i))}</AccordionDetails>
      </Accordion>
    </>
  );
};

export default AddPatientTreatmentNote;

export const sectionAccStyle = {
  backgroundColor: 'white',
  width: '99%',
  margin: '.5rem auto !important',
  borderRadius: '5px',
  '.summaryStyle': {
    fontSize: { xs: '12px', lg: '16px' },
    fontWeight: '600',
    textTransform: 'capitalize',
    backgroundColor: (t) => t.palette.gray.light,
    borderRadius: '4px 4px 0 0',
    '.toggleStyle': {
      borderRadius: '50%',
      width: '3rem',
      height: '3rem',
    },
  },
};
