import { Grid } from '@material-ui/core';
import React, { useRef } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { PatientDetailApi } from '../config/PatientApi';
import Allergy from '../utils/patientViewComponents/Allergy';
import BasicInfo from '../utils/patientViewComponents/BasicInfo';
import InsuranceDetails from '../utils/patientViewComponents/InsuranceDetails';
// import LabResults from "../utils/patientViewComponents/LabResults";
import MedicalApprovals from '../utils/patientViewComponents/MedicalApprovals';
import Medications from '../utils/patientViewComponents/Medications';
// import MyDependents from "../utils/patientViewComponents/MyDependents";
import PatientApts from '../utils/patientViewComponents/PatientApts';
import PatientInvoices from '../utils/patientViewComponents/PatientInvoices';
// import RadiologyResults from "../utils/patientViewComponents/RadiologyResults";
// import SickLeaves from "../utils/patientViewComponents/SickLeaves";
import VisitHistory from '../utils/patientViewComponents/VisitHistory';
import { Box } from '@mui/material';
import { pWrapper } from './AddUpdatePatient';

const SinglePatientView = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const dataFetchedRef = useRef();

  useEffect(() => {
    if (dataFetchedRef.current) return;
    dataFetchedRef.current = true;
    dispatch(PatientDetailApi(id));
  }, []);

  return (
    <>
      <Box sx={pWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={3} xl={2}>
            <BasicInfo />
          </Grid>
          <Grid item xs={12} md={9} xl={10}>
            <PatientApts />
          </Grid>
          <Grid item xs={12} md={3} xl={2}>
            <InsuranceDetails />
          </Grid>
          <Grid item xs={12} md={9} xl={10}>
            <Medications />
          </Grid>
          <Grid item xs={12} md={3} xl={2}>
            <Allergy />
          </Grid>
          <Grid item xs={12} md={9} xl={10}>
            <MedicalApprovals />
          </Grid>
          <Grid item xs={12} md={3} xl={2}>
            <VisitHistory />
          </Grid>
          <Grid item xs={12} md={9} xl={10}>
            <PatientInvoices />
          </Grid>
        </Grid>
      </Box>
      {/* <SickLeaves /> */}
      {/* <RadiologyResults /> */}
      {/* <LabResults /> */}
    </>
  );
};

export default SinglePatientView;
