import React from 'react';
import { useCallback } from 'react';
import update from 'immutability-helper';
import { Grid } from '@mui/material';
import CfSectionAccordion from './CfQuestionAccordion';

const AddCfQuestion = ({ isSubSection, questionCards, setQuestionCards }) => {
  const moveCard = useCallback((dragIndex, hoverIndex) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, prevCards[dragIndex]],
        ],
      });
    });
  }, []);

  const renderCard = useCallback(
    (card, index) => (
      <CfSectionAccordion
        key={card?.id}
        index={index}
        isSubSection={isSubSection}
        moveCard={moveCard}
        questionCards={questionCards}
        setQuestionCards={setQuestionCards}
        questionCard={card}
      />
    ),
    [questionCards]
  );

  return (
    <>
      <Grid container spacing={2} marginBottom="2rem">
        <Grid item xs={12} md={12}>
          {questionCards?.map((card, i) => renderCard(card, i))}
        </Grid>
      </Grid>
    </>
  );
};

export default AddCfQuestion;
