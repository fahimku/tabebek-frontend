import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid, Tab, Tabs, Typography } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import AddIcon from '@mui/icons-material/Add';
import { tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetCodeAndComplaints } from '../config/AddUpdateApptApi';
import BillingServicesPackagesModal from './appt-items-side-modal';
import BulkServicesModal from './my-items-modal';
import ApptBillingBulkServices from './appt-assigned-items/ApptBillingBulkServices';
import ApptBillingNewServicesPackages from './appt-assigned-items/ApptBillingNewServicesPackages';
import ApptBillingUsedServicesPackages from './appt-assigned-items/ApptBillingUsedServicesPackages';
import ApptBillingLockServices from './appt-assigned-items/ApptBillingLockServices';
// import BillingCheifComplaint from './BillingCheifComplaint';
// import BillingDiagnosisCode from './BillingDiagnosisCode';
import InsApptSideModal from './insurance-appt-side-modal';
import CreditApptSideModal from './credit-appt-side-modal';
import { t } from 'i18next';
import MyServicesAndPackages from './my-items-modal/MyServicesAndPackages';

const ApptBilling = ({ watch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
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
  const [insShow, setInsShow] = useState(false);
  const [creditShow, setCreditShow] = useState(false);
  const [show1, setShow1] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (singleApptData?.id && cheifComplaintList?.length === 0 && icdCodeList?.length === 0) {
      // setLoading(true);
      dispatch(GetCodeAndComplaints(singleApptData?.id));
      // .then(() => {
      //   setLoading(false);
      // });
    }
  }, []);

  const handleAddserviceBtn = () => {
    if (pType === 'Insurance') {
      if (cheifComplaintList?.length !== 0 && icdCodeList?.length !== 0) {
        setInsShow(true);
      } else {
        toast.warn('Please first fill above data...!');
      }
    } else if (pType === 'Credit') {
      setCreditShow(true);
    } else if (pType === 'Cash') {
      setShow(true);
    } else {
      console.log('something went wrong.');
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
      <Grid container spacing={2} marginBottom={2}>
        {/* <Grid item xs={12} md={6}>
          {appointment_chief_complaints?.view && <BillingCheifComplaint dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_diagnosis_code?.view && <BillingDiagnosisCode dataloading={loading} />}
        </Grid> */}
        <Grid item xs={12} md={3.6}>
          {appointment_services?.view && (
            <Box sx={tabBox}>
              <Tabs value={value} onChange={handleChange} aria-label="aptservices">
                <Tab label={t('new_services')} value={0} />
                <Tab label={t('used_services')} value={1} />
              </Tabs>
            </Box>
          )}
        </Grid>
        <Grid item xs={12} md={8.4} display="flex" justifyContent="flex-end" alignItems="end">
          {!viewOnly && (
            <MuiSubmitBtn
              text={t('my_packages')}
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
              text={t('add_item')}
              variant="contained"
              type="button"
              // width="7rem"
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
                      {t('my_packages')}
                    </Typography>
                    <ApptBillingBulkServices />
                  </>
                )}
                {singlePackageServicesList?.length > 0 && (
                  <>
                    <Typography component="h4" sx={{ mt: 3 }}>
                      {t('services')}
                    </Typography>
                    <ApptBillingNewServicesPackages billType={pType} />
                  </>
                )}
                {singlebillApptLockList?.length > 0 && (
                  <>
                    <Typography component="h4" sx={{ mt: 3 }}>
                      {t('so_services')}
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
      {show1 && <MyServicesAndPackages open={show1} close={() => setShow1(false)} pType={pType} />}
      {show && (
        <BillingServicesPackagesModal open={show} close={() => setShow(false)} pType={pType} isAdded={handleAdded} />
      )}
      {insShow && (
        <InsApptSideModal open={insShow} close={() => setInsShow(false)} pType={pType} isAdded={handleAdded} />
      )}
      {creditShow && (
        <CreditApptSideModal open={creditShow} close={() => setCreditShow(false)} pType={pType} isAdded={handleAdded} />
      )}
    </>
  );
};

export default ApptBilling;
