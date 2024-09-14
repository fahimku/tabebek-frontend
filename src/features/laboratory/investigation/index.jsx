import {
  Autocomplete,
  Box,
  Grid,
  IconButton,
  MenuItem,
  TextField,
  Typography,
  Button,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { HeadTitle, MoreIcon, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useFormik } from 'formik';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import SearchBar from '../../../components/ui/SearchBar';
import i18n from 'src/i18n/i18n';
import ActiveTable from './Components/Tables/ActiveTable';
import { useNavigate } from 'react-router-dom';
import { GetInvestigationSearchList, GetInvestigationSettings } from '../config/LaboratorySettingApi';
import { ExportFile } from 'src/services/shared/SharedApi';
import DropDown from 'src/components/ui/DropDown';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';

const InvestigationMain = () => {
  const dispatch = useDispatch();
  const { investigationList } = useSelector((state) => state.LaboratorySettingSliceSlice);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [clearedQuery, setClearedQuery] = useState(false);
  const [search, setSearch] = useState('');
  const [labTestListOptions, setLabTestListOptions] = useState([]);
  const [unitTestListOptions, setUnitTestListOptions] = useState([]);  
  const [show1, setShow1] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const navigate = useNavigate();


  const formik = useFormik({
    initialValues: {
      unit_type_id: null,
      lab_test_id: null
    }
  });

  useEffect(() => {
    fetchList();
  }, [page, rowsPerPage, clearedQuery]);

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

  const handleFilter = (data) => {
    fetchList();
  };
  
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/laboratory" />
          {t('Investigation')}
        </HeadTitle>
        <Wrapper>
          <Box sx={{ display: 'flex', justifyContent: 'end', ml: 1 }}>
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
              sx={{
                mx: 0.5,
              }}
              onClick={() => {
                setSearch('')
                setClearedQuery(!clearedQuery);
                formik.resetForm();
              }}
            >
              <FilterAltOffIcon />
            </IconButton>
            {/* {customers?.add && ( */}
              <Button
                sx={{ textTransform: 'capitalize' }}
                variant="outlined"
                size="small"
                startIcon={<AddIcon />}
                onClick={() => {
                  navigate('/laboratory/investigation/add');
                }}
              >
                {t('New')}
              </Button>
            {/* )} */}
          </Box>
          <IconButton sx={{ ml: 0.5 }}>
            <MoreIcon onClick={(e) => setMenu1(e.currentTarget)} />
          </IconButton>
          {/* <MuiIcon color="primary" statusImage={} /> */}
          <DropDown ddlist={[]} control={menu1} setcontrol={setMenu1}>
            <MenuItem onClick={() => setShow1(true)}>import</MenuItem>
            <MenuItem onClick={() => dispatch(ExportFile('investigation'))}>export</MenuItem>
          </DropDown>
        </Wrapper>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Box display={isShowFilter ? 'flex' : 'none'} sx={{ width: '100%', justifyContent: 'space-between'}} marginTop={1}>
        <Grid container spacing={2} marginBottom={1} marginTop component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
            <Grid item xs={12} sm={3}>
              <SearchBar
                onSearch={(q) => {
                  setSearch(q);
                }}
                clearQuery={clearedQuery}
                label="Search"
                sx={{ width: { xs: '100%' } }}
                placeholder="Search"
                
              />
            </Grid> 
            <Grid item spacing={2} sm={3} xs={12}>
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
                    placeholder="Choose"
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
            <Grid item spacing={2} sm={3} xs={12}>
                  <Autocomplete
                    id="lab_test_id"
                    name="lab_test_id"
                    options={labTestListOptions?.data || []}
                    getOptionLabel={(option) =>
                      `${i18n.dir() === 'ltr' ? option.title : option.lab_test_arabic}`
                    }
                    onChange={(event, newValue) => formik.setFieldValue('lab_test_id', newValue)}
                    value={formik.values.lab_test_id}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Choose"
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
            <Grid item xs={12} md={2} textAlign="left">
              <MuiSubmitBtn variant="outlined" marginLeft="0" text={t('filter')} />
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
