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
import SearchBar from '../../../components/ui/SearchBar';
import i18n from 'src/i18n/i18n';
import ActiveTable from './Components/Tables/ActiveTable';
// import ArchivedTable from './Components/Tables/ArchivedTable';
import { useNavigate } from 'react-router-dom';
import OptionsDropdown from './Components/OptionsDropdown';
import { GetInvestigationSearchList, GetInvestigationSettings } from '../config/LaboratorySettingApi';

const InvestigationMain = () => {
  const dispatch = useDispatch();
  const { inventoryCategories, inventoryUnitTypes } = useSelector((s) => s.InventoryProductsSlice);
  const { investigationList } = useSelector((state) => state.LaboratorySettingSliceSlice);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [clearedQuery, setClearedQuery] = useState(false);
  const [parentCatList, setParentCatList] = useState([]);
  const [value, setValue] = useState(0);
  const [search, setSearch] = useState('');
  const [labTestListOptions, setLabTestListOptions] = useState([]);
  const [unitTestListOptions, setUnitTestListOptions] = useState([]);  

  const navigate = useNavigate();

  // const handleChange = (_, newValue) => {
  //   setValue(newValue);
  // };

  const formik = useFormik({
    initialValues: {
      unit_type_id: null,
    }
  });

  useEffect(() => {
    fetchList();
  }, [page, rowsPerPage, formik.values, value]);

  useEffect(() => {
    dispatch(GetInvestigationSearchList("Lab Test"))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLabTestListOptions(data)
        }
      });
      dispatch(GetInvestigationSearchList("Unit Type"))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setUnitTestListOptions(data)
        }
      });
  }, []);

  const fetchList = (query = '') => {
    setLoading(true);
    dispatch(
      GetInvestigationSettings({
        search: query || search || "",
        start_point: page,
        limit: rowsPerPage,
        lab_test_id: formik?.values?.lab_test_id?.id || '',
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
  };
  
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/laboratory" />
          {t('Investigation')}
        </HeadTitle>
        <Wrapper>
          <Box mt={1} display={'flex'}>
            <Button
              variant="outlined"
              sx={{ width: '5rem', height: '2rem', ml: 1 }}
              size={'small'}
              startIcon={<AddIcon />}
              onClick={() => {
                navigate('/laboratory/investigation/add');
              }}
            >
              New
            </Button>
            {/* <OptionsDropdown
              args={{
                search,
                product_type: formik?.values?.product_type,
                type: value === 0 ? 'Active' : 'Archived',
                category_id: formik.values.category_id?.id || '',
                unit_type_id: formik.values.unit_type_id?.id || '',
              }}
            /> */}
          </Box>
        </Wrapper>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Box sx={{ width: '100%', display: 'flex', justifyContent: 'flex-end' }}>
          <Box>
            <TitleWrapper>
              <Wrapper>
                <IconButton
                  sx={{
                    backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
                    color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
                  }}
                  onClick={() => setIsShowFilter((o) => !o)}
                >
                  <FilterAltIcon />
                </IconButton>
                <IconButton
                  onClick={() => {
                    formik.resetForm();
                    setClearedQuery(!clearedQuery);
                  }}
                >
                  <FilterAltOffIcon />
                </IconButton>
              </Wrapper>
            </TitleWrapper>
          </Box>
        </Box>

        <Box display={isShowFilter ? 'flex' : 'none'} sx={{ width: '100%', justifyContent: 'space-between', mt: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={4}>
              <SearchBar
                onSearch={(q) => {
                  fetchList(q);
                  setSearch(q);
                }}
                clearQuery={clearedQuery}
                label="Search Investigation"
                sx={{ width: { xs: '100%' } }}
                placeholder="Search Investigation"
                
              />
            </Grid>
            <Grid item xs={12} sm={8}>
              <Grid container spacing={2}>
              <Grid item spacing={2} sm={4} xs={12}>
                  <Autocomplete
                    id="unit_type_id"
                    name="unit_type_id"
                    options={unitTestListOptions?.data || []}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.title : option.unit_type_arabic}`}
                    onChange={(event, newValue) => {
                      formik.setFieldValue('unit_type_id', newValue);
                    }}
                    value={formik.values.unit_type_id}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select Unit Type"
                        size="small"
                        {...params}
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
                    id="lab_test_id"
                    name="lab_test_id"
                    options={labTestListOptions?.data || []}
                    getOptionLabel={(option) =>
                      `${option.code} - ${i18n.dir() === 'ltr' ? option.title : option.lab_test_arabic}`
                    }
                    onChange={(event, newValue) => formik.setFieldValue('lab_test_id', newValue)}
                    value={formik.values.lab_test_id}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select Lab Test"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Lab Test"
                        error={formik.touched.lab_test_id && Boolean(formik.errors.lab_test_id)}
                      />
                    )}
                  />
                </Grid>  
              </Grid>
            </Grid>
          </Grid>
        </Box>
        <Box sx={{ width: '100%' }}>
          <Typography sx={{ p: 2 }} component="div">
              <Box mt={2}>
                <ActiveTable {...{ loading, totalRows, setPage, page, rowsPerPage, setRowsPerPage, fetchList }} />
              </Box>
            
          </Typography>
        </Box>
      </Box>
    </>
  );
};

export default InvestigationMain;
