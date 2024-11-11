import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { useDrag, useDrop } from 'react-dnd';
import { useRef } from 'react';
import DragIndicatorIcon from '@mui/icons-material/DragIndicator';
import { useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import update from 'immutability-helper';
import { useEffect } from 'react';
import { newTempQstObj } from '../AddUpdateTreatmentForm';
import { t } from 'i18next';
import AddCfQuestion from './components/cf-question-part/AddCfQuestion';

export default function CfSectionAccordion({ sectionContent, setSectionContent, moveCard }) {
  const ref = useRef(null);

  const [questionCards, setQuestionCards] = useState(sectionContent);

  useEffect(() => {
    setSectionContent(questionCards);
  }, [questionCards]);

  const handleAddQuestion = () => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        $push: [newTempQstObj()],
      });
    });
  };

  return (
    <>
      <AddCfQuestion questionCards={questionCards} setQuestionCards={setQuestionCards} />
      <MuiSubmitBtn
        type="button"
        text={t('add_question')}
        // width="15rem"
        variant="contained"
        onClick={() => handleAddQuestion()}
      />
    </>
  );
}
