import React, { useRef, useState } from 'react';
import { useEffect } from 'react';
import { useLocation, useParams } from 'react-router-dom';
import { Box } from '@mui/material';
import Tab from '@mui/material/Tab';
import TabContext from '@mui/lab/TabContext';
import TabList from '@mui/lab/TabList';
import TabPanel from '@mui/lab/TabPanel';
import { useDispatch, useSelector } from 'react-redux';
import {
  GetServicesClinicNotes,
  GetServicesOfPackage,
  GetSingleServiceOrderAppointment,
} from 'src/features/clinical/config/ClinicalApi';
import { handleClinicalReset, handleServicePackageList } from 'src/features/clinical/config/ClinicalSlice';
import InvestigationNewServicesPackages from './InvestigationServicesAndPackagesTables/InvestigationNewServicesPackages';
import InvestigationUsedServicesPackages from './InvestigationServicesAndPackagesTables/InvestigationUsedServicesPackages';

const SelectedPatientService = ({ setIsDraft }) => {
  const dispatch = useDispatch();
  const dataFetchedRef = useRef();
  const { pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const { selectedServicesAndPackages, SingleAptClinicObj } = useSelector((state) => state.ClinicalSlice);
  const { userData } = useSelector((state) => state.AuthSlice);
  const [loading, setLoading] = useState(true);
  const [value, setValue] = React.useState('1');

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  // useEffect(() => {
  //   if (dataFetchedRef.current) return;
  //   dataFetchedRef.current = true;
  //   dispatch(handleClinicalReset());
  //   dispatch(GetServicesClinicNotes(aptId)).then(() => {
  //     setLoading(false);
  //   });
  // }, []);

  useEffect(() => {
    if (!SingleAptClinicObj?.patient_type) return;
    // if (selectedServicesAndPackages.length > 0) {
    //   return false;
    // }
    dispatch(
      GetSingleServiceOrderAppointment({
        appointment_id: aptId,
        business_unit_id: userData?.default_login_business_unit_id,
        bill_type: SingleAptClinicObj?.patient_type,
        practitioner_id: SingleAptClinicObj?.staff_id,
        patient_id: SingleAptClinicObj?.id, 
        gender: SingleAptClinicObj?.gender,
        type: SingleAptClinicObj?.class_relation_id ? 'Service Order' : 'Appointment',
      })
    )
      .unwrap()
      .then(async () => {
        setLoading(false);
      });
  }, [SingleAptClinicObj]);

  console.log('selectedServicesAndPackages', selectedServicesAndPackages);

  return (
    <Box mt={3}>
      <InvestigationNewServicesPackages {...{ loading }} />
      {/* the following code is for later use start here */}
      {/* <TabContext value={value}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <TabList onChange={handleChange} aria-label="lab API tabs example">
            <Tab label="New Services" value="1" />
            <Tab label="Used Services" value="2" />
          </TabList>
        </Box>
        <TabPanel value="1"></TabPanel>
        <TabPanel value="2">
          <InvestigationUsedServicesPackages {...{ loading }} />
        </TabPanel>
      </TabContext> */}
      {/* the below code is for later use end here */}
    </Box>
  );
};

export default SelectedPatientService;
