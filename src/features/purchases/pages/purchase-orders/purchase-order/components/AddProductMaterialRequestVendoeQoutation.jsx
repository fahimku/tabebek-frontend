import { TabContext, TabPanel } from '@mui/lab';
import { Box, Tab, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useState } from 'react'
import MuiSideModal from 'src/components/ui/MuiSideModal'
import AddProductPurchaseOrder from './AddProductPurchaseOrder';
import AddMaterialRequestPurchaseOrder from './AddMaterialRequestPurchaseOrder';
import AddRequestQoutationPurchaseOrder from './AddRequestQoutationPurchaseOrder';
import AddVendorQoutationPurchaseOrder from './AddVendorQoutationPurchaseOrder';

const AddProductMaterialRequestVendoeQoutation = ({ open, setOpenNewItemModal, title, watch , setIsDraft}) => {
    const [value, setValue] = useState(0);

    const handleChange = (e, newValue) => {
        setValue(newValue);
    }

    const tabs = [
        
        {
            label: t("Material Request"),
            TabPanel: <AddMaterialRequestPurchaseOrder setIsDraft={setIsDraft} />
        },
        // {
        //     label: t("Request For Qoutation"),
        //     TabPanel: <AddRequestQoutationPurchaseOrder setIsDraft={setIsDraft} watch={watch} />
        // },
        {
            label: t("Vendor Qoutation"),
            TabPanel: <AddVendorQoutationPurchaseOrder setIsDraft={setIsDraft} />
        },
        // {
        //     label: t("Products"),
        //     TabPanel: <AddProductPurchaseOrder setIsDraft={setIsDraft} /> 
        // },
    ]

    return (
        <MuiSideModal open={open} close={() => setOpenNewItemModal(false)} title={title}>
            <TabContext value={String(value)}>
                <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
                    <Tabs value={value} onChange={handleChange} aria-label="s_p">
                        {tabs?.map((v, i) => (
                            <Tab key={i} label={v?.label} value={i} />
                        ))}
                    </Tabs>
                </Box>

                {tabs?.map((v, i) => (
                    <TabPanel key={i} value={String(i)}>
                        {v?.TabPanel}
                    </TabPanel>
                ))}
            </TabContext>
        </MuiSideModal>
    )
}

export default AddProductMaterialRequestVendoeQoutation