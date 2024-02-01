import React from 'react';
import { Tooltip } from '@mui/material';

const MuiToolTip = (props) => {
  const { title } = props;
  return (
    <Tooltip {...props} title={title == null ? '' : title}>
      <span>{title || ''}</span>
    </Tooltip>
  );
};

export default MuiToolTip;
