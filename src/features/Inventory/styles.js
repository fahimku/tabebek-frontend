import { styled } from '@mui/material/styles';
import { TextField } from '@mui/material';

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
