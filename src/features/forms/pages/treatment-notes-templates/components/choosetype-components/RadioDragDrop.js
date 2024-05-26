import update from 'immutability-helper';
import { useCallback } from 'react';
import RadioBtnGroup from './RadioBtnGroup';
import { useState } from 'react';
import { useEffect } from 'react';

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

  return <>{radioCards?.map((card, i) => renderCard(card, i))}</>;
};
