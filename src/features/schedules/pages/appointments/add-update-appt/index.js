import { Box, Grid, List, ListItem, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import DoubleCheckModal from '../../../components/DoubleCheckModal';
import AddTempPatient from '../../temporary-appointments/components/AddTempPatient';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useLocation, useNavigate } from 'react-router-dom';
import MuiDialog from 'src/components/form/MuiDialog';
import { tabBox } from 'src/services/shared/sharedStyle';
import ApptDetails from './simple-appt-details/ApptDetails';

const AddUpdateAppt = ({ open, close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const { appointmentData, singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment, appointment_invoice, appointment_receipt } = roleHasPermissionList;

  const [value, setValue] = useState(0);
  const [isConfirm, setIsConfirm] = useState({
    status: false,
    type: 2,
  });

  const handleAptBtn = (newValue) => {
    if (singlePackageServicesList?.length !== 0 && isConfirm?.type === 2) {
      setIsConfirm({
        status: true,
        type: 1,
      });
      setValue(1);
    } else {
      setIsConfirm({
        status: false,
        type: 2,
      });
      setValue(newValue);
    }
  };

  const handleClose = () => {
    close();
  };

  const handleChange = (_, newValue) => {
    switch (newValue) {
      case 0:
        handleAptBtn(newValue);
        break;
    }
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <ApptDetails />,
      isShow: false,
    },
    {
      label: 'Billings',
      TabPanel: <>Billing</>,
      isShow: !appointment?.view,
    },
  ];

  return (
    <>
      <MuiDialog open={open} close={() => handleClose()} title="Add Appointment" size="lg" height="37rem">
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="simple appt">
            {tabs?.map((v, i) => (
              <Tab disabled={v?.isShow} label={v?.label} value={i} />
            ))}
          </Tabs>
        </Box>

        {tabs?.map((v, i) => (
          <TabPanel disabled={v?.isShow} value={value} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
      </MuiDialog>

      {singlePackageServicesList?.length !== 0 && (
        <DoubleCheckModal
          open={isConfirm?.status}
          close={() =>
            setIsConfirm({
              status: false,
              type: 1,
            })
          }
        >
          <Grid item xs={12}>
            <List
              sx={{
                '& .MuiListItem-root': {
                  paddingTop: '0',
                  paddingLeft: '0',
                  paddingRight: '0',
                  color: 'red',
                  fontWeight: 'bold',
                },
              }}
            >
              <ListItem>- Service Code</ListItem>
              <ListItem>- Quantity</ListItem>
              <ListItem>- Description</ListItem>
              <ListItem>- Net Price</ListItem>
              {appointmentData?.patient_type !== 'Cash' && (
                <>
                  <ListItem>- Cheif Complaints</ListItem>
                  <ListItem>- ICD Code</ListItem>
                </>
              )}
            </List>
          </Grid>
        </DoubleCheckModal>
      )}
    </>
  );
};

export default AddUpdateAppt;
