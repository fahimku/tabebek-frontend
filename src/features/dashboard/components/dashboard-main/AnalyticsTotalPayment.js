import { Icon } from '@iconify/react';
import carryoutFilled from '@iconify/icons-ant-design/carry-out-filled';

// material
import styled from '@emotion/styled';
import { fShortenNumber } from 'src/utils/formatNumber';
import { Card, Typography, alpha } from '@mui/material';
// utils

// ----------------------------------------------------------------------

const RootStyle = styled(Card)(({ theme }) => ({
  boxShadow: 'none',
  textAlign: 'center',
  borderRadius: '16px',
  padding: theme.spacing(5, 0),
  color: theme.palette.success.darker, // Updated text color
  //   backgroundColor: '#E8F5E9', // Updated background color (light green)
  border: '2px solid #E8F5E9',
}));

const IconWrapperStyle = styled('div')(({ theme }) => ({
  margin: 'auto',
  display: 'flex',
  borderRadius: '50%',
  alignItems: 'center',
  width: theme.spacing(8),
  height: theme.spacing(8),
  justifyContent: 'center',
  marginBottom: theme.spacing(3),
  color: theme.palette.success.dark, // Updated icon color
  backgroundImage: `linear-gradient(135deg, ${alpha(theme.palette.secondary.light, 0)} 0%, ${alpha(
    theme.palette.success.dark,
    0.24
  )} 100%)`, // Updated gradient
}));

// ----------------------------------------------------------------------

export default function AnalyticsTotalPayment({ dataObj }) {
  return (
    <RootStyle>
      <IconWrapperStyle>
        <Icon icon={carryoutFilled} width={24} height={24} /> {/* Updated icon */}
      </IconWrapperStyle>
      <Typography variant="h3">{fShortenNumber(dataObj?.length || 559) }</Typography>
      <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
        Total Appointments
      </Typography>
    </RootStyle>
  );
}
