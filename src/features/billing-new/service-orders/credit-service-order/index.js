import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { useLocation, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import { useSelector } from 'react-redux';

import CreditServiceOrderMain from './credit-service-order-detail';
import CreditSOHeader from './credit-service-order-detail/credit-service-order-header/CreditSOHeader';
import PatientCreditInfo from 'src/features/patients/components/PatientCreditInfo';

const CreditServiceOrder = () => {
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { singleCreditSOObj } = useSelector((state) => state.CreditServiceOrderSlice);
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);

  const tabDisabled = !id || singleCreditSOObj?.status === 'Draft';

  // console.log({singleCreditSOObj})

  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <CreditServiceOrderMain />,
      isShow: true,
    },
    {
      label: 'Credit',
      TabPanel: <PatientCreditInfo pId={soPatient?.patient_id?.id} />,
      isShow: true,
    },
    {
      label: 'Address & Contact',
      disabled: tabDisabled,
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Terms',
      disabled: tabDisabled,

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'More Info',
      disabled: tabDisabled,

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Connections',
      disabled: tabDisabled,

      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
  ];

  return (
    <>
      <CreditSOHeader />
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="service order">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                disabled={v?.disabled} // Ensure this is added
                sx={{
                  display: v?.isShow ? 'block' : 'none',
                }}
                value={i}
              />
            ))}
          </Tabs>
        </Box>
        {tabs?.map((v, i) => (
          <TabPanel
            sx={{
              display: v?.isShow ? 'block' : 'none',
            }}
            value={value}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

export default CreditServiceOrder;
