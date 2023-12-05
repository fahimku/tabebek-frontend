import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Tab, Tabs } from '@mui/material';

// custom imports
import { TabPanel } from '../../../../components/ui/TabPanel';
import DepartmentIndex from './pages/departments/DepartmentIndex';
import ProjectsIndex from './pages/projects/ProjectsIndex';
import LocationsIndex from './pages/locations/LocationsIndex';
import EmployeeMain from './pages/employee/EmployeeMain';

const DimentionsIndex = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [value, setValue] = useState(0);

  useEffect(() => {
    setValue(0);
  }, []);

  const handleChange = (_, newValue) => {
    // navigate(`/dimentions/${newValue}`);
    setValue(newValue);
  };

  const tabs = [
    {
      Tab: <Tab label="Department" value={0} />,
      TabPanel: <DepartmentIndex />,
    },
    {
      Tab: <Tab label="Projects" value={1} />,
      TabPanel: <ProjectsIndex />,
    },
    {
      Tab: <Tab label="Locations" value={2} />,
      TabPanel: <LocationsIndex />,
    },
    {
      Tab: <Tab label="Employee" value={3} />,
      TabPanel: <EmployeeMain />,
    },
  ]

  return (
    <>
      <Box
        sx={{
          borderBottom: 1,
          borderColor: 'divider',
          '& .MuiTab-root': {
            textTransform: 'capitalize',
          },
        }}
      >
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          {tabs.length > 0 && tabs.map((v) => v.Tab)}
        </Tabs>
      </Box>

      {tabs.length > 0 && tabs.map((v, i) =>
        <TabPanel value={value} index={i}>
          {v.TabPanel}
        </TabPanel>
      )}

    </>
  );
};

export default DimentionsIndex;
