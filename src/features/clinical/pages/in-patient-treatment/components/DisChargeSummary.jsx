import React from "react";
import { useState } from "react";
import { Box, Tab, Tabs } from "@mui/material";
import { useLocation, useNavigate } from "react-router-dom";
import { TabPanel, a11yProps } from "../../../../../components/ui/TabPanel";
import TemplateDetails from "./utils/TemplateDetails";
import MedicationSec from "./utils/MedicationSec";
import InvestigationReport from "./utils/InvestigationReport";

const DisChargeSummary = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const aptId = pathname?.split("/")[3];
  const patientId = pathname?.split("/")[4];

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    navigate(`/clinical/patient-view/${aptId}/${patientId}`);
    setValue(newValue);
  };
  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
        <Tabs
          value={value}
          onChange={handleChange}
          aria-label="basic tabs example"
        >
          <Tab label="Template Details" {...a11yProps(0)} />
          <Tab label="Medication" {...a11yProps(1)} />
          <Tab label="Investigation Report" {...a11yProps(1)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <TemplateDetails />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <MedicationSec />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <InvestigationReport />
      </TabPanel>
    </>
  );
};

export default DisChargeSummary;
