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
import SubPatientTNoteQuestionAccordion from './SubPatientTNoteQuestionAccordion';
import { useEffect } from 'react';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import { useSelector } from 'react-redux';

const AddSubPatientTreatmentNote = ({
  // questionCards,
  // setQuestionCards,
  index,
  grandIndex,
  sectionCard,
  sectionContent,
  handleCopyPrevious,
  prevNote,
  setSectionContent,
  setLoading,
  setMainQuestionCards,
  mainQuestionCards,
  control,
}) => {
  const dispatch = useDispatch();
  const { SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);

  const [questionCards, setQuestionCards] = useState(sectionCard?.questionsContent);
  console.log('sectionCard?.questionsContent::', index, sectionContent[index]);

  useEffect(() => {
    var newArr = sectionContent?.map((item, secIndex) => {
      console.log('sectionContent--->', sectionContent, secIndex, index);
      return secIndex === index ? { ...item, questionsContent: questionCards } : item;
    });
    console.log('newArr questionCards', sectionContent);
    setSectionContent(newArr);
  }, [questionCards]);

  const renderQuestions = useCallback(
    (card, index, mainIndex, grandIndex) => {
      return (
        <SubPatientTNoteQuestionAccordion
          key={card?.id}
          index={index}
          mainIndex={mainIndex}
          grandIndex={grandIndex}
          questionCard={card}
          questionCards={questionCards}
          setQuestionCards={setQuestionCards}
          setMainQuestionCards={setMainQuestionCards}
          mainQuestionCards={mainQuestionCards}
          control={control}
          setSectionContent={setSectionContent}
          sectionContent={sectionContent}
        />
      );
    },
    [questionCards]
  );
  const disabledStatus = SingleAptClinicObj?.clinic_note_status === 'Finalize';

  return (
    <Box sx={{ border: '1px dashed #ccc', p: '0.75rem', m: 1, borderRadius: '.5rem' }}>
      <Box display={'flex'} width={'100%'} justifyContent={'space-between'}>
        <Box>{`${index + 1} - ${sectionCard?.sectionTitle}`}</Box>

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
      <Box>
        <Typography variant="caption">{sectionCard?.sectionDescription || ''}</Typography>
        {questionCards?.map((card, i) => renderQuestions(card, i, index, grandIndex))}
      </Box>

      {/* <Accordion sx={sectionAccStyle} expanded={isExpand}>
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
            <Box>{sectionCard?.sectionTitle}</Box>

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
          {questionCards?.map((card, i) => renderQuestions(card, i))}
        </AccordionDetails>
      </Accordion> */}
    </Box>
  );
};

export default AddSubPatientTreatmentNote;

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
