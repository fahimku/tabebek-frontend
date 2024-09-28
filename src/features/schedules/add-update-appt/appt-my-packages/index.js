import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Grid, Tab, Tabs } from '@mui/material';
import { useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { t } from 'i18next';
import BulkServicesModal from '../appt-billing/my-items-modal';
import ApptBillingBulkServices from '../appt-billing/appt-assigned-items/ApptBillingBulkServices';
import { useDispatch } from 'react-redux';
import { AssignApptMyPkgs, GetAssignedMyPkgs } from '../config/AddUpdateApptApi';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptBillingUsedServicesPackages from '../appt-billing/appt-assigned-items/ApptBillingUsedServicesPackages';
import { TabPanel } from 'src/components/ui/TabPanel';

const ApptMyPackages = ({ watch }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { selectedBulkServices, apptModalDetails, singleApptData, singlebillApptUsedList } = useSelector(
    (state) => state.AddUpdateApptSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_services } = roleHasPermissionList;
  const viewOnly = singleApptData?.appointment_status === 'Cancelled';

  const pType = apptModalDetails?.patient_type;

  const [show1, setShow1] = useState(false);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (singleApptData?.id) {
      dispatch(GetAssignedMyPkgs(singleApptData?.id));
    }
  }, []);

  const handleAddBulkSBtn = () => {
    setShow1(true);
  };

  const handleApptPkgs = () => {
    var bArr = [];
    selectedBulkServices?.map((item) => {
      var invQty = item?.inv_qty ? item?.inv_qty : 0;
      var pendingQty = item?.pending_inv_qty ? item?.pending_inv_qty : item?.quantity;

      bArr.push({
        id: singleApptData?.id ? item?.bulk_service_id || item?.id : item?.id,
        service_order_id: item?.service_order_information?.id || item?.service_order_id || '',
        appt_class_id: item?.service_order_information?.appt_class_id || item?.appt_class_id || '',
        net_qty: item?.service_information?.net_qty || item?.net_qty || '',
        reference_id: item?.reference_id || '',
        reference_section: item?.section,
        quantity: item?.quantity + Number(item?.consume_quantity || 0),
        inv_qty: invQty,
        pending_inv_qty: pendingQty,
        appt_service_id: item?.appt_service_id || '',
      });
    });
    const body = {
      patient_id: singleApptData?.patient_id,
      appointment_id: singleApptData?.id,
      bulk_service: bArr?.length > 0 ? bArr : null,
    };
    dispatch(AssignApptMyPkgs(body)).then(() => {
      dispatch(GetAssignedMyPkgs(singleApptData?.id));
    });
  };

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} md={3.3}>
          <Box sx={tabBox}>
            <Tabs value={value} onChange={handleChange} aria-label="aptservices">
              <Tab label="Packages" value={0} />
              <Tab label="Availed Packages" value={1} />
            </Tabs>
          </Box>
        </Grid>
        <Grid item xs={12} md={8.7} display="flex" justifyContent="flex-end" alignItems="end">
          {!viewOnly && value === 0 && (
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
        <Grid item xs={12}>
          {appointment_services?.view && selectedBulkServices?.length > 0 && (
            <TabPanel value={value} index={0}>
              <>
                <ApptBillingBulkServices />
                <Box width="100%" textAlign="right">
                  <Button
                    variant="outlined"
                    type="button"
                    sx={{
                      width: '6rem',
                      height: '2.2rem',
                    }}
                    onClick={() => handleApptPkgs()}
                  >
                    {t('save')}
                  </Button>
                </Box>
              </>
            </TabPanel>
          )}
        </Grid>
        <Grid item xs={12}>
          <TabPanel value={value} index={1}>
            {singlebillApptUsedList?.length > 0 && <ApptBillingUsedServicesPackages />}
          </TabPanel>
        </Grid>
      </Grid>
      {show1 && <BulkServicesModal open={show1} close={() => setShow1(false)} pType={pType} />}
    </>
  );
};

export default ApptMyPackages;
