import { useState } from 'react'
import AssignServices from './AssignServices';
import AssignPackages from './AssignPackages';
import { boxWrapper, tabBox } from 'src/services/shared/sharedStyle';
import { Box, Tab, Tabs } from '@mui/material';
import { TabPanel } from 'src/components/ui/TabPanel';
const ServicesPackagesTabs = () => {
    const [value, setValue] = useState(0);

    const handleChange = (_, newValue) => {
        setValue(newValue);
    }

    const tabs = [
        {
            label:"Services",
            TabPanel: <AssignServices />,
            isShow: true,
        },
        {
            label:"Packages",
            TabPanel: <AssignPackages />,
            isShow: true,
        }
    ]

  return (
   <>
   <Box sx={tabBox} >
   <Tabs value={value} onChange={handleChange} aria-label="service order">
            {tabs?.map((v, i) => (
              <Tab
                label={v?.label}
                sx={{
                  display: v?.isShow ? 'block' : 'none',
                }}
                value={i}
              />
            ))}
          </Tabs>
   </Box>
   {tabs?.map((v, i) => (
          <TabPanel
            sx={{
              display: v?.isShow ? 'block' : 'none',
            }}
            value={value}
            index={i}
          >
            {v.TabPanel}
          </TabPanel>
        ))}
   </>
  )
}

export default ServicesPackagesTabs