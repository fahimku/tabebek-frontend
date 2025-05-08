import { Box, Tab, Tabs } from '@mui/material';
import React, { useEffect } from 'react';
import { useState } from 'react';
import { useSelector } from 'react-redux';
import { useNavigate, useParams, useHistory } from 'react-router-dom';
import { TabPanel } from 'src/components/ui/TabPanel';
import { HeadTitle, TitleWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';
import PackageDetails from '../PackageDetails';
import PackageSettings from '../PackageSettings';
import PackageAssignedBusinessUnits from '../PackageAssignedBusinessUnits';
import AssignedPackageConsentForms from '../AssignedPackageConsentForms';
import AssignedForms from '../../../services/add-update-services/ServiceForm/AssignedForms';

const AddUpdatePackage = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const { isPackageClone } = useSelector((state) => state.PackagesSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders, billing_invoices } = roleHasPermissionList;

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => { 
    setValue(newValue); 
  };

  const tabs = [
    {
      Tab: <Tab label={t('Details')} value={0} />,
      TabPanel: <PackageDetails {...{ handleChange }} />,
      isAllow: billing_service_orders?.view,
    },
    {
      Tab: (
        <Tab
          disabled={!id && !isPackageClone}
          sx={{
            display: 'none',
          }}
          label={t('settings')}
          value={1}
        />
      ),
      TabPanel: <PackageSettings />,
      isAllow: billing_invoices?.view,
    },
    {
      Tab: <Tab disabled={!id && !isPackageClone} label={t('assign_business_units')} value={2} />,
      TabPanel: <PackageAssignedBusinessUnits />,
      isAllow: billing_invoices?.view,
    },
    {
      Tab: <Tab disabled={!id && !isPackageClone} label={t('forms')} value={3} />,
      TabPanel: <AssignedForms  type="package"/>,
      isAllow: billing_invoices?.view,
    },
  ];

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/packages/list" />
          {id ? t('update_package') : t('add_package')}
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

export default AddUpdatePackage;
