import { Box, Tab, Tabs } from '@mui/material'
import { useState } from 'react';
import {  tabBox } from 'src/services/shared/sharedStyle';
import { TabPanel } from 'src/components/ui/TabPanel';
import EligibilityReposnePersonalDetails from './EligibilityReposnePersonalDetails';
import BenefitsTable from './BenefitsTable';
const EligibilityResponse = () => {
    const [value, setValue] = useState(0);
    const tabs = [
        {
            label: "Payer Resposne",
            TabPanel: <EligibilityReposnePersonalDetails />,
            isShow:true
        },
        {
            label: "Benefits Table",
            TabPanel: <BenefitsTable />,
            isShow:true
        }
    ]

    const handleChange = (_, newValue) => { 
        setValue(newValue)
    }
  return (
      <>
          <Box sx={tabBox}>
              <Tabs value={value} onChange={handleChange} aria-label="s_p" className={'overflowAutoClass'}>
                  {tabs
                      ?.filter((j) => j?.isShow)
                      ?.map((v, i) => (
                          <Tab label={v?.label} disabled={v?.disabled} value={i} />
                      ))}
              </Tabs>
          </Box>

          {
              tabs
                  ?.filter((j) => j?.isShow)
                  ?.map((v, i) => (
                      <TabPanel value={value} index={i}>
                          {v?.TabPanel}
                      </TabPanel>
                  ))
          }
      </>
    
  )
}

export default EligibilityResponse