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
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { clearFilter, handleFilter } from './configs/ProductCategorySlice';
import MuiTextField from 'src/components/form/MuiTextField';

const InventoryProductMain = () => {
  const dispatch = useDispatch();
  const { inventoryCategories, inventoryUnitTypes, productFilter } = useSelector((s) => s.InventoryProductsSlice);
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
    onSubmit: () => {
      fetchList();
    },
  });

  useEffect(() => {
    fetchList();
  }, [page, rowsPerPage, value]);
  //formik.values, value

  useEffect(() => {
    dispatch(categoriesList());
    dispatch(unitTypesList());
  }, []);

  const fetchList = (query = '') => {
    setLoading(true);
    dispatch(
      getInventoryProductList({
        search: productFilter.search || '',
        start_point: page,
        limit: rowsPerPage,
        status: '',
        product_type: productFilter.product_type || '',
        type: value === 0 ? 'Active' : 'Archived',
        category_id: productFilter?.category_id?.id || '',
        unit_type_id: productFilter?.unit_type_id?.id || '',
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

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/services" />
          {t('products')}
        </HeadTitle>
        <Wrapper>
          <Box mt={1.1} sx={{ display: 'flex' }}>
            <IconButton
              sx={{
                backgroundColor: (t) => (isShowFilter ? t.palette.grey[300] : ''),
                color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
              }}
              onClick={() => setIsShowFilter((o) => !o)}
            >
              <FilterAltIcon />
            </IconButton>
            <IconButton
              onClick={() => {
                dispatch(clearFilter());
                setClearedQuery(!clearedQuery);
              }}
            >
              <FilterAltOffIcon />
            </IconButton>
          </Box>
          <Box mt={1} display={'flex'}>
            <Button
              variant="outlined"
              sx={{ width: '5rem', height: '2rem', ml: 1 }}
              size={'small'}
              startIcon={<AddIcon />}
              onClick={() => {
                navigate('/services/product-add');
              }}
            >
              New
            </Button>
          </Box>
          <Box mt={1.5}>
            <OptionsDropdown
              args={{
                search,
                product_type: formik?.values?.product_type,
                type: value === 0 ? 'Active' : 'Archived',
                category_id: formik.values.category_id?.id || '',
                unit_type_id: formik.values.unit_type_id?.id || '',
              }}
            />
          </Box>
        </Wrapper>
      </TitleWrapper>

      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs value={value} onChange={handleChange}>
          <Tab label={t('active')} />
          <Tab label={t('archived')} />
        </Tabs>
      </Box>
      <Box sx={boxWrapper}>
        <Box display={isShowFilter ? 'flex' : 'none'} sx={{ width: '100%', justifyContent: 'space-between', mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <MuiTextField
                name={`search`}
                placeholder={t('search here...')}
                label={t('search') || ''}
                changehandler={(newValue) => {
                  dispatch(handleFilter({ check: 'search', value: newValue }));
                }}
                inputValue={productFilter.search || ''}
              />
            </Grid>

            <Grid item spacing={2} sm={4} xs={12}>
              <Autocomplete
                id="category_id"
                name="category_id"
                options={inventoryCategories}
                getOptionLabel={(option) =>
                  `${option.code} - ${i18n.dir() === 'ltr' ? option.name : option.other_name}`
                }
                onChange={(event, newValue) => dispatch(handleFilter({ check: 'category_id', value: newValue }))}
                value={productFilter.category_id || null}
                size="small"
                renderInput={(params) => (
                  <TextField
                    placeholder="choose"
                    size="small"
                    {...params}
                    focused
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    label="Product Category"
                    error={formik.touched.category_id && Boolean(formik.errors.category_id)}
                  />
                )}
              />
            </Grid>
            <Grid item spacing={2} sm={4} xs={12}>
              <Autocomplete
                id="unit_type_id"
                name="unit_type_id"
                options={inventoryUnitTypes}
                getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`}
                onChange={(event, newValue) => dispatch(handleFilter({ check: 'unit_type_id', value: newValue }))}
                value={productFilter.unit_type_id || null}
                size="small"
                renderInput={(params) => (
                  <TextField
                    placeholder="choose"
                    size="small"
                    {...params}
                    focused
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    label="Unit Type"
                    error={formik.touched.unit_type_id && Boolean(formik.errors.unit_type_id)}
                  />
                )}
              />
            </Grid>
            <Grid item spacing={2} sm={4} xs={12}>
              <Autocomplete
                id="product_type"
                name="product_type"
                options={['Product', 'Consumable', 'Finish Product']}
                disableClearable
                getOptionLabel={(option) => option}
                onChange={(event, newValue) => dispatch(handleFilter({ check: 'product_type', value: newValue }))}
                value={productFilter.product_type || null}
                size="small"
                renderInput={(params) => (
                  <TextField
                    placeholder="choose"
                    size="small"
                    {...params}
                    focused
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    label={t('product_type')}
                    error={formik.touched.product_type && Boolean(formik.errors.product_type)}
                  />
                )}
              />
            </Grid>
            <Grid item spacing={2} sm={4} xs={12}>
              <MuiSubmitBtn marginLeft="0" variant="outlined" text={t('filter')} onClick={() => fetchList()} />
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
