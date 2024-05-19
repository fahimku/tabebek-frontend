import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
// import { useSelector } from 'react-redux';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import ClassApptPatients from './ClassApptPatients';
import ClassApptDetails from './ClassApptDetails';
import ClassApptServices from './ClassApptServices';
import { tabBox } from 'src/services/shared/sharedStyle';
import WaitingAppointmentMain from './WaitingAppointments';

const AddUpdateClassAppointment = ({ open, close, id }) => {
  const dispatch = useDispatch();

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    // navigate(`/dimentions/${newValue}`);
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <ClassApptDetails id={id} close={close} />,
      isShow: false,
    },
    {
      label: 'Patients',
      TabPanel: <ClassApptPatients />,
      isShow: false,
    },
    // {
    //   label: 'Services',
    //   TabPanel: <ClassApptServices />,
    //   isShow: false,
    // },
    {
      label: 'Waiting Appointments',
      TabPanel: <WaitingAppointmentMain />,
      isShow: false,
    },
  ];

  return (
    <>
      <MuiDialog open={open} close={close} title="Class Appointment" size="md" height="37rem">
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="class appt">
            {tabs?.map((v, i) => (
              <Tab disabled={v?.isShow} label={v?.label} value={i} />
            ))}
          </Tabs>
        </Box>

        {tabs?.map((v, i) => (
          <TabPanel disabled={v?.isShow} value={value} index={i}>
            {v.TabPanel}
          </TabPanel>
        ))}
      </MuiDialog>
    </>
  );
};

export default AddUpdateClassAppointment;
