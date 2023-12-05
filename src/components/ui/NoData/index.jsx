import { Card } from '@mui/material';
import { t } from 'i18next';
import React from 'react';

const NoData = ({ value }) => {
  return <Card sx={noDataWrapper}>{`${t('no')} ${value}`}</Card>;
};

export default NoData;

export const noDataWrapper = {
  textAlign: 'center',
  padding: '.7rem',
  fontSize: '1rem',
  textTransform: 'uppercase',
  color: 'darkgray',
  marginTop: '10px',
};
