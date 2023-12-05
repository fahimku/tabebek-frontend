import { Box, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { TabPanel } from 'src/components/ui/TabPanel';
import UserServicePermissionForm from './user-service-permissions/UserServicePermissionForm';
import UserPackagePermissionForm from './user-package-permissions/UserPackagePermissionForm';

const UserClinicalPermissions = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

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
          <Tab label={t('Service Permissions')} value={0} />
          <Tab label={t('Package Permissions')} value={1} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <UserServicePermissionForm />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <UserPackagePermissionForm />
      </TabPanel>
    </>
  );
};

export default UserClinicalPermissions;
