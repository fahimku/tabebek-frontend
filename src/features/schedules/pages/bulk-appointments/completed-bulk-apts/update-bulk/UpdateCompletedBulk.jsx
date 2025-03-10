import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { boxWrapper, HeadTitle, tabBox, TitleWrapper } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import UpdateBulkAppoint from '../components/UpdateBulkAppoint';
import CompletedBulkConnections from '../completed-bulk-connections/CompletedBulkConnections';
import { useSelector } from 'react-redux';
import { Print } from '@mui/icons-material';
import { IconButton } from '@mui/material';
import { BulkPrintComp } from '../components/CompletedBulkTable';

const UpdateCompletedBulk = () => {
  const [value, setValue] = useState(0);

  const { singleCompletedBulk } = useSelector(state => state.BulkAppointmentSlice);

  console.log({ singleCompletedBulk })

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <UpdateBulkAppoint />,
      isShow: true,
    },
    {
      label: t('connections'),
      TabPanel: <CompletedBulkConnections />,
      isShow: true,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/bulk-appointment?tab=1" />
          {t(`BLK - ${singleCompletedBulk?.bulk_number}`)}
        </HeadTitle>
        <BulkPrintComp row={singleCompletedBulk} />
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

export default UpdateCompletedBulk;
