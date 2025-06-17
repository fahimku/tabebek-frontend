import { Box, Grid, IconButton, MenuItem, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import { useParams } from "react-router-dom";
import PurchaseReceiptDetails from "./PurchaseReceiptDetails";
import { boxWrapper, HeadTitle, tabBox, TitleWrapper } from "src/services/shared/sharedStyle";
import GoBack from "src/components/ui/GoBack";
import { t } from "i18next";
// import { handleStatus } from "src/features/billing-new/service-orders/service-order-table";
import { TabPanel } from "src/components/ui/TabPanel";
import { useSelector } from "react-redux";
import PurchaseReceiptStatus from "./PurchaseReceiptStatus";
import { MoreVert } from "@mui/icons-material";
import DropDown from "src/components/ui/DropDown";
import PurchaseBillCloseHoldcancellModal from "./PurchaseBillCloseHoldcancel";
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
const AddUpdatePurchaseReceipt = ({isViewOnly}) => {
    const { id } = useParams();

    const { viewPurchaseBill } = useSelector(state => state.PurchaseReceiptSlice)
    
    const [valueTab, setValueTab] = useState(0);
    const [show, setShow] = useState(false);
      const [showModal, setShowModal] = useState(false);
    

    const tabs = [
        {
            Tab: <Tab label="Details" value={0} />,
            TabPanel: <PurchaseReceiptDetails isViewOnly={isViewOnly} />
        },
        {
            Tab: <Tab label="Address & Contact" value={1} disabled={true} />,
            TabPanel: <></>
        },
        {
            Tab: <Tab label="Terms" value={2} disabled={true} />,
            TabPanel: <></>
        },
        {
            Tab: <Tab label="More Info" value={3} disabled={true} />,
            TabPanel: <></>
        }
    ];
    const handleChange = (_, newValue) => {
        setValueTab(newValue);
    };

  return (
      <>
          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }} >
              <TitleWrapper>
                  <HeadTitle>
                      <GoBack to="/buying/purchase-receipt" />
                      {id ? t("Update Purchase Receipt") : t("Add Purchase Receipt")}
                      <Box sx={{ml:1}} > {handleStatus(id ? viewPurchaseBill?.status : "New")} </Box> 
                  </HeadTitle>
              </TitleWrapper>
            {viewPurchaseBill?.status !== "Draft" && viewPurchaseBill?.status !== "Cancelled" && id && <PurchaseReceiptStatus row={viewPurchaseBill} />}
              {viewPurchaseBill?.status !== "Draft" && id && <IconButton onClick={(e) => setShow(e.currentTarget)}>
                  <MoreVert />
              </IconButton>}
              <DropDown ddlist={[]} control={show} setcontrol={setShow}>
                  <MenuItem onClick={()=>setShowModal(true)}>{viewPurchaseBill?.status === "Cancelled" ? "Amend" : "Cancel"}</MenuItem>
              </DropDown>
          </Box>
          
          <Box sx={boxWrapper} >
              <Box sx={tabBox} >
                  <Tabs value={valueTab} onChange={handleChange} aria-label="basic tabs example">
                      {tabs.length > 0 && tabs.map(v => v.Tab)}
                  </Tabs>
              </Box>
              <Grid marginTop container spacing={2}>
                  <Grid xs={12}>
                      {tabs.length > 0 && tabs.map((v, i) => (
                          <TabPanel value={valueTab} index={i}>
                              {v.TabPanel}
                          </TabPanel>
                      ))}
                  </Grid>
              </Grid>
          </Box>
          <PurchaseBillCloseHoldcancellModal show={showModal} close={() => setShowModal(false)} row={viewPurchaseBill} status={""} setStatus={()=>{}} />
      </>
  )
}

export default AddUpdatePurchaseReceipt