import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import MuiSubmitBtn from '../../../../../../components/form/MuiSubmitBtn';
// import BillingCheifComplaints from './blocks/BillingCheifComplaints';
// import BillingDiagnosisCode from './blocks/BillingDiagnosisCode';
import BillingServicesPackagesModal from './blocks/billing-services-packages-modal/BillingServicesPackagesModal';
import { ApptAssignedServices } from '../../config/AppointmentApi';
import { toast } from 'react-toastify';
import AddIcon from '@mui/icons-material/Add';
import { tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import ApptBillingNewServicesPackages from './appt-billing/ApptBillingNewServicesPackages';
import ApptBillingUsedServicesPackages from './appt-billing/ApptBillingUsedServicesPackages';
import BulkServicesModal from './blocks/bulk-services-modal';
import ApptBillingBulkServices from './appt-billing/ApptBillingBulkServices';
import ApptBillingLockServices from './appt-billing/ApptBillingLockServices';

const SaveBilling = () => {
  const dispatch = useDispatch();
  const {
    singlePackageServicesList,
    appointmentData,
    // aptUniqueId,
    cheifComplaintList,
    icdCodeList,
    singleAppointment,
    selectedBulkServices,
    singlebillApptLockList,
    singlebillApptUsedList,
  } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services, appointment_chief_complaints, appointment_diagnosis_code } = roleHasPermissionList;

  // console.log(singlePackageServicesList);
  const [value, setValue] = useState(0);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [loading, setLoading] = useState(false);

  // useEffect(() => {
  //   if (singleAppointment?.id) {
  //     setLoading(true);
  //     const billBody = {
  //       appointment_id: singleAppointment?.id,
  //       start_point: 0,
  //       limit: 10,
  //     };

  //     dispatch(GetSingleBillingAppointment(billBody))
  //       .unwrap()
  //       .then(({ data: data }) => {
  //         dispatch(GetCodeAndComplaints(singleAppointment?.id));
  //         setLoading(false);
  //       });
  //   }
  // }, []);

  const fetchData = () => {
    if (appointmentData?.patient_type !== 'Cash') {
      const body = {
        specialty_id: appointmentData?.specialty_id,
        sub_specialty_id: appointmentData?.sub_specialty_id,
        practitioner_id: appointmentData?.staff_id?.id,
      };
      dispatch(ApptAssignedServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setShow(true);
          } else {
            toast.warn(data?.message);
          }
        });
    }
  };

  const handleAddserviceBtn = () => {
    if (appointmentData?.patient_type === 'Insurance') {
      if (cheifComplaintList?.length !== 0 && icdCodeList?.length !== 0) {
        fetchData();
      } else {
        toast.warn('Please first fill above data...!');
      }
    } else {
      if (appointmentData?.patient_type === 'Credit') {
        fetchData();
      } else {
        setShow(true);
      }
    }
  };

  const handleAddBulkSBtn = () => {
    setShow1(true);
  };

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  return (
    <>
      <Grid container spacing={2} marginTop={2} marginBottom={2}>
        {/* <Grid item xs={12} md={6}>
          {appointment_chief_complaints?.view && <BillingCheifComplaints dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_diagnosis_code?.view && <BillingDiagnosisCode dataloading={loading} />}
        </Grid> */}
        <Grid item xs={12} md={3.3}>
          {appointment_services?.view && (
            <Box sx={tabBox}>
              <Tabs value={value} onChange={handleChange} aria-label="aptservices">
                <Tab label="New services" value={0} />
                <Tab label="Used services" value={1} />
              </Tabs>
            </Box>
          )}
        </Grid>
        <Grid item xs={12} md={8.7} display="flex" justifyContent="flex-end" alignItems="end">
          <MuiSubmitBtn
            text="My Packages"
            variant="contained"
            type="button"
            width="9rem"
            height="2.3rem"
            // textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => handleAddBulkSBtn()}
          />
          {appointment_services?.view && appointment_services?.add && (
            <MuiSubmitBtn
              text="Add Item"
              variant="contained"
              // disabled={selectedBulkServices?.length > 0}
              type="button"
              width="7rem"
              height="2.3rem"
              // textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => handleAddserviceBtn()}
            />
          )}
        </Grid>
        <Grid item xs={12}>
          {appointment_services?.view && (
            <>
              <TabPanel value={value} index={0}>
                {selectedBulkServices?.length > 0 && (
                  <>
                    <Typography component="h4" sx={{ mt: 3 }}>
                      My Packages
                    </Typography>
                    <ApptBillingBulkServices />
                  </>
                )}
                {singlePackageServicesList?.length > 0 && (
                  <>
                    <Typography component="h4" sx={{ mt: 3 }}>
                      Services
                    </Typography>
                    <ApptBillingNewServicesPackages billType={appointmentData?.patient_type} />
                  </>
                )}
                {singlebillApptLockList?.length > 0 && (
                  <>
                    <Typography component="h4" sx={{ mt: 3 }}>
                      Lock Services
                    </Typography>
                    <ApptBillingLockServices billType={appointmentData?.patient_type} />
                  </>
                )}
              </TabPanel>
              <TabPanel value={value} index={1}>
                {singlebillApptUsedList?.length > 0 && <ApptBillingUsedServicesPackages />}
              </TabPanel>
            </>
          )}
        </Grid>
      </Grid>
      {show1 && <BulkServicesModal open={show1} close={() => setShow1(false)} pType={appointmentData?.patient_type} />}
      {show && (
        <BillingServicesPackagesModal
          open={show}
          close={() => setShow(false)}
          pType={appointmentData?.patient_type}
          isAdded={handleAdded}
        />
      )}
    </>
  );
};

export default SaveBilling;
