import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { boxWrapper, HeadTitle, tabBox, TitleWrapper } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import CreateBulkAppointments from '../components/CreateBulkAppointments';
import BulkConnections from '../pending-bulk-connections/BulkConnections';
import GoBack from 'src/components/ui/GoBack';

const AddPendingBulk = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <CreateBulkAppointments />,
      isShow: true,
    },
    {
      label: t('connections'),
      TabPanel: <BulkConnections />,
      isShow: true,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/bulk-appointment?tab=0" />
          {t('Create Bulk Appointment')} 
        </HeadTitle>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="add bulk">
            {tabs?.map((v, i) => (
              <Tab label={v?.label} value={i} />
            ))}
          </Tabs>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel value={value} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

export default AddPendingBulk;
