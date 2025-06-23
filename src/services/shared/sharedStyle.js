import {
  Accordion,
  Avatar,
  Box,
  Container,
  Dialog,
  FormControl,
  Grid,
  Icon,
  IconButton,
  Menu,
  OutlinedInput,
  Stack,
  TableContainer,
  ToggleButton,
  ToggleButtonGroup,
  Typography,
} from '@mui/material';
import SystemUpdateAltIcon from '@mui/icons-material/SystemUpdateAlt';
import { alpha, styled } from '@mui/material/styles';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Link } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { Timeline, timelineItemClasses } from '@mui/lab';
import Tooltip, { tooltipClasses } from '@mui/material/Tooltip';
import DatePicker from 'react-datepicker';

// simple
export const SvgIconStyle = {
  fontSize: '20px',
  fill: (theme) => theme.palette.primary.main,
  cursor: 'pointer',
  margin: '0 10px',
  '&:hover': {
    fill: (theme) => theme.palette.primary.main,
  },
};

export const connectionListStyle = {
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  span: {
    fontSize: '1rem',
    fontWeight: 'bold',
    marginRight: '5px',
  },
  a: {
    ':hover': {
      textDecoration: 'underline',
    },
  },
  '.unlinkStyle': {
    cursor: 'pointer',
    ':hover': {
      textDecoration: 'underline',
    },
  },
};

// styled

export const MainContainer = styled(Container)(() => ({
  margin: '.7rem 2rem',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
}));

export const ExpandBtn = styled(IconButton)(({ theme }) => ({
  color: theme.palette.grey[300],
  backgroundColor: `${theme.palette.primary.main} !important`,
  borderRadius: '5px',
  // padding: '10px',
}));

// export const DashBoardStyledTxt = styled(Box)(({ theme }) => ({
//   display: 'flex',
//   justifyContent: 'flex-start',
//   alignItems: 'center',
//   color: '#7f7f7f',
//   marginBottom: '1rem',
//   fontSize: '1.1rem !important',
//   '.MuiSvgIcon-root': {
//     marginRight: '10px',
//     fontSize: '1.3rem',
//   },
// }));

export const UlDot = styled(Box)(({ width, height }) => ({
  display: 'inline-block',
  width: width || '4px',
  height: height || '4px',
  borderRadius: '50%',
  margin: '0 5px',
  backgroundColor: '#000',
}));

export const ViewPageGrid = styled(Grid)(({ theme }) => ({
  // boxShadow: "0 0 10px rgba(0, 0, 0, 0.16)",
  // marginTop: '2rem',
  // marginBottom: '2rem',
  // padding: '12px',
  // borderRadius: '5px',
}));

export const Wrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
}));

export const TitleWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  marginTop: '5px',
  marginBottom: '5px',
  width: '100%',
}));

export const HeadTitle = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-start',
  alignItems: 'center',
  fontSize: { xs: '12px', lg: '16px' },
  fontWeight: '600',
  textTransform: 'capitalize',
  width: '100%',
  // backgroundColor: theme.palette.grey[300],
  paddingLeft: '0',
  color: theme.palette.primary.main,
  borderRadius: '5px',
  // height: "2.6rem",
}));

export const SubTitleBox = styled(Grid)(({ theme }) => ({
  marginTop: '5px',
  marginBottom: '5px',
}));

export const SubTitle = styled(Typography)(({ theme }) => ({
  fontSize: '14px',
  fontWeight: '500',
  // marginBottom: '4px',
  textTransform: 'capitalize',
  // color: theme.palette.primary.main,
  span: {
    color: theme.palette.primary.main,
  },
}));

export const TitleValue = styled(Typography)(({ theme }) => ({
  fontSize: '16px',
  color: theme.palette.grey,
  overflowWrap: 'break-word !important',
  // textTransform: "capitalize",
}));

export const ViewLogo = styled(Avatar)(({ theme }) => ({
  // border: `2px solid ${theme.palette.grey}`,
  borderRadius: '0',
  marginTop: '2rem',
  margin: '2rem auto',

  [theme.breakpoints.up('xs')]: {
    width: '100%',
    height: '50%',
  },
  [theme.breakpoints.up('md')]: {
    width: '50%',
    height: '40%',
  },
  [theme.breakpoints.up('lg')]: {
    width: '60%',
    height: '60%',
  },
}));

export const UpdateIcon = styled(SystemUpdateAltIcon)(({ theme }) => ({
  fontSize: '20px',
  fill: theme.palette.primary.main,
  cursor: 'pointer',
  margin: '0 10px',
  '&:hover': {
    fill: theme.palette.primary.main,
  },
}));

export const ErrorText = styled(Typography)(({ theme }) => ({
  color: theme.palette.error.main,
  fontSize: '12px',
}));

export const ToggleGroup = styled(ToggleButtonGroup)(({ theme }) => ({
  // backgroundColor: theme.palette.grey[300],
  border: `2px solid ${theme.palette.common.white}`,
  borderRadius: '5px !important',
  marginBottom: '.5rem',
  '& .MuiToggleButton-root': {
    display: 'block',
    height: '35px',
    fontSize: '13px',
    background: theme.palette.grey[300],
    color: theme.palette.grey,
    width: '8rem',
    padding: '0',
    margin: '0 .3rem',
    borderRadius: '5px !important',
    border: 'none!important',
    textTransform: 'capitalize',
    // "&:hover": {
    //   background: theme.palette.grey[300],
    //   color: theme.palette.grey,
    // },
  },
  '& .MuiToggleButton-root.Mui-selected': {
    background: theme.palette.common.white,
    color: theme.palette.primary.main,
    border: '1px solid #FF706F !important',
    '&:hover': {
      background: theme.palette.common.white,
      color: theme.palette.primary.main,
    },
  },
}));

export const StyledIcon = styled(Icon)(({ theme }) => ({
  fontSize: '20px',
  fill: theme.palette.primary.main,
  cursor: 'pointer',
  margin: '0 10px',
  '&:hover': {
    fill: theme.palette.primary.main,
  },
}));

export const BtnWrapper = styled(Grid)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'flex-end',
}));

export const MoreIcon = styled(MoreVertIcon)(({ theme }) => ({
  // background: theme.palette.grey[300],
  // fill: `${theme.palette.grey} !important`,
  // border: `1px solid ${theme.palette.grey}`,
  // borderRadius: "5px",
  // margin: "0 .5rem !important",
  // width: "1.8rem",
  // height: "2.5rem",
}));

export const CustomDialog = styled(Dialog)(({ theme, width, height, top }) => ({
  '& .MuiDialog-container': {
    [theme.breakpoints.up('xs')]: {
      width: '100% !important',
    },
    [theme.breakpoints.up('md')]: {
      width: '70% !important',
    },
    [theme.breakpoints.up('xl')]: {
      width: `${width || 50}% !important`,
    },

    height: `${height || 100}% !important`,
    float: 'right !important',
  },
  '& .MuiDialog-paper': {
    top: `${top || 0}% !important`,
    borderRadius: '5px',
    // right: "0.8rem",
  },
  '& .customDialogTitle': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    textTransform: 'uppercase',
    height: '50px',
    backgroundColor: theme.palette.primary,
    fontWeight: 'bold',
    color: theme.palette.primary,
    paddingLeft: '5px',
    paddingRight: '10px',
  },
}));

export const TableWrapper = styled(TableContainer)(({ theme }) => ({
  boxShadow: 'none',
  '.MuiTableContainer-root': {
    borderRadius: '10px 10px 0 0',
  },
  '.MuiTableHead-root': {
    backgroundColor: 'rgb(244, 246, 248)',
    borderRadius: '10px 10px 0 0',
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

  // boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  // '& .MuiTableCell-root': {
  //   borderColor: '#f1f1f1',
  //   height: '2.5rem',
  //   padding: '4px 16px',
  //   fontSize: { xs: '12px', xl: '15px' },
  // },
  // '& .MuiTableCell-head': {
  //   backgroundColor: 'rgb(244, 246, 248)',
  //   color: theme.palette.common.black,
  //   padding: '5px 16px !important',
  //   borderBottom: 'none !important',
  //   borderColor: '#fff',
  //   fontSize: { xs: '12px', xl: '15px' },
  //   textTransform: 'Capitalize',
  // },
  // '& .MuiTableBody-root': {
  //   fontSize: '15px',
  //   fontSize: { xs: '12px', xl: '15px' },
  // },
  // '& .MuiTableRow-root': {
  //   '&:nth-of-type(even)': {
  //     backgroundColor: '#fff',
  //   },
  // },
}));

export const ImportBoxStyle = styled(Box)(({ theme }) => ({
  border: '2px dashed #d7d7d7',
  height: '10rem',
  backgroundColor: '#f4f4f4',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  cursor: 'pointer',
  '& .innerBox': {
    textAlign: 'center',
  },
  '& .dropText': {
    width: '9rem',
    fontSize: '14px',
  },
  '& .spanStyle': {
    color: 'orange',
    fontSize: '14px',
  },
}));

export const BackLink = styled(Link)(({ theme }) => ({
  display: 'flex',
  // justifyContent: "center",
  alignItems: 'center',
  // marginLeft: "-11px",
  // marginRight: "7px",
  // background: "#1565c0",
  // color: "white",
  color: theme.palette.primary.main,
  '& :hover': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.common.white,
  },
  // borderRadius: "5px 0 0 5px",
  '& .MuiSvgIcon-root': {
    fontSize: '20px',
    borderRadius: '2px',
    height: '20px',
    width: '20px',
    marginRight: '5px',
  },
}));

export const bull = (
  <Box
    component="span"
    sx={{
      display: 'inline-block',
      width: '4px',
      height: '4px',
      borderRadius: '50%',
      backgroundColor: (t) => t.palette.primary.main,
    }}
  ></Box>
);

export const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '100px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};

export const CollapseStyle = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  padding: '2px 5px',
  borderRadius: '2px',
  marginTop: '1px',

  '.title': {
    color: theme.palette.primary.main,
    fontSize: '14px',
  },
  '.content': {
    fontSize: '14px',
    width: '50%',
  },
}));

export const boxWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '24px',
};

export const boxWrapperDasboard = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  marginTop: '24px',
};

export const StyledMenu = styled((props) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: 'bottom',
      horizontal: 'right',
    }}
    transformOrigin={{
      vertical: 'top',
      horizontal: 'right',
    }}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiPaper-root': {
    borderRadius: 6,
    marginTop: theme.spacing(1),
    minWidth: 130,
    color: theme.palette.mode === 'light' ? 'rgb(55, 65, 81)' : theme.palette.grey[300],
    boxShadow:
      'rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px',
    '& .MuiMenu-list': {
      padding: '4px 0',
    },
    '& .MuiMenuItem-root': {
      '& .MuiSvgIcon-root': {
        fontSize: 18,
        color: theme.palette.text.secondary,
        marginRight: theme.spacing(1.5),
      },
      '&:active': {
        backgroundColor: alpha(theme.palette.primary.main, theme.palette.action.selectedOpacity),
      },
    },
  },
}));

export const backIconStyle = {
  display: 'flex',
  alignItems: 'center',
  color: (t) => t.palette.primary.main,
  '& :hover': {
    backgroundColor: (t) => t.palette.primary.main,
    color: (t) => t.palette.common.white,
  },
  // borderRadius: "5px 0 0 5px",
  '& .MuiSvgIcon-root': {
    fontSize: '20px',
    borderRadius: '2px',
    height: '20px',
    width: '20px',
    marginRight: '5px',
  },
};

// export const  = {
//   width: '100%',
//   '.MuiOutlinedInput-root': {
//     paddingRight: '0px',
//   },

//   fieldset: {
//     border: 'none',
//   },
//   ':hover': {
//     fieldset: {
//       border: 'sdf',
//     },
//   },
// };

export const tableInputStyle = {
  width: '100%',
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },

  fieldset: {
    border: 'none',
  },
};
export const MenuItemStyle = {
  minWidth: '6.25rem',
  color: 'red',
};

export const TableInputWrapper = styled(Box)(({ isStyle, theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '-webkit-fill-available',
  height: '100%',
  // backgroundColor: isStyle ? '#f3f3f3' : '',
  marginLeft: '-1rem',
  marginRight: '-1rem',
  '&:focus': {
    border: '.3px solid #c5c5c5',
    // border: isStyle ? '' : '.3px solid #c5c5c5',
  },
  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },
  '.MuiAutocomplete-root': {
    width: '100%',
    minWidth: '5rem',
  },
  input: {
    width: '100%',
    height: '100%',
    border: 'none',
    outline: 'none',
  },

  fieldset: {
    border: 'none',
  },
  '.discDropDown': {
    '.MuiOutlinedInput-notchedOutline': {
      borderRadius: '0 4px 4px 0 !important',
    },
    '.MuiOutlinedInput-input.Mui-disabled': {
      backgroundColor: isStyle ? '#eeeeee' : '',
    },
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: '#eeeeee',
    height: '100%',
    minWidth: '5rem',
  },
}));
export const InputDiscount = styled(Box)(({ isStyle, theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '100%',
  backgroundColor: isStyle ? '#f3f3f3' : '',
  border: '1px solid #c5c5c5',
  borderRadius: '8px',
  // paddingLeft: '1rem',
  // paddingRight: '1rem',

  '.MuiOutlinedInput-root': {
    paddingRight: '0px',
  },
  '.MuiAutocomplete-root': {
    width: '100%',
  },
  // input: {
  //   width: '100%',
  //   height: '100%',
  //   border: 'none',
  //   outline: 'none',
  // },

  fieldset: {
    border: 'none',
  },
  '.discDropDown': {
    '.MuiOutlinedInput-notchedOutline': {
      borderRadius: '0 4px 4px 0 !important',
    },
    background: '#eeeeee',
    height: '100%',
    display: 'flex',
    justifycontent: 'center',
    alignItems: 'center',
    minWidth: '5rem',
  },
}));

export const InputWithDropDownWrapper = styled(Box)(({ isStyle, theme }) => ({
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  width: '100%',
  height: '100%',
  backgroundColor: isStyle ? '#f3f3f3' : '',
  fieldset: {
    borderRadius: '4px 0 0 4px !important',
  },
  '.discDropDown': {
    borderRadius: '4px !important',
    background: '#eeeeee',
    height: '100%',
    display: 'flex',
    justifycontent: 'center',
    alignItems: 'center',
    minWidth: '5rem',
    '.MuiFormControl-root': {
      borderRadius: '0 4px 4px 0 !important',
      backgroundColor: '#f3f3f3',
    },
    '.MuiOutlinedInput-notchedOutline': {
      borderRadius: '0 4px 4px 0 !important',
      borderLeft: 'none',
    },
  },
}));

export const AccordionStyle = styled(Accordion)(({ theme }) => ({
  boxShadow: '0px 0px 2px rgba(25, 39, 52, .05), 0px 0px 2px rgba(25, 39, 52, .1) !important',
  // border: `1px solid ${theme.palette.grey[300]}`,
  //'0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)'
  //1px solid #f2f2f2
}));

export const StyledTimeLine = styled(Timeline)(({ theme }) => ({
  [`& .${timelineItemClasses.root}:before`]: {
    flex: 0,
    padding: 0,
  },
  '.MuiTimelineItem-root': {
    minHeight: '35px',
  },
  '.MuiTimelineContent-root': {
    fontSize: '13px',
    paddingLeft: '13px',
    paddingTop: '0',
    paddingBottom: '0',
    marginTop: '-4px',
    marginBottom: '10px',
    color: theme?.palette.grey[600],
    // color: '#909090',
    b: {
      fontWeight: '500 !important',
    },
  },
  '.MuiTimelineDot-root': {
    marginTop: '0',
    marginBottom: '0',
    backgroundColor: theme.palette.grey[500],
    borderColor: theme.palette.grey[300],
    padding: '3px',
  },
}));

export const StyledActivityComment = styled(Stack)(({ theme }) => ({
  marginLeft: '1rem',
  marginTop: '5px',
  marginBottom: '5px',
  width: '50%',
  color: 'rgb(17, 141, 87)',
  backgroundColor: 'rgba(34, 197, 94, 0.16)',
  borderRadius: '5px',
  padding: '5px',
}));

export const StyledDataTable = styled(DataTable)`
  && {
    .rdt_Table {
      border: 0.5px solid #eee;
      border-radius: 5px;
    }
    .gUHoGv {
      border-radius: 5px;
    }
    .cTsUPQ {
      border-radius: 5px;
    }
    .bSqufN {
      border-radius: 5px;
    }
    .dCdWgW {
      border-bottom: 0.5px solid #eee;
    }

    .rdt_TableHeader {
      // border: 0.5px solid #eee;
      // background-color: #f4f6f8;
      // font-size: 14px;
      // fontweight: 600;
      // color: #000;
    }

    // .rdt_TableCol {
    //   padding: 0px;
    // }

    .rdt_TableHeadRow {
      border-bottom: 0.5px solid #eee;
      border-radius: 5px 5px 0 0;
      background-color: #f4f6f8;
      font-size: 14px;
      font-weight: 600;
      color: #000;
      .rdt_TableHeadRow {
        border-bottom: 0.5px solid #eee;
        border-radius: 5px 5px 0 0;
        background-color: #f4f6f8;
        font-size: 14px;
        font-weight: 600;
        color: #000;
      }
    }

    .rdt_TableRow {
      // border-left: 1px solid #eee;
      border-bottom: 0.5px solid #eee;
    }

    .rdt_TableCell {
      // text-align: center;
      border-right: 0.5px solid #eee;
      // padding: 0px;
    }
    // .rdt_TableCell div {
    //   padding-left: 16px;
    //   padding-right: 16px;
    // }

    .rdt_TableRow:last-child .rdt_TableCell {
      border-bottom: none;
      // border-right: none;
    }

    .rdt_TableRow:last-child {
      border-bottom: none;
      border-radius: 0 0 5px 5px;
    }
  }
`;
export const StyledDataTableNoHeader = styled(DataTable)`
  && {
    .rdt_Table {
      border: 0.5px solid #eee;
      border-radius: 5px;
    }
    .gUHoGv {
      border-radius: 5px;
    }
    .cTsUPQ {
      border-radius: 5px;
    }
    .bSqufN {
      border-radius: 5px;
    }
    .dCdWgW {
      border-bottom: 0.5px solid #eee;
    }

    .rdt_TableHeader {
      // border: 0.5px solid #eee;
      // background-color: #f4f6f8;
      // font-size: 14px;
      // fontweight: 600;
      // color: #000;
    }

    // .rdt_TableCol {
    //   padding: 0px;
    // }

    .rdt_TableHeadRow {
      border-bottom: 0.5px solid #eee;
      border-radius: 5px 5px 0 0;
      background-color: #f4f6f8;
      font-size: 14px;
      font-weight: 600;
      color: #000;
      display: none;
    }

    .rdt_TableRow {
      // border-left: 1px solid #eee;
      border-bottom: 0.5px solid #eee;
    }

    .rdt_TableCell {
      // text-align: center;
      border-right: 0.5px solid #eee;
      // padding: 0px;
    }
    // .rdt_TableCell div {
    //   padding-left: 16px;
    //   padding-right: 16px;
    // }

    .rdt_TableRow:last-child .rdt_TableCell {
      border-bottom: none;
      // border-right: none;
    }

    .rdt_TableRow:last-child {
      border-bottom: none;
      border-radius: 0 0 5px 5px;
    }
  }
`;

export const tabBox = {
  borderBottom: 1,
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  borderColor: 'divider',
  '& .MuiTab-root': {
    textTransform: 'capitalize',
  },
};

export const HtmlTooltip = styled(({ className, ...props }) => <Tooltip {...props} classes={{ popper: className }} />)(
  ({ theme }) => ({
    [`& .${tooltipClasses.tooltip}`]: {
      backgroundColor: '#f5f5f9',
      color: 'rgba(0, 0, 0, 0.87)',
      maxWidth: 220,
      fontSize: theme.typography.pxToRem(8),
      border: '1px solid #dadde9',
    },
  })
);

export const dataTableStyle = {
  header: {
    style: {
      display: 'block',
      overflow: 'scroll',
      paddingLeft: '0 !important',
      paddingRight: '0 !important',
      paddingBottom: '10px !important',
    },
  },
  headRow: {
    style: {
      borderTopStyle: 'solid',
      borderTopWidth: '0px',
      borderColor: '#fff',
      backgroundColor: '#F4F6F8',
      color: '#000',
      minHeight: '52px',
      borderRadius: '10px 10px 0 0',
      fontWeight: '600',
      fontSize: '14px',
    },
    denseStyle: {
      minHeight: '32px',
    },
  },
  ctbQuB: {
    borderRadius: '5px',
  },
};

export const QuillStyledWrapper = styled(Box)`
  .ql-toolbar {
    background-color: #f4f6f8 !important;
    padding-top: 2px;
    padding-bottom: 2px;
    border-bottom: none;
    border-top-left-radius: 5px;
    border-top-right-radius: 5px;
  }
  .quill {
    transition: box-shadow 0.3s ease;
    border: 1px dashed #cccccc;
    border-radius: 5px;
  }
  .ql-container.ql-snow {
    border-bottom-left-radius: 5px;
    border-bottom-right-radius: 5px;
    border: none;
  }

  & .quill:focus-within {
    box-shadow: 0 0 0 2px rgba(79, 182, 187, 0.5);
    border-color: #4fb6bb;
  }
  .ql-container,
  .ql-editor {
    min-height: auto !important;
  }
`;

export const ThemedDatePicker = styled(DatePicker)(({ theme }) => ({
  '& .react-datepicker': {
    fontFamily: theme.typography.fontFamily,
    border: `1px solid ${theme.palette.divider}`,
    backgroundColor: theme.palette.background.paper,
    color: theme.palette.text.primary,
  },
  '& .react-datepicker__header': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },
  '& .react-datepicker__current-month, .react-datepicker-time__header, .react-datepicker-year-header': {
    color: theme.palette.primary.contrastText,
  },
  '& .react-datepicker__day--selected, .react-datepicker__day--keyboard-selected': {
    backgroundColor: theme.palette.primary.main,
    color: theme.palette.primary.contrastText,
  },
  '& .react-datepicker__day:hover': {
    backgroundColor: theme.palette.primary.light,
  },
}));
