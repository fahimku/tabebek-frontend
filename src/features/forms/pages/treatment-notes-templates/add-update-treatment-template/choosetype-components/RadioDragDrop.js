import update from 'immutability-helper';
import { useCallback } from 'react';
import RadioBtnGroup from './RadioBtnGroup';
import { useState } from 'react';
import { useEffect } from 'react';
import { Box, Checkbox, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material';
import { t } from 'i18next';
import CfRadioBtnGroup from '../consent-forms/components/cf-choosetype-components/CfRadioBtnGroup';

export const RadioDragDrop = ({ index, questionCards, setQuestionCards, questionCard, language }) => {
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

  const handleQstLayout = ({ target: { value } }) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { alignmentRdoOrChbx: value } } });
    });
  };

  useEffect(() => {
    var newArr = questionCards?.map((item, qstIndex) =>
      qstIndex === index ? { ...item, radioBtnContent: radioCards } : item
    );
    setQuestionCards(newArr);
  }, [radioCards]);

  const renderCard = useCallback(
    (card, index, language) => (
      // <RadioBtnGroup
      //   key={card.id}
      //   radioCards={radioCards}
      //   setRadioCards={setRadioCards}
      //   item={card}
      //   index={index}
      //   moveCard={moveCard}
      // />
      <CfRadioBtnGroup
        key={card.id}
        radioCards={radioCards}
        setRadioCards={setRadioCards}
        item={card}
        index={index}
        moveCard={moveCard}
        language={language}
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
      {radioCards?.map((card, i) => renderCard(card, i, language))}
      <FormLabel component="label">Select Layout</FormLabel>
      <RadioGroup
        row={'horizontal'} // Set row layout based on the selected option
        value={questionCard?.alignmentRdoOrChbx}
        onChange={handleQstLayout}
      >
        <FormControlLabel value="horizontal" control={<Radio size='small' />} label="Horizontal" />
        <FormControlLabel value="vertical" control={<Radio size='small' />} label="Vertical" />
        <FormControlLabel value="columns" control={<Radio size='small' />} label="Columns" />
      </RadioGroup>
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
