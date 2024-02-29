import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Dropdown } from '@mui/joy';
import DropDowns from './DropDowns';
import AddressAndContact from './AddressAndContact';
import Terms from './Terms';
import MoreInfo from './MoreInfo';
import PurchaseInvoiceDetails from './PurchaseInvoiceDetails';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import Payments from './payments';

const AddUpdatePurchaseInvoice = () => {
  const { id } = useParams();

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <PurchaseInvoiceDetails />,
    },
    {
      Tab: <Tab label="Payments" value={1} />,
      TabPanel: <Payments />,
    },
    {
      Tab: <Tab label="Address & Contact" value={2} />,
      TabPanel: <AddressAndContact />,
    },
    {
      Tab: <Tab label="Terms" value={3} />,
      TabPanel: <Terms />,
    },
    {
      Tab: <Tab label="More Info" value={4} />,
      TabPanel: <MoreInfo />,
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
            <GoBack to="/buying/purchase-invoices" />
            {id ? t('Update Purchase Invoice') : t('Add Purchase Invoice')}
            <Box sx={{ ml: 1 }}>{handleStatus('New')}</Box>
          </HeadTitle>
        </TitleWrapper>
        <DropDowns />
        <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem>Links</MenuItem>
          <MenuItem>New Material Request</MenuItem>
          <MenuItem>Print</MenuItem>
        </DropDown>
      </Box>
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs.length > 0 &&
              tabs.map((v, i) => (
                <TabPanel value={valueTab} index={i}>
                  {v.TabPanel}
                </TabPanel>
              ))}
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdatePurchaseInvoice;
