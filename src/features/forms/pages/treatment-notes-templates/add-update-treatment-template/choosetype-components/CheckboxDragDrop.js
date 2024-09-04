import update from 'immutability-helper';
import { useCallback } from 'react';
import CheckboxBtnGroup from './CheckboxBtnGroup';
import { useState } from 'react';
import { useEffect } from 'react';
import { Box, Checkbox, FormControlLabel } from '@mui/material';
import { t } from 'i18next';

export const CheckboxDragDrop = ({ index, questionCards, setQuestionCards, questionCard }) => {
  const [checkboxCards, setCheckboxCards] = useState(questionCard?.checkBoxContent);

  const moveCard = useCallback(
    (dragIndex, hoverIndex) => {
      setCheckboxCards((prevCards) =>
        update(prevCards, {
          $splice: [
            [dragIndex, 1],
            [hoverIndex, 0, prevCards[dragIndex]],
          ],
        })
      );
    },
    [checkboxCards]
  );

  useEffect(() => {
    var newArr = questionCards?.map((item, qstIndex) =>
      qstIndex === index ? { ...item, checkBoxContent: checkboxCards } : item
    );
    setQuestionCards(newArr);
  }, [checkboxCards]);

  const renderCard = useCallback(
    (card, index) => (
      <CheckboxBtnGroup
        key={card.id}
        checkboxCards={checkboxCards}
        setCheckboxCards={setCheckboxCards}
        item={card}
        index={index}
        moveCard={moveCard}
      />
    ),
    [checkboxCards]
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

  // console.log(questionCards[index], 'checkboxxxx');

  return (
    <div>
      {checkboxCards?.map((card, i) => renderCard(card, i))}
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
    </div>
  );
};
