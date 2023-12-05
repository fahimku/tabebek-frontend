import theme from '../../theme';

const { tableColor, gray, common, action, primary, btnColor } = theme.palette;

const gridStyle = {
  paddingTop: {
    // xs: "30px !important",
  },
};

const logoDiv = {
  // display: "flex",
  alignItems: 'center',
  justifyContent: 'space-evenly',
  flexWrap: 'wrap',
  marginTop: '1.5rem',
  padding: '20px',
  backgroundColor: tableColor.light,

  '& .cropWrapper': {
    position: 'relative',
    width: '15rem',
    height: '15rem',
    border: '1px solid gray',
    marginBottom: '1.5rem',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
};

const imgViewDiv = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  overflow: 'hidden',
  margin: 'auto',
  width: '500px',
  height: '500px',
};

const customInput = {
  '& .MuiOutlinedInput-root': {
    fontSize: '15px',
  },
  '& .MuiOutlinedInput-input': {
    textAlign: 'left',
    padding: '9.5px 14px !important',
  },
  '& .MuiSelect-select': {
    padding: { md: '9px 14px', xl: '8.5px 14px' },
    display: 'flex',
  },
  '& .MuiOutlinedInput-notchedOutline': {
    borderColor: `${gray.contrastText} !important`,
    borderWidth: '1px !important',
  },
  '& .MuiInputLabel-root': {
    color: `#000000 !important`,
    fontSize: '16px !important',
  },
  '& .MuiFormLabel-root': {
    color: `#000000 !important`,
  },
  '& .MuiAutocomplete-inputRoot': {
    display: 'flex',
    height: '40px',
    padding: '0 !important',
  },
};

const tableCellIcons = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
};

const iconStyle = {
  fontSize: '20px',
  fill: primary.main,
  cursor: 'pointer',
  margin: '0 10px',
  '&:hover': {
    fill: btnColor.main,
  },
};

const customTable = {
  boxShadow: 'none',
  '.MuiTableContainer-root': {
    borderRadius: '10px 10px 0 0',
  },
  '.MuiTableHead-root': {
    backgroundColor: 'rgb(244, 246, 248)',
    height: '52px',
    '& .MuiTableCell-head': {
      backgroundColor: 'rgb(244, 246, 248)',
      color: theme.palette.common.black,
      fontWeight: 'bold',
      padding: '5px 16px !important',
      borderBottom: 'none !important',
      // borderColor: '#fff',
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
      // borderColor: '#fff',
      padding: '4px 16px',
      fontSize: '13px',
    },
  },
};

const titleWrapper = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginBottom: { xs: '7.5px', xl: '12.5px', xxxl: '15px' },
  padding: { xs: '7.5px 0 8px 0', xl: '12.5px 0 5px 0', xxxl: '15px 0 8px 0' },
  // background:
  //   "radial-gradient(94% 10% at 30% 106%, rgba(0, 0, 0, 0.46) 0%, rgba(0, 0, 0, 0) 85%)",
};

const title = {
  fontSize: { xs: '12px', lg: '16px' },
  fontWeight: '600',
  textTransform: 'uppercase',
  width: '50%',
};

const subTitle = {
  fontSize: { xs: '10px', md: '12px', xl: '16px' },
  fontWeight: '500',
  marginBottom: '4px',
  color: primary.main,
};

const titleValue = {
  fontSize: { xs: '10px', xl: '15px' },
  color: gray.dark,
};

const modalMain = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', lg: '80', xl: '70%' },
  bgcolor: 'background.paper',
  borderRadius: '5px',
  boxShadow: 24,
  padding: { xs: '30px', lg: '30px 50px', xl: '30px 70px' },
};

const paginationStyle = {
  display: 'flex',
  justifyContent: 'flex-end',
  alignItems: 'center',
  '& p': {
    marginBottom: '0 !important',
    textTransform: 'capitalize',
  },
};

const smallModal = {
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  width: { xs: '90%', md: '30%' },
  bgcolor: 'background.paper',
  borderRadius: '5px',
  boxShadow: 24,
  padding: '30px',
};

const tableMain = {
  boxShadow: 'none !important',
};

const cancelIconStyle = {
  position: 'absolute',
  top: '5px',
  right: '5px',
  fontSize: '25px',
  cursor: 'pointer',
  fill: primary.main,
  '&:hover': {
    fill: btnColor.main,
  },
};

export {
  gridStyle,
  logoDiv,
  imgViewDiv,
  customInput,
  titleWrapper,
  title,
  modalMain,
  tableMain,
  smallModal,
  customTable,
  tableCellIcons,
  iconStyle,
  cancelIconStyle,
  subTitle,
  titleValue,
  paginationStyle,
};
