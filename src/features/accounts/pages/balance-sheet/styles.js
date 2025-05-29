export const balanceSheetTableStyle = {
  boxShadow: 'none',
  '& td': {
    whiteSpace: 'nowrap',
  },
  '.MuiTableContainer-root': {
    borderRadius: '10px 10px 0 0 !important',
  },
  '.MuiTableHead-root': {
    backgroundColor: 'rgb(244, 246, 248)',
    border: '1px solid rgb(244, 246, 248)',
    borderRadius: '0.625rem',
    height: '52px',
    '& .MuiTableCell-head': {
      boxShadow: 'none',
      borderBottomLeftRadius: '0',
      borderBottomRightRadius: '0',
      backgroundColor: 'rgba(244, 246, 248, 0)',
      color: (t) => t.palette.common.black,
      fontWeight: 'bold',
      padding: '5px 16px !important',
      borderBottom: 'none !important',
      borderColor: '#fff',
      fontSize: '14px',
      textTransform: 'Capitalize',
    },
  },

  '& .MuiTableBody-root': {
    fontSize: '13px',
    '& .MuiTableRow-root': {
      transition: 'all 0.2s ease-in-out',
      height: '48px',
      cursor: 'pointer',
    },
    '& .MuiTableCell-root': {
      borderColor: '#f1f1f1',
      // borderColor: '#fff',
      padding: '4px 16px',
      fontSize: '13px',
    },
  },
};
