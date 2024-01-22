import { Box, Tab, Tabs } from '@mui/material';
import React, { useState } from 'react';
import { TabPanel } from '../../components/ui/TabPanel';
import Receipts from './components/Receipts';
import ServiceOrders from './components/ServiceOrders';
import { useNavigate, useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useSelector } from 'react-redux';
// import Invoices from './components/Invoices';
import PerformaInvoices from './components/PerformaInvoices';
import CreditNotes from './components/CreditNotes';

const BillingMain = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders, billing_invoices, billing_performa_invoice, billing_payment, billing_credit_notes } =
    roleHasPermissionList;

  const [value, setValue] = useState(Number(id));

  useEffect(() => {
    setValue(Number(id));
  }, []);

  const handleChange = (_, newValue) => {
    navigate(`/billings/${newValue}`);
    setValue(newValue);
  };

  return (
    <>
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
          {billing_service_orders?.view && <Tab label="Service Orders" value={0} />}
          {billing_invoices?.view && <Tab label="Invoices" value={1} />}
          {billing_payment?.view && <Tab label="Payments" value={3} />}
          {/* {billing_performa_invoice?.view && <Tab label="Proforma Invoices" value={2} />} */}
          {billing_credit_notes?.view && <Tab label="Credit Notes" value={4} />}
        </Tabs>
      </Box>
      {billing_service_orders?.view && (
        <TabPanel value={value} index={0}>
          <ServiceOrders />
        </TabPanel>
      )}
      {billing_invoices?.view && (
        <TabPanel value={value} index={1}>
          {/* <Invoices /> */}
        </TabPanel>
      )}
      {billing_payment?.view && (
        <TabPanel value={value} index={3}>
          <Receipts />
        </TabPanel>
      )}
      {/* {billing_performa_invoice?.view && (
        <TabPanel value={value} index={2}>
          <PerformaInvoices />
        </TabPanel>
      )} */}
      {billing_credit_notes?.view && (
        <TabPanel value={value} index={4}>
          <CreditNotes />
        </TabPanel>
      )}
    </>
  );
};

export default BillingMain;
