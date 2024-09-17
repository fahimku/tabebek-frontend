import { styled } from '@mui/material/styles';
import { Box } from '@mui/material';

export const DoctorPatientCard = styled(Box)(({ theme, bgcolor, color, isShadow }) => ({
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '1.5rem',
  borderRadius: '5px',
  backgroundColor: bgcolor,
  color: color,
  textTransform: 'capitalize',
  cursor: 'pointer',
  boxShadow: isShadow && '0px 0px 6px 0px #bababa',
  '& .title': {
    color: color,
    fontSize: '.8rem',
  },
  '& .number': {
    color: color,
    fontSize: '1.3rem',
    fontWeight: 'bold',
  },
}));

export const PatientImageView = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.grey[300],
  textAlign: 'center',
  paddingTop: '1rem',
  overflow: 'hidden',
  // height: "100%",
  marginBottom: '5px',
  borderRadius: '5px',
  '& .MuiAvatar-root': {
    margin: '0 auto .7rem auto',
    // width: "100px",
    // height: "100px",
  },
  '& .MuiTypography-root': {
    fontWeight: 'bold',
  },
  '& .patientid': {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontWeight: 'bold',
    width: '80%',
    height: '40px',
    backgroundColor: theme.palette.common.white,
    margin: '1.5rem auto 1rem auto',
  },
}));

export const PatientHistoryBox = styled(Box)(({ theme, height }) => ({
  // backgroundColor: theme.palette.grey[300],
  marginTop: '.6rem',
  // boxShadow: `0px 0px 5px ${theme.palette.grey[300]}`,
  borderRadius: '5px',
  '& .head': {
    display: 'flex',
    alignItems: 'center',
    fontSize: { xs: '12px', lg: '16px' },
    fontWeight: '600',
    width: '100%',
    // backgroundColor: theme.palette.grey[300],
    paddingLeft: '12px',
    color: theme.palette.primary.main,
    // border: `1px solid ${theme.palette.grey[300]}`,
    // borderBottom: `none`,
    borderRadius: '5px 5px 0 0',
    height: '2.2rem',
  },
  '& .body': {
    // border: `1px solid ${theme.palette.grey[300]}`,
    // borderTop: `none`,
    borderRadius: '0 0 5px 5px',
    padding: '12px',
  },
  '& .MuiSvgIcon-root': {
    fill: theme.palette.primary.main,
  },

  '& .listStyle': {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1976d2',
    color: '#fff',
    textTransform: 'capitalize',
    paddingLeft: '8px',
    paddingRight: '8px',
    height: { xs: 'auto', md: '2rem' },
    borderRadius: '3px',
    margin: '5px 0',
    cursor: 'pointer',
    '& .btnsStyle': {
      '& .MuiSvgIcon-root': {
        fill: '#fff',
      },
    },
  },
  '& .ListWrapper': {
    '& .addNew': {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      lineBreak: 'anywhere',
      backgroundColor: theme.palette.grey[300],
      marginBottom: '.5rem',
      paddingLeft: '8px',
      paddingTop: '3px',
      paddingBottom: '3px',
      color: theme.palette.gray,
      textTransform: 'lowercase',
      borderRadius: '3px',
      textAlign: 'start',
      '& .addIcons': {
        fontSize: '16px',
        margin: '0 .3rem',
        fill: `${theme.palette.gray} !important`,
      },
    },
  },
}));
