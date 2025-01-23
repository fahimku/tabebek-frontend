import { Icon } from '@iconify/react';
import copyFilled from '@iconify/icons-ant-design/copy-filled';
// material
import styled from '@emotion/styled';
import { Card, Typography, alpha } from '@mui/material';
// utils
import { fShortenNumber } from 'src/utils/formatNumber';
// ----------------------------------------------------------------------

const RootStyle = styled(Card)(({ theme }) => ({
  boxShadow: 'none',
  textAlign: 'center',
  borderRadius: '16px',
  padding: theme.spacing(5, 0),
  color: theme.palette.warning.darker,
  border: '2px solid #FFF7CD',
  // backgroundColor: '#FFF7CD',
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
      <Typography variant="h3">{fShortenNumber(dataObj?.total_count)}</Typography>
      <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
        Total Specialist
      </Typography>
    </RootStyle>
  );
}
