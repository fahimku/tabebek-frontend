import * as React from 'react';
import Chip from '@mui/material/Chip';
import Stack from '@mui/material/Stack';

export const statusColor = (row) => {
  var color = '';
  var bgColor = '';
  var statusType = row?.invoice_status;
  if (row?.invoice_status === 'Approved') {
    statusType = row?.paid_status || 'Overdue';
    if (row?.paid_status === 'Unpaid') {
      color = 'rgb(183 0 0)'; //yellow
      bgColor = 'rgb(255 101 0 / 16%)';
    } else if (row?.paid_status === 'Partially Paid') {
      color = 'rgb(183, 110, 0)';
      bgColor = 'rgba(255, 171, 0, 0.16)';
    } else if (row?.paid_status === 'Paid') {
      color = 'rgb(17, 141, 87)';
      bgColor = 'rgba(34, 197, 94, 0.16)';
    } else {
      //Overdue
      color = 'rgb(183, 29, 24)';
      bgColor = 'rgba(255, 86, 48, 0.16)'; //red
    }
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
    statusType = row?.invoice_status;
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
          borderRadius: '5px',
          height: '25px',
          '.MuiChip-label': {
            paddingLeft: '7px',
            paddingRight: '7px',
          },
        },
      }}
    >
      <Chip label={statusColor(row)?.statusType} />
    </Stack>
  );
}

// import * as React from 'react';
// import Chip from '@mui/material/Chip';
// import Stack from '@mui/material/Stack';

// export const statusColor = (row) => {
//   const netAmt = row?.cash_invoice_information?.net_amount;
//   const receiptAmt = row?.cash_invoice_information?.receipt_amount;
//   const creditApplied = row?.cash_invoice_information?.credit_applied;
//   const total = receiptAmt + creditApplied;
//   var color = '';
//   var bgColor = '';
//   var statusType = row?.invoice_status;
//   switch (row?.invoice_status) {
//     case 'Approved':
//       if (total === 0) {
//         statusType = 'Unpaid';
//         color = 'rgb(183, 110, 0)'; //yellow
//         bgColor = 'rgba(255, 171, 0, 0.16)';
//       } else if (total > 0 && total < netAmt) {
//         statusType = 'Partially Paid';
//         color = 'rgb(183, 110, 0)';
//         bgColor = 'rgba(255, 171, 0, 0.16)';
//       } else if (total === netAmt) {
//         statusType = 'Paid';
//         color = 'rgb(17, 141, 87)';
//         bgColor = 'rgba(34, 197, 94, 0.16)';
//       }
//       break;
//     case 'Overdue':
//       color = 'rgb(183, 29, 24)';
//       bgColor = 'rgba(255, 86, 48, 0.16)'; //red
//       statusType = row?.invoice_status;
//       break;
//     default:
//       color = 'rgb(99, 115, 129)';
//       bgColor = 'rgba(145, 158, 171, 0.16)'; //gray
//       statusType = row?.invoice_status;
//   }

//   return { color, bgColor, statusType };
// };

// export default function StatusChip({ row }) {
//   return (
//     <Stack
//       direction="row"
//       spacing={1}
//       sx={{
//         '.MuiChip-root': {
//           color: statusColor(row)?.color,
//           backgroundColor: statusColor(row)?.bgColor,
//           fontWeight: 600,
//           borderRadius: '5px',
//           height: '25px',
//           '.MuiChip-label': {
//             paddingLeft: '7px',
//             paddingRight: '7px',
//           },
//         },
//       }}
//     >
//       <Chip label={statusColor(row)?.statusType} />
//     </Stack>
//   );
// }
