import * as React from 'react';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export const statusColor = (row) => {
  let color = '';
  let bgColor = '';
  let statusType = row?.entry_status;
  if (row?.entry_status === 'Draft') {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
    statusType = row?.entry_status;
  } else if (row?.entry_status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
    statusType = row?.entry_status;
  }

  return { color, bgColor, statusType };
};

export default function StatusChip({ row }) {
  return (
    <Stack
      direction="row"
      spacing={1}
      sx={{
        '.MuiChip-root': {
          color: statusColor(row)?.color,
          backgroundColor: statusColor(row)?.bgColor,
          fontWeight: 600,
          borderRadius: '0.3125rem',
          height: '1.5625rem',
          '.MuiChip-label': {
            paddingLeft: '0.4375rem',
            paddingRight: '0.4375rem',
          },
        },
      }}
    >
      <Chip label={statusColor(row)?.statusType} />
    </Stack>
  );
}
