import {
  Tab,
  Autocomplete,
  Tabs,
  Box,
  Grid,
  IconButton,
  MenuItem,
  TextField,
  Typography,
  Select,
  InputLabel,
  FormControl,
  Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import {
  getInventoryParentCategories,
  unitTypesList,
  categoriesList,
  getInventoryProductList,
} from './configs/ProductCategoryApi';
import GoBack from 'src/components/ui/GoBack';
import SearchBar from '../../../../components/ui/SearchBar';
import i18n from 'src/i18n/i18n';
import ActiveTable from './Components/Tables/ActiveTable';
import ArchivedTable from './Components/Tables/ArchivedTable';
import { useNavigate } from 'react-router-dom';
import OptionsDropdown from './Components/OptionsDropdown';
import FilterGroupIcons from 'src/components/ui/FilterGroupIcons';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const InventoryProductMain = () => {
  const dispatch = useDispatch();
  const { inventoryCategories, inventoryUnitTypes } = useSelector((s) => s.InventoryProductsSlice);
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [clearedQuery, setClearedQuery] = useState(false);
  const [parentCatList, setParentCatList] = useState([]);
  const [value, setValue] = useState(0);
  const [search, setSearch] = useState('');

  const navigate = useNavigate();

  const handleChange = (_, newValue) => {
    setValue(newValue);
  };

  const formik = useFormik({
    initialValues: {
      category_id: null,
      unit_type_id: null,
      product_type: 'Product',
    },
    validationSchema: Yup.object({
      category_id: Yup.mixed().nullable(),
      unit_type_id: Yup.mixed().nullable(),
      product_type: Yup.string(),
    }),
  
  });
const fetchList = (query = '') => {
  setLoading(true);
  dispatch(
    getInventoryProductList({
      search: query,
      start_point: page,
      limit: rowsPerPage,
      status: '',
      product_type: formik?.values?.product_type,
      type: value === 0 ? 'Active' : 'Archived',
      category_id: formik.values.category_id?.id || '',
      unit_type_id: formik.values.unit_type_id?.id || '',
    })
  )
    .unwrap()
    .then(({ data }) => {
      if (data?.success) {
        setLoading(false);
        setTotalRows(data?.total_rows);
      }
    });
  dispatch(getInventoryParentCategories())
    .unwrap()
    .then(({ data: { data, success } }) => {
      if (success) {
        setParentCatList(data);
      }
    });
  };
  useEffect(() => {

    fetchList();
  }, [page, rowsPerPage, value]);

  useEffect(() => {
    dispatch(categoriesList());
    dispatch(unitTypesList());
  }, []);

  const handleRefresh = () => {
    formik.resetForm(); 
    setSearch(''); 
    dispatch(
      getInventoryProductList({
        search: "",
        start_point: 0,
        limit: rowsPerPage,
        status: '',
        product_type: "",
        type: value === 0 ? 'Active' : 'Archived',
        category_id: '',
        unit_type_id:  '',
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
    dispatch(getInventoryParentCategories())
      .unwrap()
      .then(({ data: { data, success } }) => {
        if (success) {
          setParentCatList(data);
        }
      });
    // setRefreshTrigger((prev) => !prev);
  };

 

  

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services" />
          {t('products')}
        </HeadTitle>
        <Wrapper>
          <FilterGroupIcons isShow={isShowFilter} handleFilter={() => setIsShowFilter((o) => !o)} handleRefresh={handleRefresh} />

            <MuiSubmitBtn
              text={t('new')}
              type="button"
              width="5rem"
              height="2rem"
              textSize="16px"
              startIcon={<AddIcon />}
              onClick={() => {
                navigate('/services/product-add');
              }}
            >
               {t('new')}
            </MuiSubmitBtn>
            <OptionsDropdown
              args={{
                search,
                product_type: formik?.values?.product_type,
                type: value === 0 ? 'Active' : 'Archived',
                category_id: formik.values.category_id?.id || '',
                unit_type_id: formik.values.unit_type_id?.id || '',
              }}
            />
        </Wrapper>
      </TitleWrapper>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label={t('active')} />
          <Tab label={t('archived')} />
        </Tabs>
      </Box>
      <Box sx={boxWrapper}>

        <Box  sx={{ width: '100%', justifyContent: 'space-between', mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <SearchBar
                onSearch={(q) => {
                  fetchList(q);
                  setSearch(q);
                }}
                clearQuery={clearedQuery}
                label={t('search')}
                sx={{ width: { xs: '100%' } }}
              />
            </Grid>
            <Grid item xs={12} sm={8}>
              <Grid container spacing={2}>
                <Grid item spacing={2} sm={3} xs={12}>
                  <Autocomplete
                    id="category_id"
                    name="category_id"
                    options={inventoryCategories}
                    getOptionLabel={(option) =>
                      `${option.code} - ${i18n.dir() === 'ltr' ? option.name : option.other_name}`
                    }
                    onChange={(event, newValue) => formik.setFieldValue('category_id', newValue)}
                    value={formik.values.category_id}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="choose"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label={t('product_category')}
                        error={formik.touched.category_id && Boolean(formik.errors.category_id)}
                      />
                    )}
                  />
                </Grid>
                <Grid item spacing={2} sm={3} xs={12}>
                  <Autocomplete
                    id="unit_type_id"
                    name="unit_type_id"
                    options={inventoryUnitTypes}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`}
                    onChange={(event, newValue) => {
                      formik.setFieldValue('unit_type_id', newValue);
                    }}
                    value={formik.values.unit_type_id}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="choose"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label={t('unit_type')}
                        error={formik.touched.unit_type_id && Boolean(formik.errors.unit_type_id)}
                      />
                    )}
                  />
                </Grid>
                <Grid item spacing={2} sm={3} xs={12}>
                  <FormControl fullWidth variant="outlined" sx={{ mb: 2 }}>
                    <InputLabel htmlFor="product_type">{t('product_type')}</InputLabel>
                    <Select
                      id="product_type"
                      name="product_type"
                      label={t('product_type')}
                      size="small"
                      InputLabelProps={{ shrink: true }}
                      value={formik.values.product_type}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.product_type && Boolean(formik.errors.product_type)}
                    >
                      <MenuItem value="Product">Product</MenuItem>
                      <MenuItem value="Consumable">Consumable</MenuItem>
                      <MenuItem value="Finish Product">Finish Product</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item spacing={2} sm={3} xs={12}>
                  <Button variant="outlined" onClick={()=>fetchList()}>Filter</Button>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ width: '100%' }}>
          <Typography sx={{ p: 2 }} component="div">
            {value === 0 && (
              <Box mt={2}>
                <ActiveTable {...{ loading, totalRows, setPage, page, rowsPerPage, setRowsPerPage, fetchList }} />
              </Box>
            )}
            {value === 1 && (
              <Box mt={2}>
                <ArchivedTable {...{ loading, totalRows, setPage, page, rowsPerPage, setRowsPerPage, fetchList }} />
              </Box>
            )}
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default InventoryProductMain;
