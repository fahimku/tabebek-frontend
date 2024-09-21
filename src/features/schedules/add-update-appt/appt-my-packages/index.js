import React, { useState } from 'react';
import { Box, Button, Grid, Tab, Tabs, Typography } from '@mui/material';
import { useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import { HeadTitle, tabBox, TitleWrapper } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import BulkServicesModal from '../appt-billing/my-items-modal';
import ApptBillingUsedServicesPackages from '../appt-billing/appt-assigned-items/ApptBillingUsedServicesPackages';
import ApptBillingBulkServices from '../appt-billing/appt-assigned-items/ApptBillingBulkServices';

const ApptMyPackages = ({ watch }) => {
  const { selectedBulkServices, singlebillApptUsedList, apptModalDetails, singleApptData } = useSelector(
    (state) => state.AddUpdateApptSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services } = roleHasPermissionList;
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

  const pType = apptModalDetails?.patient_type;

  // console.log(singlePackageServicesList);
  const [value, setValue] = useState(0);
  const [show1, setShow1] = useState(false);

  const handleAddBulkSBtn = () => {
    setShow1(true);
  };

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} display="flex" justifyContent="flex-end" alignItems="end">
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
        </Grid>
        {appointment_services?.view && selectedBulkServices?.length > 0 && (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>New Items:</HeadTitle>
              </TitleWrapper>
              <ApptBillingBulkServices />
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
          </>
        )}
      </Grid>
      {show1 && <BulkServicesModal open={show1} close={() => setShow1(false)} pType={pType} />}
    </>
  );
};

export default ApptMyPackages;
