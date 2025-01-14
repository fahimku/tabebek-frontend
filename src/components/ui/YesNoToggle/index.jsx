import React, { useState } from 'react';
import { Box, ToggleButton, ToggleButtonGroup, Radio, Typography } from '@mui/material';

export default function YesNoToggle({
  disabled,
  leftText = 'Yes',
  rightText = 'No',
  lValue = 'yes',
  rValue = 'no',
  disableRipple = false,
  selected,
  handleSelection,
  question
}) {
  return (
    <Box display="flex" width="100%">
      <ToggleButtonGroup
        disabled={disabled}
        value={selected}
        exclusive
        // onChange={(event, newSelection) => {
        //   handleSelection(event, newSelection);
        // }}
        onChange={(e) => {
          const newValue = e.target.value === question.questionAns ? '' : e.target.value;
          handleSelection(e, newValue);
          // handleAnswer(newValue, sectionIndex, subSectionIndex, questionIndex);
        }}
        fullWidth
      >
        <ToggleButton size="small" value={lValue} style={{ flex: 1, justifyContent: 'flex-start' }}>
          <Box display="flex" alignItems="center">
            <Radio
              checked={selected === lValue}
              value={lValue}
              color="primary"
              size="small"
              disabled={disabled}
              disableRipple={disableRipple}
            />
            <Typography variant="button">{leftText}</Typography>
          </Box>
        </ToggleButton>

        <ToggleButton size="small" value={rValue} style={{ flex: 1, justifyContent: 'flex-start' }}>
          <Box display="flex" alignItems="center">
            <Radio
              checked={selected === rValue}
              value={rValue}
              disabled={disabled}
              color="primary"
              size="small"
              disableRipple={disableRipple}
            />
            <Typography variant="button">{rightText}</Typography>
          </Box>
        </ToggleButton>
      </ToggleButtonGroup>
    </Box>
  );
}
