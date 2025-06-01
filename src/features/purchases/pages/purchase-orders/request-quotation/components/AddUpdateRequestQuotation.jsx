import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams, useNavigate } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs, ListItemText } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import RequestQuotationDetails from './RequestQuotationDetails';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Dropdown } from '@mui/joy';
import DropDowns from './DropDowns';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiChip from 'src/components/form/MuiChip';
import { useSelector } from 'react-redux';

export const handleReqForQoutStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }
  return (
      <>
        {status ? (
          <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? t('Approved') : t(status)} />
        ) : (
          ''
        )}
      </>
    );
}
const AddUpdateRequestQuotation = ({ isViewOnly }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { singleRequestQuotation } = useSelector(state => state.RequestQuotationSlice);


  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <RequestQuotationDetails isViewOnly={isViewOnly} />,
    },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  const createVendorQuotation = () => {
    navigate("/buying/vendor-quotations/add", {
      state: {
        quotation_id: singleRequestQuotation?.id
      }
    })
  }
  
  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/buying/request-for-quotation" />
            {id ? singleRequestQuotation?.status !== "Draft" ? t("Request For Quotation"): t('Update Request For Quotation') : t('Add Request For Quotation')}
            <Box sx={{ ml: 1 }}>{handleReqForQoutStatus(  id ? singleRequestQuotation?.status : 'New')}</Box>
          </HeadTitle>
        </TitleWrapper>
        {/* <DropDowns /> */}
        <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          {/* <MenuItem>Links</MenuItem>
          <MenuItem>New Material Request</MenuItem>*/}
          <MenuItem>Print</MenuItem> 
          {singleRequestQuotation?.status === "Approved" && (
              <>
              <MenuItem onClick={createVendorQuotation}>
                <ListItemText>
                  Create Vendor Quotation
                </ListItemText>
              </MenuItem>
              </>
            )} 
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

export default AddUpdateRequestQuotation;
