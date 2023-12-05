import * as React from 'react';
import PropTypes from 'prop-types';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import DocFiles from '../utils/documentComponents/DocFiles';
import ClinicalNotes from '../utils/documentComponents/ClinicalNotes';
import SignedConsentForms from '../utils/documentComponents/SignedConsentForms';
import RadiologyFiles from '../utils/documentComponents/RadiologyFiles';
import GeneralDocuments from '../../../components/ui/GeneralDocuments';
import BasicList from '../utils/patient-financial-info-modals/DummyList';

function TabPanel(props) {
  const { children, value, index, ...other } = props;

  return (
    <div
      role="tabpanel"
      hidden={value !== index}
      id={`simple-tabpanel-${index}`}
      aria-labelledby={`simple-tab-${index}`}
      {...other}
    >
      {value === index && (
        <Box
        // sx={{ p: 3 }}
        >
          <Typography>{children}</Typography>
        </Box>
      )}
    </div>
  );
}

TabPanel.propTypes = {
  children: PropTypes.node,
  index: PropTypes.number.isRequired,
  value: PropTypes.number.isRequired,
};

function a11yProps(index) {
  return {
    id: `simple-tab-${index}`,
    'aria-controls': `simple-tabpanel-${index}`,
  };
}

export default function PatientDocuments() {
  const [value, setValue] = React.useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  return (
    <Box sx={{ width: '100%' }}>
      {/* <BasicList /> */}
      <GeneralDocuments type="patient_document" name={true} compType="Patient" />
      {/* <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Files" {...a11yProps(0)} />
          <Tab label="Clinical Notes" {...a11yProps(1)} />
          <Tab label="Radiology Files" {...a11yProps(2)} />
          <Tab label="Signed Consent Forms" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <GeneralDocuments type="patient_document" name={true} />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <ClinicalNotes />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <RadiologyFiles />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <SignedConsentForms />
      </TabPanel> */}
    </Box>
  );
}
