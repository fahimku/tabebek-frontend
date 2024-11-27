import React, { useEffect, useRef } from 'react';
import InPatientTreatment from './pages/in-patient-treatment/InPatientTreatment';
import { Box, Grid } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { SingleAptClinicView } from './config/ClinicalApi';
import { useDispatch, useSelector } from 'react-redux';

import ClinicalPInfoCard from './components/ClinicalPInfoCard';

const ClinicalDashboard = () => {
  const dispatch = useDispatch();

  const fetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { clinical_medical_records_module } = roleHasPermissionList;

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(SingleAptClinicView(aptId));
  }, []);

  return (
    <>
      <Grid container spacing={2}>
        {/* <Grid item xs={12} xl={3}>
          <ClinicalPInfoCard />
        </Grid> */}
        {/* <Grid item xs={12} xl={9}> */}
        <Grid item xs={12}>
          <Box
            sx={{
              borderRadius: 2,
              boxShadow: 3,
              backgroundColor: 'white',
              padding: 2,
              gap: 2,
            }}
          >
            {clinical_medical_records_module?.view && <InPatientTreatment />}
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default ClinicalDashboard;
