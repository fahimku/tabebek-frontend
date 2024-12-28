import React from 'react';
import { useCallback } from 'react';
import update from 'immutability-helper';
import { Grid } from '@mui/material';
import QuestionAccordion from './QuestionAccordion';
import SubSectionAccordion from '../section-part/SubSectionAccordion';

const AddQuestion = ({ isSubSection, questionCards, setQuestionCards, language }) => {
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
    (card, index, language) => {
      return card?.type !== 'section' ? (
        <QuestionAccordion
          key={card?.id}
          index={index}
          isSubSection={isSubSection}
          moveCard={moveCard}
          questionCards={questionCards}
          setQuestionCards={setQuestionCards}
          questionCard={card}
          language={language}
        />
      ) : (
        <SubSectionAccordion
          {...{
            index,
            sectionItem: card,
            sectionContent: questionCards,
            setSectionContent: setQuestionCards,
            moveCard,
            language: language
          }}
        />
      );
    },
    [questionCards]
  );

  return (
    <>
      <Grid container spacing={2} marginBottom="2rem">
        <Grid item xs={12} md={12}>
          {questionCards?.map((card, i) => renderCard(card, i, language))}
        </Grid>
      </Grid>
    </>
  );
};

export default AddQuestion;
