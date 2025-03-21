import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import RequestQuotationDetails from './AddupdateSalesInvoiceDetails';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Dropdown } from '@mui/joy';
import DropDowns from '../components/DropDowns';
import AddupdateSalesInvoiceDetails from './AddupdateSalesInvoiceDetails';
import AddressAndContacts from './AddressAndContacts';
import MuiChip from "src/components/form/MuiChip"
import Terms from './Terms';
import MoreInfo from './MoreInfo';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import Payments from './Payments';
import { useSelector } from 'react-redux';
import StatusChip from '../sales-invoice-table/StatusChip';

const AddUpdateSalesInvoice = () => {
  const { id } = useParams();

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);
  const { taxInvObj } = useSelector(state => state.SalesInvoiceSlice);

  const viewOnly = id && taxInvObj?.invoice_status === "Approved";
  const isDisabled = !id || taxInvObj?.invoice_status === "Draft";


  var invTitle = '';
  if (!id) {
    invTitle = "Add New Sales"
  } else if (id && taxInvObj?.invoice_status === "Draft") {
    invTitle = `Sales Invoice - ${taxInvObj?.draft_number}`
  } else if (id && taxInvObj?.invoice_status === "Approved") {
    invTitle = `Sales Invoice - ${taxInvObj?.invoice_number}`
  }

  const tabs = [
    {
      label: t("details"),
      isShow: true,
      TabPanel: <AddupdateSalesInvoiceDetails />,
    },
    {
      label: "Payments",
      disabled: isDisabled,
      TabPanel: <Payments />,
      isShow: true,
    },
    {
      label: "Contact & Address",
      TabPanel: <AddressAndContacts />,
      disabled: isDisabled,
      isShow: true
    },
    {
      label: "Terms",
      TabPanel: <Terms />,
      disabled: isDisabled,
      isShow: true
    },
    {
      label: "More Info",
      TabPanel: <MoreInfo />,
      disabled: isDisabled,
      isShow: true
    },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/sales/sales-invoices" />
            <Box marginRight={1}>{invTitle}</Box>
            {id || viewOnly ? taxInvObj?.id && <StatusChip row={taxInvObj} sales /> : <MuiChip label={t('new')} />}
            {/* {SOInvData?.zatca_status_info ? <ZStatus status={SOInvData?.zatca_status_info} /> : ''} */}
          </HeadTitle>
        </TitleWrapper>
        {/* <DropDowns /> */}
        <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        {/* three dot dropdown */}
        {/* <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem>Links</MenuItem>
          <MenuItem>New Material Request</MenuItem>
          <MenuItem>Print</MenuItem>
        </DropDown> */}
      </Box>


      <Box sx={boxWrapper} >
        <Box sx={tabBox} >
          <Tabs value={valueTab} onChange={handleChange} aria-label='basic tabs example'>
            {tabs?.map((v, i) => (
              <Tab
                label={v.label}
                disabled={v.disabled}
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
            value={valueTab}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
      </Box>


      {/* <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs?.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs?.length > 0 &&
              tabs?.map((v, i) => (

                <Tab
                  label={v?.label}
                  disabled={true}
                  sx={{
                    display: v?.isShow ? 'block' : 'none',
                  }}
                  value={i}
                />
              ))}
          </Grid> */}
      {/* </Grid>
      </Box> */}
    </>
  );
};

export default AddUpdateSalesInvoice;
