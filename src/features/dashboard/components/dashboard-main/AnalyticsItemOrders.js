import { Icon } from '@iconify/react';
import copyFilled from '@iconify/icons-ant-design/copy-filled';
// material
import styled from '@emotion/styled';
import { Card, Typography, alpha } from '@mui/material';
// utils
import { fShortenNumber } from 'src/utils/formatNumber';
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
  color: theme.palette.warning.dark,
  backgroundImage: `linear-gradient(135deg, ${alpha(theme.palette.warning.dark, 0)} 0%, ${alpha(
    theme.palette.warning.dark,
    0.24
  )} 100%)`,
}));

// ----------------------------------------------------------------------

const TOTAL = 1723315;

export default function AnalyticsItemOrders({ dataObj }) {
  return (
    <RootStyle>
      <IconWrapperStyle>
        <Icon icon={copyFilled} width={24} height={24} />
      </IconWrapperStyle>
      <Typography variant="h3">{fShortenNumber(dataObj || 0)}</Typography>
      <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
        Total Specialists
      </Typography>
    </RootStyle>
  );
}
