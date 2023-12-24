import React, { useState } from 'react';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import Box from '@mui/material/Box';
import { NavigateNext, NavigateBefore } from '@mui/icons-material';
import { boxWrapper } from 'src/services/shared/sharedStyle';
import AddEditProduct from './AddEditProduct';
import { IconButton } from '@mui/material';

const ProductTabs = () => {
  const [value, setValue] = useState(0);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleNext = () => {
    setValue((prevValue) => (prevValue + 1) % contentArr.length);
  };

  const handlePrevious = () => {
    setValue((prevValue) => (prevValue - 1 + contentArr.length) % contentArr.length);
  };

  const contentArr = [
    { label: 'Details', component: <AddEditProduct /> },
    { label: 'Dashboard', component: <>Coming Soon</> },
  ];

  return (
    <Box sx={boxWrapper}>
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Tabs value={value} onChange={handleChange}>
          {contentArr.map((itm, index) => (
            <Tab key={index} label={itm.label} />
          ))}
        </Tabs>
        <Box sx={{ marginLeft: 'auto' }}>
          <IconButton variant={'outlined'}>
            {' '}
            <NavigateBefore onClick={handlePrevious} sx={{ cursor: 'pointer' }} />
          </IconButton>
          Record
          <IconButton variant={'outlined'}>
            {' '}
            <NavigateNext onClick={handleNext} sx={{ cursor: 'pointer' }} />
          </IconButton>
        </Box>
      </Box>

      {contentArr.map((itm, index) => (
        <TabPanel key={index} value={value} index={index}>
          {itm.component}
        </TabPanel>
      ))}
    </Box>
  );
};

const TabPanel = ({ value, index, children }) => (
  <Typography component="div" hidden={value !== index}>
    {value === index && <Box p={3}>{children}</Box>}
  </Typography>
);

export default ProductTabs;
