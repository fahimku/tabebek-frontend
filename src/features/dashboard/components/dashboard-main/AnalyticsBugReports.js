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
  color: theme.palette.error.darker,
  border: '2px solid #FFE7D9',
  // backgroundColor: '#FFE7D9',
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
  color: theme.palette.error.dark,
  backgroundImage: `linear-gradient(135deg, ${alpha(theme.palette.error.dark, 0)} 0%, ${alpha(
    theme.palette.error.dark,
    0.24
  )} 100%)`,
}));

// ----------------------------------------------------------------------

const TOTAL = 234;

export default function AnalyticsBugReports({ dataObj }) {
  return (
    <RootStyle>
      <IconWrapperStyle>
        <Icon icon={carryoutFilled} width={24} height={24} />
      </IconWrapperStyle>
      <Typography variant="h3">{fShortenNumber(dataObj?.length)}</Typography>
      <Typography variant="subtitle2" sx={{ opacity: 0.72 }}>
        Total Specialities
      </Typography>
    </RootStyle>
  );
}
