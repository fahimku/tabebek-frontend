import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import CashSODetails from './cash-service-order-detail/CashSODetails';
import CashSOHeader from './cash-service-order-header/CashSOHeader';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import ServiceOrderConnections from '../service-order-connections';

const CashServiceOrder = () => {
  const [value, setValue] = useState(0);
  const { soPatient, serviceOrderPatientList } = useSelector((state) => state?.ServiceOrderSlice);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: t('details'),
      TabPanel: <CashSODetails />,
      isShow: true,
    },
    {
      label: t('address_and_contact'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('terms'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('more_info'),
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: t('connections'),
      TabPanel: <ServiceOrderConnections />,
      isShow: true,
    },
    {
      label: t('Forms'),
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
      <CashSOHeader setValue={setValue} />
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="service order">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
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

export default CashServiceOrder;
