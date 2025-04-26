import React, { useEffect, useState } from 'react';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
import AllServices from './AllServices';
import AllPackages from './AllPackages';
import AssignedServices from './AssignedServices';
import AssignedPackages from './AssignedPackages';
import { useSelector } from 'react-redux';
import { tabBox } from 'src/services/shared/sharedStyle';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import { t } from 'i18next';
import ApptCreditServices from './ApptCreditServices';
import ApptCreditPackages from './ApptCreditPackages';
import ApptInsuranceServices from './ApptInsuranceServices';
import ApptInsurancePackages from './ApptInsurancePackages';

const BillingServicesPackagesModal = ({ open, close, pType, c_id, isAdded, p_gender, docArr, clinical }) => {
  const { apptModalDetails, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  var isSimpleSer = clinical ? singleApptData?.staff_id?.allow_service : apptModalDetails?.staff_id?.allow_service;
  var isSimplePkg = clinical ? singleApptData?.staff_id?.allow_package : apptModalDetails?.staff_id?.allow_package;
  var isAssignSer =
    pType === 'Cash' &&
    (apptModalDetails?.staff_id?.allow_assign_service ||
      false ||
      apptModalDetails?.staff_id?.allow_assign_package ||
      false);
  var isAssignPkg =
    pType === 'Cash' &&
    (apptModalDetails?.staff_id?.allow_assign_service ||
      false ||
      apptModalDetails?.staff_id?.allow_assign_package ||
      false);

  const tabs = [
    {
      label: t('assigned_services'),
      TabPanel: <AssignedServices isAdded={isAdded} c_id={c_id} />,
      isShow: isAssignSer,
    },
    {
      label: t('assigned_packages'),
      TabPanel: <AssignedPackages isAdded={isAdded} c_id={c_id} />,
      isShow: isAssignPkg,
    },
    {
      label: t('Credit Services'),
      TabPanel: <ApptCreditServices isAdded={isAdded} c_id={c_id} />,
      isShow: pType === 'Credit',
    },
    {
      label: t('Credit Packages'),
      TabPanel: <ApptCreditPackages isAdded={isAdded} c_id={c_id} />,
      isShow: pType === 'Credit',
    },
    {
      label: t('Insurance Services'),
      TabPanel: <ApptInsuranceServices isAdded={isAdded} c_id={c_id} />,
      isShow: pType === 'Insurance',
    },
    {
      label: t('Insurance Packages'),
      TabPanel: <ApptInsurancePackages isAdded={isAdded} c_id={c_id} docArr={docArr} p_gender={p_gender} />,
      isShow: pType === 'Insurance',
    },
    {
      label: t('services'),
      TabPanel: <AllServices isAdded={isAdded} c_id={c_id} />,
      // isShow: true,
      isShow: isSimpleSer,
    },
    {
      label: t('Packages'),
      TabPanel: <AllPackages isAdded={isAdded} c_id={c_id} />,
      // isShow: true,
      isShow: isSimplePkg,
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
