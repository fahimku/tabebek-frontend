import { Box, Tab, Tabs } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { TabPanel } from '../../../../components/ui/TabPanel';
import PendingBulkApts from './pending-bulk-apts/PendingBulkApts';
import CompletedBulkApts from './completed-bulk-apts/CompletedBulkApts';
import { HeadTitle, tabBox, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { handleCompleteResetFilters, handleResetFilters } from './config/BulkAppointmentSlice';
import { useDispatch } from 'react-redux';
import { useLocation, useNavigate } from 'react-router-dom';

const BulkAppointmentsMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  // Extract tab index from query params
  const queryParams = new URLSearchParams(location.search);
  const initialTab = parseInt(queryParams.get('tab')) || 0;

  const [value, setValue] = useState(initialTab);
  const [isShow, setIsShow] = useState(true);
  const [isCheck, setIsCheck] = useState(false);

  useEffect(() => {
    // Update URL query param whenever the tab changes
    navigate(`?tab=${value}`, { replace: true });
  }, [value, navigate]);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleFilter = () => {
    setIsShow(!isShow);
  };

  const handleRefresh = (listFunc) => {
    setIsShow(true);
    setIsCheck(!isCheck);
    if (value === 0) {
      dispatch(handleResetFilters());
    }
    if (value === 1) {
      dispatch(handleCompleteResetFilters());
    }
  };

  const tabs = [
    {
      label: t('pending'),
      TabPanel: <PendingBulkApts isShow={isShow} isCheck={isCheck} />,
    },
    {
      label: t('completed'),
      TabPanel: <CompletedBulkApts isShow={isShow} isCheck={isCheck} />,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/appointment" />
          {t('Bulk Appointment')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShow} handleFilter={handleFilter} handleRefresh={handleRefresh} />
        </Wrapper>
      </TitleWrapper>

      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="bulk appt">
          {tabs.map((v, i) => (
            <Tab key={i} label={v.label} value={i} />
          ))}
        </Tabs>
      </Box>
      {tabs.map((v, i) => (
        <TabPanel key={i} value={value} index={i}>
          {v.TabPanel}
        </TabPanel>
      ))}
    </>
  );
};

export default BulkAppointmentsMain;
