import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Box, Grid, IconButton, MenuItem, Tooltip } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, dataTableStyle } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import InsuranceArchivedTable from './InsuranceArchivedTable';
import { useSelector } from 'react-redux';
import { GetInsuranceCompanies } from '../config/InsuranceApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const InsuranceArchivedTab = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      search: '',
      corporate_type: '',
    },
  });
  const { insuranceCompaniesList } = useSelector((state) => state.InsuranceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies } = roleHasPermissionList;

  const [isShow, setIsShow] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(0);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    type: 'Archived',
    search: '',
    corporate_type: '',
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetInsuranceCompanies(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleFilter = (data) => {
    body.corporate_type = data.corporate_type === 'No Select' ? '' : data.corporate_type;
    body.search = data.search;
    fetchList();
  };

  const clearFilters = () => {
    reset();
    fetchList();
  };

  const filters = (
    <>
      <Grid item xs={6} md={3}>
        <MuiTextField
          name="search"
          label={t('Search')}
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <MuiSelect
          label={t('corporate_type')}
          name="corporate_type"
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {corporateTypeList?.map((item, index) => (
            <MenuItem value={item?.title} key={index + item?.id}>
              {item.title}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={2}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </>
  );

  const handlePageChange = useCallback((page) => {
    // console.log(body);
    body.start_point = page - 1;
    dispatch(GetInsuranceCompanies(body));
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(body);
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    dispatch(GetInsuranceCompanies(body));
    setRowsPerPage(newPerPage);
  }, []);

  return (
    <>
      <Box sx={boxWrapper}>
        <PermissionsGate access={insurance_companies?.view}>
          <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit(handleFilter)}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>Filter</HeadTitle>
                <Wrapper>
                  <IconButton
                    sx={{
                      backgroundColor: (t) => (isShow ? t.palette.gray.lighter : ''),
                      color: (t) => (isShow ? t.palette.secondary.main : ''),
                    }}
                    onClick={() => setIsShow(!isShow)}
                  >
                    <FilterAltIcon />
                  </IconButton>
                  <IconButton onClick={() => clearFilters()}>
                    <FilterAltOffIcon />
                  </IconButton>
                </Wrapper>
              </TitleWrapper>
            </Grid>
            {isShow ? filters : ''}
            <Grid item xs={12}>
              <InsuranceArchivedTable
                loading={loading}
                totalRows={totalRows}
                tableData={insuranceCompaniesList?.data}
                handlePageChange={handlePageChange}
                handlePerRowsChange={handlePerRowsChange}
              />
            </Grid>
          </Grid>
        </PermissionsGate>
      </Box>
    </>
  );
};

export default InsuranceArchivedTab;

const corporateTypeList = [
  {
    id: 1,
    title: 'Insurance',
  },
  {
    id: 2,
    title: 'TPA',
  },
  {
    id: 3,
    title: 'Creditor',
  },
];
