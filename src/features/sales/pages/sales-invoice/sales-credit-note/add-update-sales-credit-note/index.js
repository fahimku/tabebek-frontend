import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams } from 'react-router-dom';
import { Box, Grid, IconButton, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';
import StatusChip from '../../../../../billing/blocks/invoice-blocks/invoice-table/StatusChip';
import SalesCreditNoteDetails from './SalesCreditNoteDetails';

const AddUpdateSalesCreditNote = () => {
  const { id } = useParams();

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);
  const { salesCNObj } = useSelector((state) => state.SalesCNSlice);

  const viewOnly = id && salesCNObj?.invoice_status === 'Approved';

  var invTitle = '';
  if (!id) {
    invTitle = 'Sales Credit Note';
  } else if (id && salesCNObj?.invoice_status === 'Draft') {
    invTitle = `Sales Credit Note - ${salesCNObj?.id}`;
  } else if (id && salesCNObj?.invoice_status === 'Approved') {
    invTitle = `Sales Credit Note - ${salesCNObj?.id}`;
  }

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <SalesCreditNoteDetails />,
    },
    {
      Tab: <Tab label="Payments" value={1} />,
      TabPanel: <>Coming Soon...</>,
    },
    {
      Tab: <Tab label="Connections" value={2} />,
      TabPanel: <>Coming Soon...</>,
    },
    {
      Tab: <Tab label="Contact & Address" value={2} />,
      TabPanel: <>Coming Soon...</>,
    },
    {
      Tab: <Tab label="Terms" value={3} />,
      TabPanel: <>Coming Soon...</>,
    },
    {
      Tab: <Tab label="More Info" value={4} />,
      TabPanel: <>Coming Soon...</>,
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
            {id || viewOnly ? salesCNObj?.id && <StatusChip row={salesCNObj} sales /> : <MuiChip label={t('new')} />}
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
      <Box sx={boxWrapper}>
        <Box sx={tabBox}>
          <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
            {tabs.length > 0 && tabs?.map((v) => v.Tab)}
          </Tabs>
        </Box>

        <Grid marginTop container spacing={2}>
          <Grid item xs={12}>
            {tabs?.length > 0 &&
              tabs?.map((v, i) => (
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

export default AddUpdateSalesCreditNote;
