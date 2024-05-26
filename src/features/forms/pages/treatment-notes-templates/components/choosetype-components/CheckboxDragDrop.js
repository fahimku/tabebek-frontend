import update from 'immutability-helper';
import { useCallback } from 'react';
import CheckboxBtnGroup from './CheckboxBtnGroup';
import { useState } from 'react';
import { useEffect } from 'react';

export const CheckboxDragDrop = ({ index, questionCards, setQuestionCards, questionCard }) => {
  const [checkboxCards, setCheckboxCards] = useState(questionCard?.checkBoxContent);

  const moveCard = useCallback((dragIndex, hoverIndex) => {
    checkboxCards((prevCards) =>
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

  return <div>{checkboxCards?.map((card, i) => renderCard(card, i))}</div>;
};
