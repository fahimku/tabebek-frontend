import React, { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
// import { useSelector } from 'react-redux';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import ClassApptPatients from './ClassApptPatients';
import ClassApptDetails from './ClassApptDetails';
import ClassApptServices from './ClassApptServices';
import { GetSingleClassAppt } from '../config/ClassApptApi';

const AddUpdateClassAppointment = ({ open, close, id }) => {
  const dispatch = useDispatch();
  //   const { openClassAppt } = useSelector((state) => state.ApptClassSlice);

  const [value, setValue] = useState(0);

  useEffect(() => {
    dispatch(GetSingleClassAppt(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          console.log(data?.data);
        }
      });
  }, []);

  const handleChange = (_, newValue) => {
    // navigate(`/dimentions/${newValue}`);
    setValue(newValue);
  };

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <ClassApptDetails id={id} />,
    },
    {
      Tab: <Tab label="Patients" value={1} />,
      TabPanel: <ClassApptPatients />,
    },
    {
      Tab: <Tab label="Services" value={2} />,
      TabPanel: <ClassApptServices />,
    },
  ];
  return (
    <>
      <MuiDialog open={open} close={close} title="Class Appointment" size="lg" height="37rem">
        <Box
          sx={{
            borderBottom: 1,
            borderColor: 'divider',
            '& .MuiTab-root': {
              textTransform: 'capitalize',
            },
          }}
        >
          <Tabs value={value} onChange={handleChange} aria-label="class appt">
            {tabs?.map((v) => v.Tab)}
          </Tabs>
        </Box>

        {tabs?.map((v, i) => (
          <TabPanel value={value} index={i}>
            {v.TabPanel}
          </TabPanel>
        ))}
      </MuiDialog>
    </>
  );
};

export default AddUpdateClassAppointment;
