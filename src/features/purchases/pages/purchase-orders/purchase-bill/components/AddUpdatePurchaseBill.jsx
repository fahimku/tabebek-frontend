import { Box, Grid, Tab, Tabs } from "@mui/material";
import { useState } from "react";
import { useParams } from "react-router-dom";
import PurchaseBillDetails from "./PurchaseBillDetails";
import { boxWrapper, HeadTitle, tabBox, TitleWrapper } from "src/services/shared/sharedStyle";
import GoBack from "src/components/ui/GoBack";
import { t } from "i18next";
import { handleStatus } from "src/features/billing-new/service-orders/service-order-table";
import { TabPanel } from "src/components/ui/TabPanel";
import { useSelector } from "react-redux";

const AddUpdatePurchaseBill = ({isViewOnly}) => {
    const { id } = useParams();

    const { viewPurchaseBill } = useSelector(state => state.PurchaseBillSlice)
    
    const [valueTab, setValueTab] = useState(0);
    const [show, setShow] = useState(false);

    const tabs = [
        {
            Tab: <Tab label="Details" value={0} />,
            TabPanel: <PurchaseBillDetails isViewOnly={isViewOnly} />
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
                      <GoBack to="/buying/purchase-bill" />
                      {id ? t("Update Purchase Bill") : t("Add Purchase Bill")}
                      <Box sx={{ml:1}} > {handleStatus(id ? viewPurchaseBill?.status : "New")} </Box>
                  </HeadTitle>
              </TitleWrapper>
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
      </>
  )
}

export default AddUpdatePurchaseBill