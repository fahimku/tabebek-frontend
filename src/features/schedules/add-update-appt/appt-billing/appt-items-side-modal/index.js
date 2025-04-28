import React, { useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import AssignedServices from './AssignedServices';
import AssignedPackages from './AssignedPackages';
import AllServices from './AllServices';
import AllPackages from './AllPackages';
import ApptInsuranceServices from './ApptInsuranceServices';
import ApptInsurancePackages from './ApptInsurancePackages';
import ApptCreditServices from './ApptCreditServices';
import ApptCreditPackages from './ApptCreditPackages';

const BillingServicesPackagesModal = ({ open, close, apptRelatedObj, isAdded }) => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('assigned_services'),
      TabPanel: <AssignedServices isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.isAssignSer,
    },
    {
      label: t('assigned_packages'),
      TabPanel: <AssignedPackages isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.isAssignPkg,
    },
    {
      label: t('Insurance Services'),
      TabPanel: <ApptInsuranceServices isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.pType === 'Insurance',
    },
    {
      label: t('Insurance Packages'),
      TabPanel: <ApptInsurancePackages isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.pType === 'Insurance',
    },
    {
      label: t('Credit Services'),
      TabPanel: <ApptCreditServices isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.pType === 'Credit',
    },
    {
      label: t('Credit Packages'),
      TabPanel: <ApptCreditPackages isAdded={isAdded} />,
      isShow: apptRelatedObj?.pType === 'Credit',
    },
    {
      label: t('services'),
      TabPanel: <AllServices isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.isSimpleSer,
    },
    {
      label: t('Packages'),
      TabPanel: <AllPackages isAdded={isAdded} apptRelatedObj={apptRelatedObj} />,
      isShow: apptRelatedObj?.isSimplePkg,
    },
  ];

  return (
    <MuiSideModal open={open} close={close} title={t('services_packages')} width={40}>
      <Box sx={tabBox}>
        <Tabs value={value} onChange={handleChange} aria-label="s_p">
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <Tab label={v?.label} value={i} />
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
    </MuiSideModal>
  );
};

export default BillingServicesPackagesModal;
