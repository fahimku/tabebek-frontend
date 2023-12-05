import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Box from '@mui/material/Box';
import { a11yProps, TabPanel } from '../../../../components/ui/TabPanel';
import { useNavigate, useParams } from 'react-router-dom';
import MaterialRequestStep from './components/material-request/MaterialRequestStep';
import { useEffect } from 'react';
import RequestQuatationStep from './components/request-quotation/RequestQuotationStep';
import VendorQuotationStep from './components/vendor-quotation/VendorQuotationStep';
import PurchaseOrderStep from './components/purchase-orders/PurchaseOrderStep';

const PurchaseOrdersMain = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const [value, setValue] = useState(0);

  useEffect(() => {
    setValue(Number(id));
  }, []);

  const handleChange = (_, newValue) => {
    navigate(`/purchase-orders/${newValue}`);
    setValue(newValue);
  };

  return (
    <>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label="material request" {...a11yProps(0)} />
          <Tab label="request for quotation" {...a11yProps(1)} />
          <Tab label="vendor quotation" {...a11yProps(2)} />
          <Tab label="purchase order" {...a11yProps(3)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        <MaterialRequestStep />
      </TabPanel>
      <TabPanel value={value} index={1}>
        <RequestQuatationStep />
      </TabPanel>
      <TabPanel value={value} index={2}>
        <VendorQuotationStep />
      </TabPanel>
      <TabPanel value={value} index={3}>
        <PurchaseOrderStep />
      </TabPanel>
    </>
  );
};
export default PurchaseOrdersMain;
