import React from 'react';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import { BackLink } from '../../../services/shared/sharedStyle';
import i18n from '../../../i18n/i18n';

const GoBack = ({ to }) => {
  return <BackLink to={to}>{i18n.dir() === 'ltr' ? <ArrowBackIcon /> : <ArrowForwardIcon />}</BackLink>;
};

export default GoBack;
