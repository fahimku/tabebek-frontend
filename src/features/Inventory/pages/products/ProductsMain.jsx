import React, { useEffect, useRef, useState } from 'react';
import { Box, Grid, IconButton, MenuItem, Tab, TableCell, TableRow, Tabs } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../../services/shared/sharedStyle';
import DropDown from '../../../../components/ui/DropDown';
import MuiTextField from 'src/components/form/MuiTextField';
import { TabPanel, a11yProps } from 'src/components/ui/TabPanel';
import { GetProducts } from './config/ProductsApi';
import { useForm } from 'react-hook-form';
import NoData from 'src/components/ui/NoData';
import MuiPagination from 'src/components/form/MuiPagination';
import MuiTable from 'src/components/ui/MuiTable';
import MuiSelect from 'src/components/form/MuiSelect';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const Menu1 = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  return (
    <>
      <IconButton onClick={(event) => setShow(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {/* menu */}
      {show && (
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem>Stock take</MenuItem>
          <MenuItem>inventory Transfer</MenuItem>
          <MenuItem onClick={() => navigate('/products-unit-type')}>Unit Types</MenuItem>
          <MenuItem
          // onClick={() => setShow1(true)}
          >
            import
          </MenuItem>
          <MenuItem
          // onClick={() => dispatch(ExportFile('service'))}
          >
            export
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

const Menu2 = () => {
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  return (
    <>
      <MuiSubmitBtn
        type="button"
        text={t('new')}
        width="5rem"
        height="2rem"
        onClick={(event) => setShow(event.currentTarget)}
      />
      {/* menu */}
      {show && (
        <DropDown ddlist={[]} control={show} setcontrol={setShow}>
          <MenuItem
            onClick={() => {
              navigate('products/create');
            }}
          >
            Product
          </MenuItem>
          <MenuItem
            onClick={() => {
              navigate('consumable-products/create');
            }}
          >
            Consumable
          </MenuItem>
          <MenuItem
            onClick={() => {
              navigate('finished-products/create');
            }}
          >
            Finish Product
          </MenuItem>
        </DropDown>
      )}
    </>
  );
};

const Menu3 = ({ id }) => {
  const navigate = useNavigate();
  const [show, setShow] = useState(null);
  return (
    <>
      <IconButton onClick={(event) => setShow(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* menu */}
      {show && (
        <DropDown ddlist={[]} ddWidth="7rem" control={show} setcontrol={setShow}>
          <MenuItem
            onClick={() => {
              navigate(`products/update/${id}`);
            }}
          >
            Edit
          </MenuItem>
          <MenuItem>Delete</MenuItem>
        </DropDown>
      )}
    </>
  );
};

const ProductsMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { productsList } = useSelector((state) => state.ProductsSlice);
  const { handleSubmit, control, watch } = useForm({
    defaultValues: {
      search: '',
      product_type: 'Product',
    },
  });
  // const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  // const { services, service_share_with_branch } = roleHasPermissionList;
  // console.log(productsList);

  const [value, setValue] = useState(0);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const body = {
    search: watch('search'),
    start_point: page1,
    limit: rowsPerPage,
    product_type: watch('product_type'),
    type: value === 0 ? 'Active' : 'Archived',
  };

  useEffect(() => {
    if (cleanUp?.current) {
      cleanUp.current = false;
      dispatch(GetProducts(body));
    }
  }, []);

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const handleFilter = (data) => {
    body.product_type = data?.product_type;
    body.search = data?.search;
    dispatch(GetProducts(body));
  };

  return (
    <>
      <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit((data) => handleFilter(data))}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('products')}</HeadTitle>
            <Wrapper>
              <MuiSubmitBtn
                type="button"
                text={t('products categories')}
                width="10rem"
                height="2rem"
                onClick={() => navigate('/product-categories')}
              />
              <Menu2 />
              <Menu1 />
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={4}>
          <MuiTextField
            name="search"
            label={t('search')}
            // changehandler={setSearch}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiSelect
            name="product_type"
            label={t('product type')}
            control={control}
            rules={{
              required: false,
            }}
          >
            {productTypeList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={2}>
          <MuiSubmitBtn text={t('filter')} />
        </Grid>
      </Grid>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange} aria-label="basic tabs example">
          <Tab label={`Products(${productsList?.total_product})`} {...a11yProps(0)} />
          <Tab label={`Archived products (${productsList?.total_archived_product})`} {...a11yProps(1)} />
          <Tab label={`consumable products (${productsList?.total_archived_product})`} {...a11yProps(2)} />
          <Tab label={`finished products (${productsList?.total_archived_product})`} {...a11yProps(3)} />
        </Tabs>
      </Box>
      <TabPanel value={value} index={0}>
        {productsList?.total_rows !== 0 ? (
          <Box mt={3}>
            <MuiTable headlist={serviceTitles}>
              {productsList?.data?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item.product_name}</TableCell>
                  <TableCell>{item.category_name}</TableCell>
                  <TableCell>{item.qty}</TableCell>
                  <TableCell>{item.product_sku}</TableCell>
                  <TableCell>{item.barcode}</TableCell>
                  <TableCell>{item.buying_price}</TableCell>
                  <TableCell>{item.unit_type}</TableCell>
                  <TableCell align="center">
                    <Menu3 id={item.id} />
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage}
              label={t('products per page')}
              count={productsList?.total_rows}
            />
          </Box>
        ) : (
          <NoData value={t('active products')} />
        )}
      </TabPanel>
      <TabPanel value={value} index={1}>
        {/* <InProcessApprovals /> */}
      </TabPanel>
    </>
  );
};

export default ProductsMain;

const productTypeList = ['Product', 'Consumable', 'Finish Product'];

const serviceTitles = [
  'product name',
  'category name',
  'qty.',
  'product SKU',
  'bar code',
  'bying price',
  'unit type',
  'action',
];
