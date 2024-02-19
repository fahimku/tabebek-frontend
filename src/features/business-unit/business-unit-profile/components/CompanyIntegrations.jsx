import React, { useEffect } from 'react';
import { Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import { GetIntegrations } from '../config/BusinessUnitApi';
import WaseelDataBox from './utils/WaseelDataBox';
import TwillioDataBox from './utils/TwillioDataBox';
import UnifonicDataBox from './utils/UnifonicDataBox';
import MsegatDataBox from './utils/MsegatDataBox';

const CompanyIntegrations = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { integrationsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);

  useEffect(() => {
    if (id && singleBusinessUnitData?.id) {
      dispatch(GetIntegrations(id));
    }
  }, []);

  return (
    <>
      {integrationsList?.unifonic_gateway && (
        <Grid container spacing={2}>
          <Grid item xs={12} md={6} lg={4}>
            <WaseelDataBox />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <TwillioDataBox />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <UnifonicDataBox />
          </Grid>
          <Grid item xs={12} md={6} lg={4}>
            <MsegatDataBox />
          </Grid>
        </Grid>
      )}
    </>
  );
};

export default CompanyIntegrations;
