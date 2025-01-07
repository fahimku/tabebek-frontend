import React, { useEffect, useRef, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { HeadTitle, tabBox, TitleWrapper } from '../../../../services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import ActiveServices from './active-services-table';
import ArchivedServices from './archived-services-table';
import { useDispatch } from 'react-redux';
import { BUServiceClassification, ServiceType } from './config/ServicesApi';
import GoBack from 'src/components/ui/GoBack';
import OptionsDropdown from './components/OptionsDropdown';
import { handleServiceClone, handleServiceSingleInvestigation } from './config/ServiceSlice';
import ExpiredService from './expired-service-table';

const ServicesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { servicesList } = useSelector((state) => state.ServiceSlice);
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(ServiceType());
    dispatch(BUServiceClassification());
  }, []);

  const handleChange = (_, newValue) => {
    if (servicesList?.success) {
      setValue(newValue);
    }
  };

  const handleNewService = () => {
    dispatch(handleServiceClone(null));
    dispatch(
      handleServiceSingleInvestigation({
        check: 'reset',
      })
    );
    navigate('/services/create');
  };

  const tabs = [
    {
      Tab: <Tab label={`${t('active')} (${servicesList?.total_active_service || 0})`} value={0} />,
      TabPanel: <ActiveServices />,
    },
    {
      Tab: <Tab label={`${t('Archived')} (${servicesList?.total_archived_service || 0})`} value={1} />,
      TabPanel: <ArchivedServices />,
    },
    {
      Tab: <Tab label={` ${t("Expired")} (${servicesList?.total_expiry_service || 0})`} value={2} />,
      TabPanel: <ExpiredService />
    }
  ];

  return (
    <>
      <TitleWrapper>
        <GoBack to="/services" />
        <HeadTitle>{t('services')}</HeadTitle>
        <MuiSubmitBtn
          text={t('new')}
          type="button"
          width="5rem"
          height="2rem"
          textSize="16px"
          startIcon={<AddIcon />}
          onClick={() => handleNewService()}
        />
        <OptionsDropdown value={value} />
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
    </>
  );
};

export default ServicesMain;
