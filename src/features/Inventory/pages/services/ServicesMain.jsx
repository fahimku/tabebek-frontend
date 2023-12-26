import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { HeadTitle, tabBox, TitleWrapper, boxWrapper } from '../../../../services/shared/sharedStyle';
import ArchivedServicesTable from './archived-services-table/ArchivedServicesTable';
import { TabPanel } from 'src/components/ui/TabPanel';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import ActiveServices from './active-services-table';

const ServicesMain = () => {
  const navigate = useNavigate();
  const { servicesList } = useSelector((state) => state.ServiceSlice);
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    // navigate(`/dimentions/${newValue}`);
    setValue(newValue);
  };

  const handleNewService = () => {
    navigate('/services/create');
  };

  const tabs = [
    {
      Tab: <Tab label={`${t('active')} (${servicesList?.total_active_service || 0})`} value={0} />,
      TabPanel: <ActiveServices />,
    },
    {
      Tab: <Tab label={`${t('active')} (${servicesList?.total_archived_service || 0})`} value={1} />,
      TabPanel: <ArchivedServicesTable />,
    },
  ];

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Services')}</HeadTitle>
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => handleNewService()}
          />
        </TitleWrapper>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
            {tabs?.map((v) => v.Tab)}
          </Tabs>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel value={value} index={i}>
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

export default ServicesMain;
