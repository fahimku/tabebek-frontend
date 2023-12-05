import React, { useState } from "react";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";
import CaseSummary from "./CaseSummary";
import Cchpi from "./Cchpi";
import Diseases from "./Diseases";
import DocPatientEdu from "./DocPatientEdu";
import DocPatientImages from "./DocPatientImages";
import DocPatientPrescription from "./DocPatientPrescription";
import DocPatientServices from "./DocPatientServices";
import Nursing from "./Nursing";
import PhysicalExamination from "./PhysicalExamination";
import { a11yProps, TabPanel } from "../../../components/ui/TabPanel";

const AddUpdateDocPatientProfile = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (_, newValue) => {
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
          <Tab label="Case summary" {...a11yProps(0)} />
          <Tab label="Nursing" {...a11yProps(1)} />
          <Tab label="Cchpi" {...a11yProps(2)} />
          <Tab label="physical examination" {...a11yProps(3)} />
          <Tab label="diseases" {...a11yProps(4)} />
          <Tab label="services" {...a11yProps(5)} />
          <Tab label="prescription" {...a11yProps(6)} />
          <Tab label="images" {...a11yProps(7)} />
          <Tab label="patient education" {...a11yProps(8)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <CaseSummary />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <Nursing />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <Cchpi />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <PhysicalExamination />
      </TabPanel>
      <TabPanel value={value} index={4}>
        <Diseases />
      </TabPanel>
      <TabPanel value={value} index={5}>
        <DocPatientServices />
      </TabPanel>
      <TabPanel value={value} index={6}>
        <DocPatientPrescription />
      </TabPanel>
      <TabPanel value={value} index={7}>
        <DocPatientImages />
      </TabPanel>
      <TabPanel value={value} index={8}>
        <DocPatientEdu />
      </TabPanel>
    </>
  );
};
export default AddUpdateDocPatientProfile;
