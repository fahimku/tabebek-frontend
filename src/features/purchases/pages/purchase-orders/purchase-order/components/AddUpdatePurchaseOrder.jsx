import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useNavigate, useParams } from 'react-router-dom';
import { Box, Grid, IconButton, MenuItem, Tab, Tabs } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { TabPanel } from 'src/components/ui/TabPanel';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import AddressAndContact from './AddressAndContact';
import Terms from './Terms';
import MoreInfo from './MoreInfo';
import PurchaseOrderDetails from './PurchaseOrderDetails';
import { useDispatch } from 'react-redux';
// import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import DropDowns from './DropDowns';
import { useSelector } from 'react-redux';
import { GetPurchaseBillFromPurchaseOrder } from '../../purchase-bill/config/PurchaseBillApi';
import { ViewPurchaseReceiptFromPurchaseOrder } from '../../purchase-receipt/config/PurchaseReceiptApi';
import PurchaseOrderCloseHoldModal from './PurchaseOrderCloseHoldModal';
import PurchaseOrderStatus from './PurchaseOrderStatus';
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

const AddUpdatePurchaseOrder = ({ isViewOnly }) => {
  const dispatch = useDispatch();

  const { updateItemData } = useSelector(state => state.PurchaseOrderSlice);

  const { id } = useParams();
  const navigate = useNavigate();

  const [valueTab, setValueTab] = useState(0);
  const [show, setShow] = useState(false);
  const [showModal, setShowModal] = useState(false);
 

  const tabs = [
    {
      Tab: <Tab label="Details" value={0} />,
      TabPanel: <PurchaseOrderDetails isViewOnly={isViewOnly} />,
    },
    {
      Tab: <Tab label="Address & Contact" value={1} disabled={true} />,
      TabPanel: <AddressAndContact />,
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

  const handlePurchaseBill = () => {
    dispatch(GetPurchaseBillFromPurchaseOrder(id)).unwrap().then(({ data }) => {
      if (data?.success) {
        navigate(`/buying/purchase-bill/add`);
      }
    })
  }

  const handlePurchaseReceipt = () => {
    dispatch(ViewPurchaseReceiptFromPurchaseOrder(id)).unwrap().then(({ data }) => {
      if (data?.success) {
        navigate(`/buying/purchase-receipt/add`);
      }
    })
  }

  const handleCloseStatus = () => {
    if (updateItemData?.status === "Cancelled") {
      setShow(null);
      navigate("/buying/purchase-orders/add");
    } else {
      setShowModal(true)
      setShow(null);
    }
  }

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems:"center" }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/buying/purchase-orders" />
            {id ? updateItemData?.status !== "Draft" ? t("Purchase Order") : t('Update Purchase Orders') : t('Add Purchase Orders')}
            <Box sx={{ ml: 1 }}>{handleStatus(id ? updateItemData?.status : "New")}</Box>
          </HeadTitle>
        </TitleWrapper>
        {updateItemData?.status !== "Draft" && updateItemData?.status !== "Cancelled" && id && <PurchaseOrderStatus row={updateItemData} />}
        {updateItemData?.status !== "Draft" && id && <IconButton onClick={(e) => setShow(e.currentTarget)}>
          <MoreVertIcon />
        </IconButton>}
        {/* three dot dropdown */}
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem onClick={handleCloseStatus}>{updateItemData?.status === "Cancelled"  ?"Amend" : "Cancel"}</MenuItem>
          {(updateItemData?.status === "To Bill" || updateItemData?.status === "To Receive and Bill") && (
            <MenuItem onClick={handlePurchaseBill}>Purchase Bill</MenuItem> 
          ) }
          {(updateItemData?.status === "To Receive" || updateItemData?.status === "To Receive and Bill") && (
            <MenuItem onClick={handlePurchaseReceipt}>Purchase Receipt</MenuItem> 
          ) }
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
      <PurchaseOrderCloseHoldModal show={showModal} close={()=>setShowModal(false)} row={updateItemData} status={""} setState={()=>{}} />
    </>
  );
};

export default AddUpdatePurchaseOrder;
