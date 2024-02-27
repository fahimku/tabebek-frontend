import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import RequestQuotationDetails from './VendorRequestDetails';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Dropdown } from '@mui/joy';
import DropDowns from './DropDowns';
import VendorRequestDetails from './VendorRequestDetails';
import AddressAndQuotation from './AddressAndQuotation';
import Terms from './Terms';
import MoreInfo from './MoreInfo';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const AddUpdateVendorQuotation = () => {
  const { id } = useParams();

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <VendorRequestDetails />,
    },
    {
      Tab: <Tab label="Address & Contact" value={1} />,
      TabPanel: <AddressAndQuotation />,
    },
    {
      Tab: <Tab label="Terms" value={2} />,
      TabPanel: <Terms />,
    },
    {
      Tab: <Tab label="More Info" value={3} />,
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
            <GoBack to="/buying/vendor-quotations" />
            {id ? t('Update Vendor Quotation') : t('Add Vendor Quotation')}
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

export default AddUpdateVendorQuotation;
