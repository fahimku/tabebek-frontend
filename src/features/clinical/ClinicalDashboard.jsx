import React, { useEffect, useRef, useState } from 'react';
import InPatientTreatment from './pages/in-patient-treatment/InPatientTreatment';
import { Box, Grid } from '@mui/material';
import { useLocation } from 'react-router-dom';
import { SingleAptClinicView } from './config/ClinicalApi';
import { useDispatch, useSelector } from 'react-redux';

import ClinicalPInfoCard from './components/ClinicalPInfoCard';

const ClinicalDashboard = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { pathname, state } = useLocation();
  const aptId = pathname?.split('/')[3];

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { clinical_medical_records_module } = roleHasPermissionList;
  const [showPtDetails, setShowPtDetails] = useState(true);

  useEffect(() => {
    if (state?.fromPrevRecords) {
      dispatch(SingleAptClinicView(aptId));
    }
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(SingleAptClinicView(aptId));
  }, [state]);

  return (
    <>
      <Grid container spacing={2}>
        <Grid order={{ xs: 2, xl: 1 }} item xs={showPtDetails ? 12 : 0} xl={showPtDetails ? 9.5 : 0}>
          {/* <Grid item xs={12}> */}
          <Box
            sx={{
              borderRadius: 2,
              boxShadow: 3,
              backgroundColor: 'white',
              padding: 2,
              gap: 2,
            }}
          >
            {clinical_medical_records_module?.view && (
              <InPatientTreatment showPtDetails={showPtDetails} setShowPtDetails={setShowPtDetails} />
            )}
          </Box>
        </Grid>
        {showPtDetails && (
          <Grid item xs={showPtDetails ? 12 : 0} xl={showPtDetails ? 2.5 : 0} order={{ xs: 1, xl: 2 }}>
            <ClinicalPInfoCard />
          </Grid>
        )}
      </Grid>
    </>
  );
};

export default ClinicalDashboard;
