import React from 'react';
import { Chip, Stack } from '@mui/material';
import PropTypes from 'prop-types';

const MuiChip = (props) => {
  const { label, color, bgColor } = props;
  return (
    <>
      <Stack
        direction="row"
        spacing={1}
        sx={{
          '.MuiChip-root': {
            color: color,
            backgroundColor: bgColor,
            fontWeight: 600,
            fontSize: '12px',
            borderRadius: '5px',
            height: '24px',
            '.MuiChip-label': {
              padding: '3px 10px',
            },
          },
        }}
      >
        <Chip label={label} />
      </Stack>
    </>
  );
};

export default MuiChip;

MuiChip.propTypes = {
  label: PropTypes.string,
  color: PropTypes.string,
  bgColor: PropTypes.string,
};

MuiChip.defaultProps = {
  color: '',
  label: '',
  bgColor: '""',
};
