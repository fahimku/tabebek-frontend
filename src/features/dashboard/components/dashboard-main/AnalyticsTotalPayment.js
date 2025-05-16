import { Icon } from '@iconify/react';
import carryoutFilled from '@iconify/icons-ant-design/carry-out-filled';

// material
import styled from '@emotion/styled';
import { fShortenNumber } from 'src/utils/formatNumber';
import { Card, Typography, alpha } from '@mui/material';
// utils

// ----------------------------------------------------------------------

const RootStyle = styled(Card)(({ theme }) => ({
  boxShadow: '0 0 2px 0 rgba(145, 158, 171, 0.24), 0 16px 32px -4px rgba(145, 158, 171, 0.24)',
  textAlign: 'center',
  borderRadius: '16px',
  padding: theme.spacing(5, 0),
  color: theme.palette.success.darker, // Updated text color
  // border: '2px solid #E8F5E9',
  //   backgroundColor: '#E8F5E9', // Updated background color (light green)
  height: '100%',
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
      <Typography variant="h3">{fShortenNumber(dataObj || 0)}</Typography>
      <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
        Total Appointments
      </Typography>
    </RootStyle>
  );
}
