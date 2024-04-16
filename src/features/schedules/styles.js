import { Box, Button, Chip, Drawer, Grid, TableCell, TableContainer, Typography } from '@mui/material';
import { styled } from '@mui/material/styles';

export const linerStruc =
  'repeating-linear-gradient(\n  113deg,\n   #dbdbdb,\n  #b5b5b5 0,\n  #c8c8c8 0,\n  #ffffff 3px\n)';
const drawerWidth = 280;

export const Main = styled('main', {
  shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
  flexGrow: 1,
  width: '100%',
  overflow: 'auto',
  transition: theme.transitions.create('margin', {
    easing: theme.transitions.easing.sharp,
    duration: theme.transitions.duration.leavingScreen,
  }),
  marginLeft: `-280px`,
  // width: `calc(100% - ${290}px)`,
  ...(open && {
    transition: theme.transitions.create('margin', {
      easing: theme.transitions.easing.easeOut,
      duration: theme.transitions.duration.enteringScreen,
    }),
    marginLeft: '5px',
  }),
  '& .headTitle': {
    justifyContent: 'space-between !important',
    '& .menuIconStyle': {
      fontSize: '1.5rem !important',
      marginLeft: '0 !important',
      '& :hover': {
        fill: theme.palette.gray.main,
      },
    },
  },
  '.apptHeadWrapper': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    margin: '1rem 0 5px 0',
    [theme.breakpoints.down('md')]: {
      justifyContent: 'space-between',
      flexWrap: 'wrap-reverse',
    },
  },
}));

export const AppointmentCalendarWrapper = styled(TableContainer)(({ theme }) => ({
  overflow: 'scroll',
  position: 'relative',
  boxShadow: 'none',
  // backgroundColor: `${theme.palette.gray.light} !important`,
  cursor: 'not-allowed',
  table: {
    position: 'relative',
    margin: 0,
    borderCollapse: 'separate',
    borderSpacing: 0,
    // width: "auto",
  },
  'thead th': {
    position: 'sticky',
    top: 0,
    backgroundColor: `${theme.palette.primary.main} !important`,
    // `#459cad !important`
    zIndex: '2',
    padding: '0 10px !important',
    border: `1px dotted ${theme.palette.gray.light}`,
    minWidth: '14rem',
  },

  th: {
    left: 0,
    zIndex: 1,
    backgroundColor: `#ffe69a !important`,
    border: `1px dotted ${theme.palette.gray.light}`,
    padding: '0 10px !important',
  },

  '& th:first-of-type': {
    zIndex: 3,
    padding: '0 10px !important',
    minWidth: '2rem',
  },

  'tbody td:first-of-type': {
    position: 'sticky',
    left: 0,
    zIndex: 2,
    padding: '0 10px !important',
    cursor: 'pointer',
    backgroundColor: `${theme.palette.common.white} !important`,
    width: '2rem !important',
  },

  td: {
    padding: '0 10px !important',
    border: `1px dotted ${theme.palette.gray.light}`,
    // backgroundColor: `${theme.palette.common.white} !important`,
  },
  maxHeight: '75vh !important',
  [theme.breakpoints.up('md')]: {
    // height: "30em",
  },
  [theme.breakpoints.up('lg')]: {
    // height: "45em",
  },
  [theme.breakpoints.up('xl')]: {
    // height: "60em",
  },
}));

export const AppoinCardWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  height: '2rem',
  width: '14rem',
  '& .cardSubTitle': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    width: '20px',
    height: '20px',
    background: '#98e598',
    borderRadius: '50%',
  },
}));

export const LeftWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  '& .MuiAvatar-root': {
    height: '20px',
    width: '20px',
    marginRight: '8px',
  },
  '& .cardTitle': {
    fontSize: '12px',
    marginBottom: '0 !important',
  },
}));

export const PatientCardWrapper = styled(Box)(({ status, duration, top, left, width, theme, bgColor }) => ({
  display: 'flex',
  justifyContent: 'space-between',

  borderTop: `1px solid ${status}`,
  borderRight: `1px solid ${status}`,
  borderBottom: `1px solid ${status}`,
  borderLeft: `5px solid ${status}`,
  height: `${duration + 3}px !important`,
  top: `${top}px !important`,
  left: `${left}% !important`,
  width: `${width}% !important`,

  position: 'absolute',
  // left: '0',
  zIndex: '1',
  padding: '5px 5px 5px 10px',
  overflow: 'hidden',
  background: bgColor ? bgColor : `${theme.palette.gray.lighter}`,
  borderRadius: '2px',
  // height: "80px",
  '& .greenIcons': {
    fill: `#49d364 !important`,
    width: '14px',
    height: '20px',
    fontSize: '1.3rem',
  },
}));

export const PatientCardLeftSide = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'flex-start',
  img: {
    margin: '0 2px',
  },
  '& .MuiAvatar-root': {
    width: '28px',
    height: '28px',
    marginRight: '8px',
  },
  '& .cardTitle': {
    fontSize: '14px',
  },
  '& .cardSubTitle': {
    fontSize: '12px',
  },
  '& .companyName': {
    marginTop: '1rem',
    fontSize: '12px',
  },
}));

export const DateGrid = styled(Grid)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  [theme.breakpoints.down('md')]: {
    justifyContent: 'space-between',
    margin: '10px 0',
  },
  '& .arrowWrapper': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: `1px solid ${theme.palette.gray.light}`,
    borderRadius: '3px',
    cursor: 'pointer',
    height: '2rem',
    fontSize: '14px',
    width: '2.5rem',
    '& .MuiSvgIcon-root': {
      width: '12px',
    },
  },
  '& .today': {
    width: '4rem',
  },
  '& .dateBox': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    margin: '0 3px',
    input: {
      border: 'none',
      width: '4.35rem',
      outline: 'none',
    },
  },
}));

export const ApptCalendarToolBarView = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  [theme.breakpoints.down('md')]: {
    justifyContent: 'space-between',
    margin: '10px 0',
  },
  '& .arrowWrapper': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: `1px solid ${theme.palette.gray.light}`,
    borderRadius: '3px',
    cursor: 'pointer',
    height: '2rem',
    fontSize: '14px',
    width: '2.5rem',
    '& .MuiSvgIcon-root': {
      width: '12px',
    },
  },
  '& .today': {
    width: '4rem',
  },
  '& .dateBox': {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-evenly',
    margin: '0 3px',
    input: {
      border: 'none',
      width: '4.35rem',
      outline: 'none',
    },
  },
}));

export const spClasStyle = {
  '& label': {
    fontSize: '14px !important',
  },
  '& .MuiOutlinedInput-root': {
    height: '2rem',
    fontSize: '14px',
  },
};

export const SideBarDrawer = styled(Drawer)(({ theme }) => ({
  // width: drawerWidth,
  flexShrink: 0,
  '& .MuiDrawer-paper': {
    width: drawerWidth,
    // marginLeft: `calc(${drawerWidth}px- ${240}px)`,
    boxSizing: 'border-box',
    transition: 'none !important',
    backgroundColor: theme.palette.gray.light,
    border: 'none',
    borderRadius: '5px',
    position: 'inherit',
  },
  '& .searchBox': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderRadius: theme.shape.borderRadius,
    backgroundColor: theme.palette.common.white,
    '&:hover': {
      backgroundColor: theme.palette.common.white,
    },
    width: '100%',
    '& .inputBaseStyle': {
      color: 'inherit',
      width: '100%',
      '& .MuiInputBase-input': {
        width: '100%',
        padding: theme.spacing(1, 1, 1, 0),
        fontSize: '12px',
        paddingLeft: `calc(.3em + ${theme.spacing(1)})`,
        transition: theme.transitions.create('width'),
      },
    },
  },
  '& .upperWrapper': {
    padding: '5px',
    width: '100%',
    height: '75vh',
    overflowY: 'auto',
    '& .MuiToggleButtonGroup-root': {
      border: `2px solid ${theme.palette.common.white} !important`,
      '& .togglerBtns': {
        display: 'block',
        height: '2rem !important',
        margin: '.3rem !important',
        fontSize: '10px !important',
      },
    },
  },
  '& .lowerWrapper': {
    margin: '0 auto 3rem auto',
    width: '91%',
    overflowY: 'scroll',
  },
}));

export const PatientWrapper = styled(Box)(({ theme }) => ({
  // boxShadow:
  //   " -4px -4px 4px rgba(255, 255, 255, 0.5), 4px 4px 4px rgba(208, 210, 213, 0.75)",
  borderRadius: '5px',
  width: '100%',
  backgroundColor: theme.palette.common.white,
  marginBottom: '5px',
  padding: '10px',

  '& .upperSide': {
    position: 'relative',
    display: 'flex',
    '& .cardImg': {
      width: '40px',
      height: '40px',
      border: `1px solid ${theme.palette.gray.light}`,
      '& .MuiAvatar-img': {
        width: 'auto !important',
        height: '60%',
      },
    },
    '& .moreIcon': {
      position: 'absolute',
      top: '0',
      right: '0',
      fontSize: '18px',
    },
    '& .detail': {
      marginLeft: '1rem',
    },
    '& .number': {
      fontSize: '10px',
      textAlign: 'center',
      // color: theme.palette.btnColor.main,
    },
    '& .dueBalance': {
      fontSize: '10px',
      textAlign: 'center',
      color: theme.palette.btnColor.main,
    },
    '& .title': {
      fontSize: '12px',
      fontWeight: 'bold',
    },
    '& .subTitle': {
      display: 'flex',
      fontSize: '12px',
      color: theme.palette.gray.main,
      marginBottom: '5px',
      '& .verticalHr': {
        height: '12px',
        margin: '3px 5px',
      },
    },
    '& .secureDiv': {
      display: 'flex',
      alignItems: 'center',
      '& .MuiSvgIcon-root': {
        fill: theme.palette.green.dark,
        fontSize: '1rem',
        marginRight: '5px',
      },
      '& .cardChip': {
        color: theme.palette.chip.main,
        backgroundColor: theme.palette.chip.light,
        borderRadius: '0 5px 0 5px',
        fontSize: '10px',
        height: '20px',
        '& .MuiChip-label': {
          paddingLeft: '5px !important',
          paddingRight: '5px !important',
        },
      },
      '& .greenIcons': {
        fill: `${theme.palette.green.dark} !important`,
        width: '16px',
        height: '18px',
        margin: '0 .5rem 0 0 !important',
      },
    },
  },
  '& .lowerSide': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: '.5rem',
    '& .docName': {
      fontSize: '10px',
      textTransform: 'capitalize',
    },
    '& .MuiPaper': {
      left: '148px !important',
    },
    '& .MuiMenu-list': {
      width: '7rem',
    },
    '& .MuiButton-root': {},
  },
}));

export const StyledButton = styled(Button)(({ theme }) => ({
  fontSize: '12px',
  width: '8rem',
  height: '40px',
  marginRight: '10px',
}));

export const BalanceText = styled(Typography)(({ theme }) => ({
  fontSize: '14px',
  marginLeft: '10px',
  fontSize: '12px',
  textTransform: 'capitalize',
  span: {
    color: theme.palette.btnColor.main,
  },
}));

export const CreateInvoiceChip = styled(Chip)(({ theme }) => ({
  borderRadius: '3px',
  height: '20px',
  marginLeft: '-5px',
  cursor: 'pointer',
  backgroundColor: theme.palette.btnColor.light,
  span: {
    paddingLeft: '5px',
    paddingRight: '5px',
    fontSize: '12px',
    textTransform: 'uppercase',
    color: theme.palette.btnColor.main,
  },
}));

export const doctorList = {
  '& .MuiOutlinedInput-root': {
    height: '2rem',
  },
  '&  .MuiAutocomplete-input': {
    height: '1rem',
  },
  '& .MuiAutocomplete-tag': {
    height: '100%',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};

export const PatientSection = styled(Grid)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  '& .addPatient': {
    borderRadius: '5px',
    border: ' 1px solid',
    padding: '7px 8px',
    color: theme.palette.primary.main,
  },
  '& .balanceText': {
    fontSize: '14px',
    marginLeft: '10px',
    fontSize: '12px',
    textTransform: 'capitalize',
    '& .value1': {
      color: 'green',
    },
    '& .value2': {
      color: theme.palette.btnColor.main,
    },
  },
}));

export const CTimeCell = styled(TableCell)(({ theme, isBorder }) => ({
  height: `5px !important`,
  border: 'none !important',
  fontSize: isBorder ? '.876rem' : '0px',
  borderTop: isBorder ? `1px dotted ${theme.palette.gray.light} !important` : 'none !important',
  borderRight: `1px dotted ${theme.palette.gray.light} !important`,

  '.timeTypo': {
    visibility: isBorder ? 'visible' : 'hidden',
    fontSize: isBorder ? '.876rem' : '0px',
  },
}));

export const CApptCell = styled(TableCell)(({ theme, isBorder, isLine, statusCheck }) => ({
  position: 'relative',
  background: statusCheck ? '#fff' : isLine || linerStruc,
  // color: isBorder && isLine === '#b3b3b3' ? '#fff' : '',
  cursor: 'pointer',
  border: 'none !important',
  borderTop: isBorder ? `1px dotted ${theme.palette.gray.light} !important` : 'none !important',
  borderRight: `1px dotted ${theme.palette.gray.light} !important`,
}));
