import CalendarMonthIcon from '@mui/icons-material/CalendarMonth';
// material
import { Box, Card, Typography, useTheme, IconButton } from '@mui/material';
// utils
import { fNumber } from 'src/utils/formatNumber';

// ----------------------------------------------------------------------

export default function TotalNonSaudiPatientsCard() {
  const theme = useTheme();

  return (
    <Card sx={{ display: 'flex', alignItems: 'center', p: 3, cursor: 'pointer', minHeight: '7rem' }}>
      <Box sx={{ flexGrow: 1 }}>
        <Typography variant="subtitle2">Total Non-Saudi Patients</Typography>

        <Typography
          variant="h3"
          sx={{
            color: (t) => t.palette.primary.light,
          }}
        >
          {fNumber(667)}
        </Typography>
      </Box>

      <IconButton disableRipple sx={pCardStyle}>
        <CalendarMonthIcon />
      </IconButton>
    </Card>
  );
}

const pCardStyle = {
  backgroundColor: (t) => t.palette.primary.light,
  color: (t) => t.palette.common.white,
  borderRadius: '5px',
  width: '3rem',
  height: '3rem',
};
