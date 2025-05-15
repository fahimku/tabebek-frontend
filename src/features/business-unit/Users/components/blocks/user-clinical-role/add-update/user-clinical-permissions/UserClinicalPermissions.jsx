import { Box, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import React from 'react';
import { useState } from 'react';
import { TabPanel } from 'src/components/ui/TabPanel';
import UserServicePermissionForm from './user-service-permissions/UserServicePermissionForm';
import UserPackagePermissionForm from './user-package-permissions/UserPackagePermissionForm';
import UserServiceTypeTab from './user-service-type-table/index';
import { tabBox } from 'src/services/shared/sharedStyle';

const UserClinicalPermissions = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('Service Permissions'),
      TabPanel: <UserServicePermissionForm />,
      disabled: false,
      isShow: true,
    },
    {
      label: t('Package Permissions'),
      TabPanel: <UserPackagePermissionForm />,
      disabled: false,
      isShow: true,
    },
    {
      label: t('Service type Services'),
      TabPanel: <UserServiceTypeTab />,
      disabled: false,
      isShow: true,
    },
  ];

  return (
    <>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="s_p" className={'overflowAutoClass'}>
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <Tab label={v?.label} disabled={v?.disabled} value={i} />
            ))}
        </Tabs>
      </Box>
      {tabs
        ?.filter((j) => j?.isShow)
        ?.map((v, i) => (
          <TabPanel value={value} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
    </>
  );
};

export default UserClinicalPermissions;
