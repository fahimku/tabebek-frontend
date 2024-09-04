import update from 'immutability-helper';
import { useCallback } from 'react';
import RadioBtnGroup from './RadioBtnGroup';
import { useState } from 'react';
import { useEffect } from 'react';
import { Box, Checkbox, FormControlLabel } from '@mui/material';
import { t } from 'i18next';

export const RadioDragDrop = ({ index, questionCards, setQuestionCards, questionCard }) => {
  const [radioCards, setRadioCards] = useState(questionCard?.radioBtnContent);

  const moveCard = useCallback((dragIndex, hoverIndex) => {
    setRadioCards((prevCards) =>
      update(prevCards, {
        $splice: [
          [dragIndex, 1],
          [hoverIndex, 0, prevCards[dragIndex]],
        ],
      })
    );
  }, []);

  useEffect(() => {
    var newArr = questionCards?.map((item, qstIndex) =>
      qstIndex === index ? { ...item, radioBtnContent: radioCards } : item
    );
    setQuestionCards(newArr);
  }, [radioCards]);

  const renderCard = useCallback(
    (card, index) => (
      <RadioBtnGroup
        key={card.id}
        radioCards={radioCards}
        setRadioCards={setRadioCards}
        item={card}
        index={index}
        moveCard={moveCard}
      />
    ),
    [radioCards]
  );

  const toggleCheckBox = (e) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { isShowDetail: e.target.checked } } });
    });
  };

  const toggleBodyChartCheckBox = (e) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { isAttachBodyChart: e.target.checked } } });
    });
  };
  // console.log(questionCards, questionCards[index], 'radio');

  return (
    <>
      {radioCards?.map((card, i) => renderCard(card, i))}
      <Box style={{ fontSize: '.15rem' }}>
        <FormControlLabel
          control={<Checkbox size="small" checked={questionCards[index]?.isShowDetail} onChange={toggleCheckBox} />}
          label={t('add_note')}
        />
      </Box>
      <Box style={{ fontSize: '.15rem' }}>
        <FormControlLabel
          control={
            <Checkbox
              size="small"
              checked={questionCards[index]?.isAttachBodyChart}
              onChange={toggleBodyChartCheckBox}
            />
          }
          label={t('add_body_charts')}
        />
      </Box>
    </>
  );
};
