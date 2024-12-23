import { Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import AddCComplain from './blocks/chiefComplaintBlock/AddCComplain';
import Diagonisiscode from './blocks/chiefComplaintBlock/Diagonisiscode';
import BodySite from './blocks/chiefComplaintBlock/BodySite';
import HistoryOfPresentIllness from './utils/HistoryOfPresentIllness';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import { GetClinicalPresentComplaint } from 'src/features/clinical/config/ClinicalApi';
import { handleClinicalReset } from 'src/features/clinical/config/ClinicalSlice';

const PresentingComplaint = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    // dispatch(handleClinicalReset());
    dispatch(GetClinicalPresentComplaint(aptId)).then(() => {
      setLoading(false);
    });
  }, []);

  const mainContent = (
    <Grid container spacing={2} marginBottom={0} marginTop={0}>
      <Grid item xs={12} sm={6} xl={3}>
        <AddCComplain loading={loading} setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
      </Grid>
      <Grid item xs={12} sm={8} xl={9}>
        <Diagonisiscode skeletonLoading={loading} setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
      </Grid>
      <Grid item xs={12}>
        <BodySite loading={loading} setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
      </Grid>
      <Grid item xs={12}>
        <HistoryOfPresentIllness loading={loading} setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
      </Grid>
    </Grid>
  );
  return mainContent;
};

export default PresentingComplaint;
