import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { useSelector } from 'react-redux';
import { useParams } from 'react-router-dom';
import ServiceDetails from './ServiceDetails';
import { TabPanel } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import AssignedBusinessUnits from './AssignedBusinessUnits';
import AssignedDiagnosis from './AssignedDiagnosis';
import AssignedConsentForms from './AssignedConsentForms';
import ServiceSettings from './ServiceSettings';
import Settings from './Settings';

const AddUpdateService = () => {
  const { id } = useParams();
  const { isServiceClone, singleService } = useSelector((state) => state.ServiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders, billing_invoices } = roleHasPermissionList;

  const [value, setValue] = useState(0);
  const [addedRecord, setAddedRecord] = useState(null);
  const [isEnableForClService, setIsEnableForClService] = useState(true);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: (
        <ServiceDetails
          setIsEnableForClService={setIsEnableForClService}
          setAddedRecord={setAddedRecord}
          addedRecord={addedRecord}
          handleChange={handleChange}
        />
      ),
      isAllow: billing_service_orders?.view,
    },
    {
      Tab: (
        <Tab
          disabled={
            isServiceClone ? isEnableForClService : id ? false : isServiceClone ? false : addedRecord ? false : true
          }
          label="Settings"
          value={1}
        />
      ),
      TabPanel: <Settings handleChange={handleChange} setAddedRecord={setAddedRecord} addedRecord={addedRecord} />,
      isAllow: billing_invoices?.view,
    },
    {
      Tab: (
        <Tab
          disabled={isServiceClone ? isEnableForClService : !id && !isServiceClone}
          label="Assign Business Units"
          value={2}
        />
      ),
      TabPanel: <AssignedBusinessUnits handleChange={handleChange} />,
      isAllow: billing_invoices?.view,
    },
    {
      Tab: (
        <Tab
          disabled={isServiceClone ? isEnableForClService : !id && !isServiceClone}
          label="Assign Consent Forms"
          value={3}
        />
      ),
      TabPanel: <AssignedConsentForms handleChange={handleChange} />,
      isAllow: billing_invoices?.view,
    },
    {
      Tab: (
        <Tab
          disabled={isServiceClone ? isEnableForClService : !id && !isServiceClone}
          sx={{
            display: 'none',
          }}
          label="Assign Diagnosis"
          value={5}
        />
      ),
      TabPanel: <AssignedDiagnosis handleChange={handleChange} />,
      isAllow: billing_invoices?.view,
    },
  ];
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/list" />
          {id ? t('Update Service') : t('Add Service')}
        </HeadTitle>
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

export default AddUpdateService;
