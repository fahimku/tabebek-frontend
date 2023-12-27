import { Box, Tab, Tabs } from '@mui/material';
import React, { useEffect } from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import ServiceDetails from '../add-update-services/ServiceDetails';
import { TabPanel } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';

const AddUpdateServiceOld = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders, billing_invoices } = roleHasPermissionList;

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    // navigate(`/billings/${newValue}`);
    setValue(newValue);
  };
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/list" />
          {id ? t('Update Service') : t('Add Service')}
        </HeadTitle>
      </TitleWrapper>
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
          {billing_service_orders?.view && <Tab label="Details" value={0} />}
          {billing_invoices?.view && <Tab label="Settings" value={1} />}
        </Tabs>
      </Box>
      {billing_service_orders?.view && (
        <TabPanel value={value} index={0}>
          <Box sx={boxWrapper}>
            <ServiceDetails />
          </Box>
        </TabPanel>
      )}
      {billing_invoices?.view && (
        <TabPanel value={value} index={1}>
          <>Settings</>
        </TabPanel>
      )}
    </>
  );
};

export default AddUpdateServiceOld;
