import React, { useEffect, useRef } from 'react';
import InPatientTreatment from './pages/in-patient-treatment/InPatientTreatment';
import MedicalRecords from './pages/medical-records/MedicalRecords';
import { useState } from 'react';
import { Box, Grid, Tab, Tabs } from '@mui/material';
import { TabPanel } from '../../components/ui/TabPanel';
import { useLocation, useNavigate } from 'react-router-dom';
import PatientInfo from './components/PatientInfo';
import { SingleAptClinicView } from './config/ClinicalApi';
import { useDispatch, useSelector } from 'react-redux';
import ClinicalCurrentItemsTable from './pages/current-Items/clinical-current-items-table';
import ClinicalPInfoCard from './components/ClinicalPInfoCard';

const PatientInformation = React.memo(PatientInfo);

const ClinicalDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { clinical_medical_history_module, clinical_medical_records_module } = roleHasPermissionList;

  const [value, setValue] = useState(1);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(SingleAptClinicView(aptId));
  }, []);

  const handleChange = (_, newValue) => {
    navigate(`/clinical/patient-view/${aptId}/${patientId}`);
    setValue(newValue);
  };

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={2}>
          <ClinicalPInfoCard />
        </Grid>
        <Grid item xs={12} md={10}>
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

            {/* <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
                {clinical_medical_records_module?.view && <Tab label="Clinical Notes" value={1} />}
                {clinical_medical_history_module?.view && <Tab label="Previous Visits" value={0} />}
              </Tabs>
            </Box> */}
            {/* {clinical_medical_history_module?.view && <Tab label="Current Services" value={2} />} */}

            {/* {clinical_medical_records_module?.view && (
              <TabPanel value={value} index={1}>
                <InPatientTreatment />
              </TabPanel>
            )}
            {clinical_medical_history_module?.view && (
              <TabPanel value={value} index={0}>
                <MedicalRecords />
              </TabPanel>
            )}
            {clinical_medical_history_module?.view && (
              <TabPanel value={value} index={2}>
                <ClinicalCurrentItemsTable />
              </TabPanel>
            )} */}
          </Box>
        </Grid>
      </Grid>
    </>
  );
};

export default ClinicalDashboard;
