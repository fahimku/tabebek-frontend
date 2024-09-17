import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

export const LogoDiv = styled(Box)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-evenly',
  flexWrap: 'wrap',
  padding: '20px',
  marginTop: '1.5rem',
  // backgroundColor: theme.palette.tableColor.light,

  '.imgCrossStyle': {
    position: 'relative',
    '.MuiIconButton-root': {
      position: 'absolute',
      zIndex: 1,
      right: 0,
      '.MuiSvgIcon-root': {
        color: theme.palette.primary.main,
      },
      '&:hover': {
        backgroundColor: 'transparent !important',
      },
    },
  },

  '& .cropWrapper': {
    position: 'relative',
    border: '1px solid gray',
    margin: 'auto',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    borderRadius: '3px',
    '.MuiAvatar-root': {
      borderRadius: '3px',
    },
    [theme.breakpoints.up('xs')]: {
      width: '15rem',
      height: '15rem',
    },
    [theme.breakpoints.up('lg')]: {
      width: '8rem',
      height: '8rem',
    },
  },
}));

export const TabsBtns = {
  fontSize: { xs: '10px', md: '12px' },
  width: { xs: '100%', sm: '8rem', xl: '10rem' },
  height: '40px',
  marginRight: { xs: '0', sm: '10px', xl: '30px' },
  marginBottom: { xs: '10px', xxxl: '0' },
};
