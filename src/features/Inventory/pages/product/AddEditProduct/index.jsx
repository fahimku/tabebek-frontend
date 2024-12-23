import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import Tabs from '@mui/material/Tabs';
import Tab from '@mui/material/Tab';
import Typography from '@mui/material/Typography';
import { useNavigate, useParams } from 'react-router-dom';
import Box from '@mui/material/Box';
import { IconButton } from '@mui/material';
import { NavigateNext, NavigateBefore } from '@mui/icons-material';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import AddEditProduct from './AddEditProduct';
import { viewProduct } from '../configs/ProductCategoryApi';
import GoBack from 'src/components/ui/GoBack';
import { t } from 'i18next';

const ProductTabs = () => {
  const [value, setValue] = useState(0);
  const { singleProduct } = useSelector((s) => s.InventoryProductsSlice);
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
    { label: t('details'), component: <AddEditProduct /> },
    { label: t('dashboard'), component: <>Coming Soon</> },
  ];
  const { id: productID } = useParams();

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services/products" />

          {productID ? t('update_product') : t('add_product')}
        </HeadTitle>

        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box borderBottom={2} borderColor={'divider'} width={'100%'}>
            <Tabs value={value} onChange={handleChange}>
              {contentArr.map((itm, index) => (
                <Tab key={index} label={itm.label} />
              ))}
            </Tabs>
          </Box>
          {singleProduct !== null && (
            <Box sx={{ marginLeft: 'auto' }}>
              <IconButton
                variant={'outlined'}
                onClick={() => handlePage(singleProduct?.previous_id)}
                sx={{ cursor: 'pointer' }}
                disabled={singleProduct?.previous_id === null ? true : false}
              >
                {' '}
                <NavigateBefore />
              </IconButton>
              Page
              <IconButton
                onClick={() => handlePage(singleProduct?.next_id)}
                sx={{ cursor: 'pointer' }}
                variant={'outlined'}
                disabled={singleProduct?.next_id === null ? true : false}
              >
                {' '}
                <NavigateNext />
              </IconButton>
            </Box>
          )}
        </Box>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Box borderBottom={2} borderColor={'divider'} width={'100%'}>
            <Tabs value={value} onChange={handleChange}>
              {contentArr.map((itm, index) => (
                <Tab key={index} label={itm.label} />
              ))}
            </Tabs>
          </Box>
        </Box>

        {contentArr.map((itm, index) => (
          <TabPanel key={index} value={value} index={index}>
            {itm.component}
          </TabPanel>
        ))}
      </Box>
    </>
  );
};

const TabPanel = ({ value, index, children }) => (
  <Typography component="div" hidden={value !== index}>
    {value === index && <Box pt={1}>{children}</Box>}
  </Typography>
);

export default ProductTabs;
