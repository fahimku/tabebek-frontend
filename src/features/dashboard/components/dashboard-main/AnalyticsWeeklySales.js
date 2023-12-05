import { Icon } from '@iconify/react';
import scheduleFilled from '@iconify/icons-ant-design/schedule-filled';
// material
import { fShortenNumber } from '../../../../utils/formatNumber';
import { Card, Typography, alpha } from '@mui/material';
import styled from '@emotion/styled';
// utils

// ----------------------------------------------------------------------

const RootStyle = styled(Card)(({ theme }) => ({
  boxShadow: 'none',
  textAlign: 'center',
  borderRadius: '16px',
  padding: theme.spacing(5, 0),
  color: theme.palette.primary.darker,
  backgroundColor: '#C8FACD',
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
  color: theme.palette.primary.dark,
  backgroundImage: 'linear-gradient(135deg, rgba(0, 123, 85, 0) 0%, rgba(0, 123, 85, 0.24) 100%)',
}));

// ----------------------------------------------------------------------

// const TOTAL = 714000;

export default function AnalyticsWeeklySales({ dataObj }) {
  return (
    <RootStyle>
      <IconWrapperStyle>
        <Icon icon={scheduleFilled} width={24} height={24} />
      </IconWrapperStyle>
      <Typography variant="h3">{fShortenNumber(dataObj?.total_count)}</Typography>
      <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
        Total Appointments
      </Typography>
    </RootStyle>
  );
}
