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
import InsuranceSoDiagnosis from './insurance-service-order-diagnosis';

const InsuranceServiceOrder = () => {
  const { fetchObj } = useSelector((state) => state?.ServiceOrderSlice);
  const [value, setValue] = useState(0);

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
      TabPanel: <PatientInsuranceInfo pId={fetchObj?.patient_id?.id} />,
      isShow: fetchObj?.patient_id?.bill_type === 'Insurance',
    },
    {
      label: 'Address & Contact',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Terms',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'More Info',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Connections',
      TabPanel: (
        <Box sx={boxWrapper}>
          <>Coming Soon</>
        </Box>
      ),
      isShow: true,
    },
    {
      label: 'Diagnosis',
      TabPanel: <InsuranceSoDiagnosis />,
      isShow: true,
    },
  ];

  return (
    <>
      <InsuranceSOHeader />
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

export default InsuranceServiceOrder;
