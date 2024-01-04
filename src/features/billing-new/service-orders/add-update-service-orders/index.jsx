import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import { NavigateNext, NavigateBefore } from '@mui/icons-material';
import Typography from '@mui/material/Typography';
import { useNavigate } from 'react-router-dom';
import Box from '@mui/material/Box';
import { IconButton } from '@mui/material';
import { boxWrapper } from 'src/services/shared/sharedStyle';

import AddEditServiceOrder from './AddEditServiceOrder';

const AddUpdateServiceOrder = () => {
  const [value, setValue] = useState(0);
  //   const { singleProduct } = useSelector((s) => s.InventoryProductsSlice);
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handlePage = (id) => {
    navigate(`/services/product-edit/${id}`);
    dispatch(viewProduct(id));
  };

  const contentArr = [
    { label: 'Details', component: <AddEditServiceOrder /> },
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
        {/* {singleProduct !== null && ( */}
        {1 && (
          <Box sx={{ marginLeft: 'auto' }}>
            {/* <IconButton variant={'outlined'} disabled={singleProduct?.previous_id === null ? true : false}> */}
            <IconButton variant={'outlined'}>
              {' '}
              <NavigateBefore onClick={() => handlePage(singleProduct?.previous_id)} sx={{ cursor: 'pointer' }} />
            </IconButton>
            Page
            {/* <IconButton variant={'outlined'} disabled={singleProduct?.next_id === null ? true : false}> */}
            <IconButton variant={'outlined'}>
              {' '}
              <NavigateNext onClick={() => handlePage(singleProduct?.next_id)} sx={{ cursor: 'pointer' }} />
            </IconButton>
          </Box>
        )}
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
//
export default AddUpdateServiceOrder;
