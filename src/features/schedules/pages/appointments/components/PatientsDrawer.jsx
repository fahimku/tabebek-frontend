import React, { useState } from 'react';
import { Box, InputBase, Tab, Tabs } from '@mui/material';
import { SideBarDrawer } from '../../../styles';
import SearchIcon from '@mui/icons-material/Search';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import PatientCard from './PatientCard';
import { useSelector } from 'react-redux';
import NoData from '../../../../../components/ui/NoData';
import { TabPanel, a11yProps } from '../../../../../components/ui/TabPanel';

const PatientsDrawer = ({ open }) => {
  const { aptList, classAppts } = useSelector((state) => state.AppointmentSlice);
  // console.log(aptList);

  const existingArr = aptList?.filter((item) => item?.patient_file_type === 'Permanent') || [];
  const newArr = aptList?.filter((item) => item?.patient_file_type !== 'Permanent') || [];

  const [searchQuery, setSearchQuery] = useState('');
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <>
      <SideBarDrawer variant="persistent" anchor="left" open={open}>
        <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example" sx={tabStyle}>
            <Tab label={`existing(${existingArr?.length})`} {...a11yProps(0)} sx={tabStyle} />
            <Tab label={`new(${newArr?.length})`} {...a11yProps(0)} {...a11yProps(1)} sx={tabStyle} />
          </Tabs>
        </Box>
        <Box padding="5px">
          <Box className="searchBox">
            <InputBase
              className="inputBaseStyle"
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <MuiIcon statusImage={<SearchIcon />} />
          </Box>
        </Box>
        <Box className="upperWrapper">
          <TabPanel value={value} index={0}>
            {existingArr?.length !== 0 ? (
              existingArr
                ?.filter((item) => {
                  const fName = item?.patient_information?.first_name || '';
                  const mName = item?.patient_information?.middle_name || '';
                  const faName = item?.patient_information?.family_name || '';
                  const patientName = `${fName} ${mName} ${faName}`;

                  if (searchQuery === '') {
                    return item;
                  } else if (patientName?.toLowerCase().includes(searchQuery?.toLowerCase())) {
                    return item;
                  } else if (Number(item?.patient_mrn) === Number(searchQuery)) {
                    return item;
                  } else if (Number(item?.appointment_id) === Number(searchQuery)) {
                    return item;
                  }
                })
                .map((item) => <PatientCard patientData={item} />)
            ) : (
              <NoData value="existing Patients" />
            )}
          </TabPanel>
          <TabPanel value={value} index={1}>
            {newArr?.length !== 0 ? (
              newArr
                ?.filter((item) => {
                  const fName = item?.patient_information?.first_name || '';
                  const mName = item?.patient_information?.middle_name || '';
                  const faName = item?.patient_information?.family_name || '';
                  const patientName = `${fName} ${mName} ${faName}`;

                  if (searchQuery === '') {
                    return item;
                  } else if (patientName?.toLowerCase().includes(searchQuery?.toLowerCase())) {
                    return item;
                  } else if (Number(item?.patient_mrn) === Number(searchQuery)) {
                    return item;
                  } else if (Number(item?.appointment_id) === Number(searchQuery)) {
                    return item;
                  }
                })
                .map((item) => <PatientCard patientData={item} />)
            ) : (
              <NoData value="new Patients" />
            )}
          </TabPanel>
        </Box>
      </SideBarDrawer>
    </>
  );
};

export default PatientsDrawer;

const tabStyle = {
  justifyContent: 'center',
  width: '100%',
  '& .MuiTab-root': {
    width: '50%',
  },
};

{
  /* <Box className="lowerWrapper">
          {type === "active" ? (
            aptList?.existing_patient?.length !== 0 ? (
              aptList?.existing_patient
                ?.filter((item) => {
                  if (searchQuery === "") {
                    return item;
                  } else if (
                    item?.patient_name
                      ?.toLowerCase()
                      .includes(searchQuery?.toLowerCase())
                  ) {
                    return item;
                  } else if (item?.patient_mrn === searchQuery) {
                    return item;
                  } else if (item?.patient_id === Number(searchQuery)) {
                    return item;
                  }
                })
                .map((item) => <PatientCard patientData={item} />)
            ) : (
              <NoData value="Patients" />
            )
          ) : aptList?.new_patient?.length !== 0 ? (
            aptList?.new_patient?.map((item) => (
              <>{item?.patient_name}</>
            ))
          ) : (
            <NoData value="Patients" />
          )}
        </Box> */
}
