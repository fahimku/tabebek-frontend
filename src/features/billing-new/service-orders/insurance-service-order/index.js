import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import InsuranceSODetails from './insurance-service-order-detail/InsuranceSODetails';
import InsuranceSOHeader from './insurance-service-order-header/InsuranceSOHeader';
import PatientInsuranceInfo from 'src/features/patients/components/PatientInsuranceInfo';
import { useSelector } from 'react-redux';
import ServiceOrderConnections from '../service-order-connections';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';

const InsuranceServiceOrder = () => {
  const { soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { insSOObj } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const [value, setValue] = useState(0);

  const { id } = useParams();

  const tabDisabled = !id || insSOObj?.status === 'Draft';

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const tabs = [
    {
      label: 'Details',
      TabPanel: <InsuranceSODetails />,
      isShow: true,
    },
    {
      label: 'Insurance',
      TabPanel: <PatientInsuranceInfo pId={soPatient?.patient_id?.id} />,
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
      label: t('connections'),
      disabled: tabDisabled,

      TabPanel: <ServiceOrderConnections />,
      isShow: true,
    },
  ];

  return (
    <>
      <InsuranceSOHeader setValue={setValue} />
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={value} onChange={handleChange} aria-label="service order">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                disabled={v?.disabled}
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

export default InsuranceServiceOrder;
