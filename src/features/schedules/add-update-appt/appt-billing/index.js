import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetCodeAndComplaints } from '../config/AddUpdateApptApi';
import BillingServicesPackagesModal from './appt-items-side-modal';
import ApptBillingNewServicesPackages from './appt-assigned-items/ApptBillingNewServicesPackages';
import InsApptSideModal from './insurance-appt-side-modal';
import CreditApptSideModal from './credit-appt-side-modal';
import { t } from 'i18next';

const ApptBilling = ({ watch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { singlePackageServicesList, cheifComplaintList, icdCodeList, apptModalDetails, singleApptData } = useSelector(
    (state) => state.AddUpdateApptSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services } = roleHasPermissionList;
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

  const pType = apptModalDetails?.patient_type;

  // console.log(singlePackageServicesList);
  const [show, setShow] = useState(false);
  const [insShow, setInsShow] = useState(false);
  const [creditShow, setCreditShow] = useState(false);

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
      setInsShow(true);
      // if (cheifComplaintList?.length !== 0 && icdCodeList?.length !== 0) {
      // } else {
      //   toast.warn('Please first fill above data...!');
      // }
    } else if (pType === 'Credit') {
      setCreditShow(true);
    } else if (pType === 'Cash') {
      setShow(true);
    } else {
      console.log('something went wrong.');
    }
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        {/* <Grid item xs={12} md={6}>
          {appointment_chief_complaints?.view && <BillingCheifComplaint dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_diagnosis_code?.view && <BillingDiagnosisCode dataloading={loading} />}
        </Grid> */}
        <Grid item xs={12} display="flex" justifyContent="flex-end" alignItems="end">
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
          {appointment_services?.view && singlePackageServicesList?.length > 0 && (
            <ApptBillingNewServicesPackages billType={pType} />
          )}
        </Grid>
        <Grid item xs={12} textAlign="right">
          <Button
            variant="outlined"
            type="submit"
            sx={{
              width: '6rem',
              height: '2.2rem',
            }}
          >
            {t('save')}
          </Button>
        </Grid>
      </Grid>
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
