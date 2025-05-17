import { Box, Tab, Tabs } from "@mui/material"
import {  useState } from "react"

import MuiSideModal from "src/components/ui/MuiSideModal"

import { t } from "i18next"
import { TabContext, TabPanel } from "@mui/lab"
import AddNewProductTable from "./AddNewProductTable"
import { tabBox } from "src/services/shared/sharedStyle"
import AddNewMaterialTable from "./AddNewMaterialTable"

const AddProductMaterialRequest = ({ open, title, setValue: setvalue, setOpenProductMaterialModal,  setIsDraft , watch }) => {
    const [value, setValue] = useState(0);
    
    const handleChange = (e,newValue) => {
            setValue(newValue);
    };


    const tabs = [
        // {
        //     label: t('items'),
        //     TabPanel: <AddNewProductTable setOpenProductMaterialModal={setOpenProductMaterialModal} setValue={setvalue}  setIsDraft={setIsDraft} />,
        // },
        {
            label: t('Material Request'),
            TabPanel: <AddNewMaterialTable setOpenProductMaterialModal={setOpenProductMaterialModal} setValue={setvalue}  setIsDraft={setIsDraft} />,
        },
    ];

  return (
      <MuiSideModal open={open} close={() => setOpenProductMaterialModal(false)} title={title}>
          {/* Wrap with TabContext */}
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

export default AddProductMaterialRequest