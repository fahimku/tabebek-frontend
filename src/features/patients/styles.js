import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

// styled

export const MedicalApprovalwrapper = styled(Box)(({ theme }) => ({
  boxShadow: '0px 0px 5px #d7d7d7',
  padding: '1rem',
  borderRadius: '5px',
  // marginBottom: "10px",

  '& .titleWrapper': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    '& .title': {
      color: theme.palette.primary.main,
      fontWeight: 'bold',
    },
    '& a': {
      color: theme.palette.primary.main,
      fontSize: '13px',
    },
  },

  '& .ourterWrapper': {
    // height: "20rem",
    overflowY: 'scroll',
  },

  '& .listWrapper': {
    backgroundColor: theme.palette.common.white,
    // margin: '0 7px',
    // paddingLeft: '8px',
    // paddingRight: '8px',
    borderRadius: '5px',
  },
  '& .dateWrapper': {
    position: 'relative',
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    borderBottom: `1px solid ${theme.palette.gray.light}`,
  },
  '& .dateBox': {
    backgroundColor: '#40CD70',
    padding: '5px',
    width: '70px',
    height: '65px',
    borderRadius: '5px',
    textAlign: 'center',
    margin: '5px 10px 5px 0',
  },
  '& .date': {
    color: theme.palette.common.white,
    fontSize: '25px',
    fontWeight: 'bold',
  },
  '& .month': {
    color: theme.palette.common.white,
    fontSize: '10px',
  },
  '& .text1': {
    fontSize: '14px',
    fontWeight: 'bold',
    lineHeight: '14px',
    marginBottom: '2px',
  },
  '& .text2': {
    fontSize: '12px',
    lineHeight: '14px',
    color: theme.palette.gray.dark,
    marginBottom: '2px',
  },
  '& .number': {
    position: 'absolute',
    right: '0',
    top: '5px',
    fontSize: '11px',
    textAlign: 'center',
    color: theme.palette.gray.dark,
  },

  '& .insuranceCard': {
    backgroundColor: theme.palette.common.white,
    margin: '0 7px',
    padding: '8px',
    borderRadius: '5px',
  },
}));

export const PatientBasicInfo = styled(Box)(({ theme, height, justifyContent }) => ({
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  backgroundColor: theme.palette.common.white,
  overflow: 'hidden',
  // display: 'flex',
  // justifyContent: 'space-between',
  // marginBottom: "10px",
  height: height || '',
  borderRadius: '5px',
  '& .MuiAvatar-root': {
    marginRight: '10px',
    width: '24px',
    height: '24px',
  },
  '& .upperPart': {
    alignItems: 'center',
    position: 'relative',
    display: 'flex',
    justifyContent: justifyContent,
    padding: '10px',
    alignItems: 'center',
    flexWrap: 'wrap',
    cursor: 'pointer',
  },
  '& .editIcon': {
    position: 'absolute',
    top: '-10px',
    right: '-8px',
    '& .MuiSvgIcon-root': {
      width: '20px',
      height: '20px',
    },
  },
  '& .name': {
    fontSize: '16px',
  },
  '& .mrn': {
    fontSize: '12px',
  },
  '& .lowerPart': {
    display: 'flex',
    justifyContent: 'flex-start',
    alignItems: 'center',
    flexWrap: 'wrap',
    marginTop: '10px',
    '.wrapper': {
      width: { xs: '10rem', md: '20rem' },
    },
  },
}));

export const AptCard = styled(Box)(({ theme }) => ({
  // background: theme.palette.gray.light,
  padding: '5px',
  borderRadius: '5px',
  boxShadow: '0px 0px 5px #d7d7d7',
  marginBottom: '8px',

  '& .aptCard': {
    height: '3rem',
    display: 'flex',
    justifyContent: 'space-around',
    margin: '3px 0',
    padding: '10px',
    borderLeft: '5px solid rebeccapurple',
    borderRadius: '2px 0 0 2px',
    alignItems: 'center',
    backgroundColor: theme.palette.common.white,
    borderBottom: `1px solid ${theme.palette.gray.light}`,
  },

  '& .titleWrapper': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '7px',
    '& .title': {
      color: theme.palette.primary.main,
      fontWeight: 'bold',
    },
  },

  '& .ourterWrapper': {
    // height: "auto",
    // maxHeight: "20rem",
    overflowY: 'scroll',
  },

  '& .listWrapper': {
    // margin: "0 7px",
    // paddingLeft: "8px",
    // paddingRight: "8px",
    borderRadius: '5px',
  },

  '& .text1': {
    fontSize: '14px',
    fontWeight: '500',
    textTransform: 'uppercase',
  },
  '& .text2': {
    fontSize: '12px',
    color: theme.palette.gray.dark,
    marginBottom: '2px',
    textAlign: 'center',
  },

  '& .see_more': {
    textDecoration: 'underline !important',
    color: theme.palette.primary.main,
    fontSize: '13px',
  },
}));

// export const PatientBox = styled(Box)(({ theme }) => ({
//     background: theme.palette.gray.light,
//     paddingTop: "15px",
//     paddingLeft: "15px",
//     paddingBottom: "10px",
//     borderRadius: "5px",
//   }));
