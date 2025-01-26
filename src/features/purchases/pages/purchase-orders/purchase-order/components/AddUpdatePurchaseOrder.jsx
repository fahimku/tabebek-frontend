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
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import DropDowns from './DropDowns';
import { useSelector } from 'react-redux';
import { GetPurchaseBillFromPurchaseOrder } from '../../purchase-bill/config/PurchaseBillApi';
import PurchaseOrderCloseHoldModal from './PurchaseOrderCloseHoldModal';
import PurchaseOrderStatus from './PurchaseOrderStatus';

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
