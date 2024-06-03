import React, { useState } from 'react';
import { Box, Grid, Tab, Tabs, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AddIcon from '@mui/icons-material/Add';
import { tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { ApptAssignedServices } from '../config/AddUpdateApptApi';
import BillingServicesPackagesModal from './appt-items-side-modal';
import BulkServicesModal from './my-items-modal';
import ApptBillingBulkServices from './appt-assigned-items/ApptBillingBulkServices';
import ApptBillingNewServicesPackages from './appt-assigned-items/ApptBillingNewServicesPackages';
import ApptBillingUsedServicesPackages from './appt-assigned-items/ApptBillingUsedServicesPackages';
import ApptBillingLockServices from './appt-assigned-items/ApptBillingLockServices';

const ApptBilling = ({ watch }) => {
  const dispatch = useDispatch();
  const {
    singlePackageServicesList,
    cheifComplaintList,
    icdCodeList,
    selectedBulkServices,
    singlebillApptLockList,
    singlebillApptUsedList,
    apptModalDetails,
    singleApptData,
  } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services, appointment_chief_complaints, appointment_diagnosis_code } = roleHasPermissionList;
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

  const pType = apptModalDetails?.patient_type;

  // console.log(singlePackageServicesList);
  const [value, setValue] = useState(0);
  const [show, setShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [loading, setLoading] = useState(false);

  const fetchData = () => {
    if (pType !== 'Cash') {
      var spId = apptModalDetails?.speciality_id?.sub_specialities;
      const body = {
        specialty_id: apptModalDetails?.speciality_id,
        sub_specialty_id: spId?.length > 0 ? spId[0]?.id : '',
        practitioner_id: apptModalDetails?.staff_id?.id,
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
    if (pType === 'Insurance') {
      if (cheifComplaintList?.length !== 0 && icdCodeList?.length !== 0) {
        fetchData();
      } else {
        toast.warn('Please first fill above data...!');
      }
    } else {
      if (pType === 'Credit') {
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
  console.log({ selectedBulkServices, appointment_services });

  return (
    <>
      <Grid container spacing={2} marginTop={2} marginBottom={2}>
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
          {!viewOnly && (
            <MuiSubmitBtn
              text="My Packages"
              variant="contained"
              type="button"
              width="9rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddBulkSBtn()}
            />
          )}
          {appointment_services?.view && appointment_services?.add && !viewOnly && (
            <MuiSubmitBtn
              text="Add Item"
              variant="contained"
              type="button"
              width="7rem"
              height="2.3rem"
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
                    <ApptBillingNewServicesPackages billType={pType} />
                  </>
                )}
                {singlebillApptLockList?.length > 0 && (
                  <>
                    <Typography component="h4" sx={{ mt: 3 }}>
                      SO Services
                    </Typography>
                    <ApptBillingLockServices billType={pType} />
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
      {show1 && <BulkServicesModal open={show1} close={() => setShow1(false)} pType={pType} />}
      {show && (
        <BillingServicesPackagesModal open={show} close={() => setShow(false)} pType={pType} isAdded={handleAdded} />
      )}
    </>
  );
};

export default ApptBilling;
