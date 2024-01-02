import { Box, LinearProgress } from '@mui/material';

export const LinearIndeterminate = () => {
  return (
    <Box
      sx={{
        width: '100%',
        '& > * + *': {
          marginTop: '10px',
        },
      }}
    >
      <LinearProgress />
    </Box>
  );
};
