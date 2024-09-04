import update from 'immutability-helper';
import { useCallback } from 'react';

import { useState } from 'react';
import { useEffect } from 'react';
import DropDownBtnGroup from './DropDownBtnGroup';
import { Box, Checkbox, FormControlLabel } from '@mui/material';
import { t } from 'i18next';

export const DropdownDragDrop = ({ index, questionCards, setQuestionCards, questionCard }) => {
  console.log(index, questionCards, setQuestionCards, questionCard);
  const [dropDownCards, setDropDownCards] = useState(questionCard?.dropDownContent);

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

  const moveCard = useCallback((dragIndex, hoverIndex) => {
    setDropDownCards((prevCards) =>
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
      qstIndex === index ? { ...item, dropDownContent: dropDownCards } : item
    );
    setQuestionCards(newArr);
  }, [dropDownCards]);

  const renderCard = useCallback(
    (card, index) => (
      <DropDownBtnGroup
        key={card.id}
        dropDownCards={dropDownCards}
        setDropDownCards={setDropDownCards}
        item={card}
        index={index}
        moveCard={moveCard}
      />
    ),
    [dropDownCards]
  );

  // console.log('questionCards?.isShowDetail', questionCards);

  return (
    <div>
      {dropDownCards?.map((card, i) => renderCard(card, i))}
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
