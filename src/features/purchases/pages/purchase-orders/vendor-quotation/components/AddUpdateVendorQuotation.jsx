import React, { useState } from 'react';
import { t } from 'i18next';
import { useParams,useNavigate } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs, ListItemText } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import VendorRequestDetails from './VendorRequestDetails';
import AddressAndQuotation from './AddressAndQuotation';
import Terms from './Terms';
import MoreInfo from './MoreInfo';
// import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import { useSelector } from 'react-redux';
import MuiChip from 'src/components/form/MuiChip';

export const handleStatus = (status) => {
  var color = '';
  var bgColor = '';
  if (status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'Completed' || status === 'Approved') {
    color = 'rgb(17, 141, 87)';
    bgColor = 'rgba(34, 197, 94, 0.16)';
  } else if (status === 'To Deliver and Bill' || status === 'To Deliver' || status === 'To Bill') {
    color = '#9c4621';
    bgColor = '#fff5f0';
  } else if (status === 'Cancelled') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Reviewed') {
    color = 'rgb(243 206 25)';
    bgColor = 'rgb(255 239 97 / 26%)';
  } else if (status === 'In-Process') {
    color = 'rgb(183, 110, 0)';
    bgColor = 'rgba(255, 171, 0, 0.16)';
  } else if (status === 'Rejected') {
    color = 'rgb(183, 29, 24)';
    bgColor = 'rgba(255, 86, 48, 0.16)';
  } else if (status === 'Not Required') {
    color = '';
    bgColor = '';
  } else {
    color = 'rgb(99, 115, 129)';
    bgColor = 'rgba(145, 158, 171, 0.16)';
  }

  return (
    <>
      {status ? (
        <MuiChip color={color} bgColor={bgColor} label={t(status)} />
      ) : (
        ''
      )}
    </>
  );
};

const AddUpdateVendorQuotation = ({isViewOnly}) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { updatedItem } = useSelector(state => state.VendorQoutationSlice)

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <VendorRequestDetails isViewOnly={isViewOnly} />,
    },
    {
      Tab: <Tab label="Address & Contact" value={1} disabled={true}  />,
      TabPanel: <AddressAndQuotation />,
    },
    {
      Tab: <Tab label="Terms" value={2} disabled={true} />,
      TabPanel: <Terms />,
    },
    {
      Tab: <Tab label="More Info" value={3} disabled={true} />,
      TabPanel: <MoreInfo />,
    },
  ];

  const handleChange = (_, newValue) => {
    setValueTab(newValue);
  };

  const createPurchaseOrder = () => {
    navigate("/buying/purchase-orders/add", {
      state: {
        vendor_id: updatedItem?.id
      }
    })
  }

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/buying/vendor-quotations" />
            {id ? updatedItem?.status !== "Draft" ? t("Vendor Qoutation") : t('Update Vendor Quotation') : t('Add Vendor Quotation')}
            <Box sx={{ ml: 1 }}>{handleStatus(id ? updatedItem?.status : "New")}</Box>
          </HeadTitle>
        </TitleWrapper>
        {/* <DropDowns /> */}
        <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          {/* <MenuItem>Links</MenuItem>
          <MenuItem>New Material Request</MenuItem>
          <MenuItem>Print</MenuItem> */}
          <MenuItem>Print</MenuItem> 
          {updatedItem?.status === "Approved" && (
              <>
              <MenuItem onClick={createPurchaseOrder}>
                <ListItemText>
                  Create Purchase Order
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

export default AddUpdateVendorQuotation;
