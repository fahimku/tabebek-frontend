import update from 'immutability-helper';
import { useCallback } from 'react';
import CheckboxBtnGroup from './CheckboxBtnGroup';
import { useState } from 'react';
import { useEffect } from 'react';
import { Box, Checkbox, FormControlLabel, FormLabel, Radio, RadioGroup } from '@mui/material';
import { t } from 'i18next';
import CfCheckboxBtnGroup from '../consent-forms/components/cf-choosetype-components/CfCheckboxBtnGroup';

export const CheckboxDragDrop = ({ index, questionCards, setQuestionCards, questionCard, language }) => {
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
  const handleQstLayout = ({ target: { value } }) => {
    setQuestionCards((prevCards) => {
      return update(prevCards, { [index]: { $merge: { alignmentRdoOrChbx: value } } });
    });
  };

  useEffect(() => {
    var newArr = questionCards?.map((item, qstIndex) =>
      qstIndex === index ? { ...item, checkBoxContent: checkboxCards } : item
    );
    setQuestionCards(newArr);
  }, [checkboxCards]);

  const renderCard = useCallback(
    (card, index, language) => (
      // <CheckboxBtnGroup
      //   key={card.id}
      //   checkboxCards={checkboxCards}
      //   setCheckboxCards={setCheckboxCards}
      //   item={card}
      //   index={index}
      //   moveCard={moveCard}
      // />
      <CfCheckboxBtnGroup
        key={card.id}
        checkboxCards={checkboxCards}
        setCheckboxCards={setCheckboxCards}
        item={card}
        index={index}
        moveCard={moveCard}
        language={language}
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
      {checkboxCards?.map((card, i) => renderCard(card, i, language))}
      <FormLabel component="label">Select Layout</FormLabel>
      <RadioGroup
        row={'horizontal'} // Set row layout based on the selected option
        value={questionCard?.alignmentRdoOrChbx}
        onChange={handleQstLayout}
      >
        <FormControlLabel value="horizontal" control={<Radio size="small" />} label="Horizontal" />
        <FormControlLabel value="vertical" control={<Radio size="small" />} label="Vertical" />
        <FormControlLabel value="columns" control={<Radio size="small" />} label="Columns" />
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
    </div>
  );
};
