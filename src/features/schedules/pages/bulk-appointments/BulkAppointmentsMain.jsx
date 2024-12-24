import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel } from '../../../../components/ui/TabPanel';
import PendingBulkApts from './pending-bulk-apts/PendingBulkApts';
import CompletedBulkApts from './completed-bulk-apts/CompletedBulkApts';
import { HeadTitle, tabBox, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import GoBack from 'src/components/ui/GoBack';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import { handleCompleteResetFilters, handleResetFilters } from './config/BulkAppointmentSlice';
import { useDispatch } from 'react-redux';

const BulkAppointmentsMain = () => {
  const dispatch = useDispatch();
  const [value, setValue] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isCheck, setIsCheck] = useState(false);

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
      isShow: true,
    },
    {
      label: t('completed'),
      TabPanel: <CompletedBulkApts isShow={isShow} isCheck={isCheck} />,
      isShow: true,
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
    </>
  );
};

export default BulkAppointmentsMain;
