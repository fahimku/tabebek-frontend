import { styled } from '@mui/material/styles';
import { Avatar, Box, TextField } from '@mui/material';

export const ServicesCardWrapper = styled(Box)(({ theme }) => ({
  display: 'flex',
  justifyContent: 'space-evenly',
  alignItems: 'center',
  cursor: 'pointer',
  padding: '2rem 2.5rem',
  boxShadow: `0px 0 1px  ${theme.palette.gray.dark}`,
  borderRadius: '5px',
  color: theme.palette.common.black,
  ':hover': {
    backgroundColor: theme.palette.primary.dark,
    color: theme.palette.common.white,
  },
}));

export const ServicesCardImage = styled(Avatar)(({ theme }) => ({
  width: '70px',
  height: '70px',
}));

export const TableTextField = styled(TextField)(({ theme, width, height, textAlign, isdisable }) => ({
  '& .MuiOutlinedInput-root': {
    border: 'none',
    width: width ? width : '5rem',
    height: height ? height : '2rem',
    fontSize: '14px',
    backgroundColor: isdisable ? theme.palette.grey[300] : '',

    '.MuiOutlinedInput-input': {
      textAlign: textAlign ? textAlign : 'left',
    },
  },
}));
