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
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const buInfo = logedinBusinessunitList?.length > 0 ? logedinBusinessunitList[0] : null;

  const [questionCards, setQuestionCards] = useState(sectionCard?.questionsContent);
  const [isExpand, setIsExpand] = useState(false);
  // console.log({ sectionContent });

  useEffect(() => {
    var newArr = sectionContent?.map((item, secIndex) => {
      // return secIndex === index && item?.type === 'question' ? { ...item, questionsContent: questionCards } : item; // checkin over here
      return secIndex === index && item?.type === 'question' ? { ...item, questionsContent: questionCards } : item;
    });
    setSectionContent(newArr);
  }, [questionCards]);

  const renderQuestions = useCallback(
    (card, secQuestIndex, grandIndex) => {
      return card?.type === 'section' ? (
        <AddSubPatientTreatmentNote
          {...{
            secQuestIndex,
            grandIndex,
            sectionCard: card,
            sectionContent,
            setSectionContent,
            handleCopyPrevious,
            prevNote,
            setLoading,
            control,
            mainQuestionCards: questionCards,
            setMainQuestionCards: setQuestionCards,
          }}
        />
      ) : (
        <PatientTNoteQuestionAccordion
          key={card?.id}
          index={secQuestIndex}
          questionCard={card}
          questionCards={questionCards}
          setQuestionCards={setQuestionCards}
          control={control}
        />
      );
    },
    [questionCards]
  );

  const disabledStatus =
    SingleAptClinicObj?.clinic_note_status === 'Finalize' &&
    !buInfo?.setting?.edit_finilize_clinical_notes &&
    !userData?.user_settings?.edit_finalized_document;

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
            <Box>{`${index + 1}. ${sectionCard?.sectionTitle}`}</Box>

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

          {questionCards?.map((card, secQuestIndex) => renderQuestions(card, secQuestIndex, index))}
        </AccordionDetails>
      </Accordion>
    </>
  );
};

export default AddPatientTreatmentNote;

export const sectionAccStyle = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05),0px 0px 4px rgba(25, 39, 52, .1)',
  backgroundColor: 'white',
  width: '99%',
  margin: '.5rem auto !important',
  borderRadius: '5px',
  '.summaryStyle': {
    fontSize: { xs: '12px', lg: '16px' },
    fontWeight: '600',
    textTransform: 'capitalize',
    backgroundColor: (t) => t.palette.grey[300],
    borderRadius: '4px 4px 0 0',
    '.toggleStyle': {
      borderRadius: '50%',
      width: '3rem',
      height: '3rem',
    },
  },
};
