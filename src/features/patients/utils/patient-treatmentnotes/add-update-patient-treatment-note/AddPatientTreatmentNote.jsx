import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Grid,
  IconButton,
  Typography,
} from '@mui/material';
import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useCallback } from 'react';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PatientTNoteQuestionAccordion from './PatientTNoteQuestionAccordion';
import { useEffect } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useSelector } from 'react-redux';
import AddSubPatientTreatmentNote from '../add-update-sub-patient-treatment-note/AddSubPatientTreatmentNote';

const AddPatientTreatmentNote = ({
  // questionCards,
  // setQuestionCards,
  index,
  sectionCard,
  sectionContent,
  handleCopyPrevious,
  prevNote,
  setSectionContent,
  setLoading,
  control,
}) => {
  const dispatch = useDispatch();
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [questionCards, setQuestionCards] = useState(sectionCard?.questionsContent);
  const [isExpand, setIsExpand] = useState(false);

  console.log('sectionCard?.questionsContent', sectionCard?.questionsContent);

  useEffect(() => {
    var newArr = sectionContent?.map((item, secIndex) => {
      console.log('item=>', item);
      return secIndex === index ? { ...item, questionsContent: questionCards } : item;
    });
    setSectionContent(newArr);
  }, [questionCards]);

  const renderQuestions = useCallback(
    (card, index, grandIndex) => {
      return card?.type === 'section' ? (
        <AddSubPatientTreatmentNote
          {...{
            index,
            grandIndex,
            sectionCard: card,
            sectionContent,
            handleCopyPrevious,
            prevNote,
            setSectionContent,
            setLoading,
            control,
            mainQuestionCards: questionCards,
            setMainQuestionCards: setQuestionCards,
          }}
        />
      ) : (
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
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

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
          <Box display={'flex'} width={'100%'} justifyContent={'space-between'}>
            <Box>{index + 1 + ' - ' + sectionCard?.sectionTitle}</Box>

            {prevNote && prevNote?.id && (
              <Button
                size="small"
                variant="outlined"
                disabled={disabledStatus}
                onClick={() => {
                  handleCopyPrevious(index);
                }}
                startIcon={<ContentCopyIcon />}
              >
                Previous
              </Button>
            )}
          </Box>
        </AccordionSummary>
        <AccordionDetails>
          <Typography variant="caption">{sectionCard?.sectionDescription || ''}</Typography>

          {questionCards?.map((card, i) => {
            console.log('card, i', card, i);
            return renderQuestions(card, i, index);
          })}
        </AccordionDetails>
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
