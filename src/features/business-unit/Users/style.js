export const userRolePackageTableStyle = {
  boxShadow: 'none',
  '.MuiTableContainer-root': {
    borderRadius: '10px 10px 0 0',
  },
  '.MuiTableHead-root': {
    backgroundColor: 'rgb(244, 246, 248)',
    height: '52px',
    '& .MuiTableCell-head': {
      backgroundColor: 'rgb(244, 246, 248)',
      color: (t) => t.palette.common.black,
      fontWeight: 'bold',
      padding: '5px 16px !important',
      borderBottom: 'none !important',
      //   borderColor: '#fff',
      fontSize: '14px',
      textTransform: 'Capitalize',
    },
  },

  '& .MuiTableBody-root': {
    fontSize: '13px',
    '& .MuiTableRow-root': {
      height: '48px',
      cursor: 'pointer',
    },
    '& .MuiTableCell-root': {
      // borderColor: '#f1f1f1',
      //   borderColor: '#fff',
      padding: '4px 16px',
      fontSize: '13px',
    },
  },
};
