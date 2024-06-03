import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { t } from 'i18next';
import InsuranceActiveTable from './InsuranceActiveTable';
import { useSelector } from 'react-redux';
import { GetInsuranceCompanies, InsTpaList, TpaInsurances } from '../config/InsuranceApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handlePayersFilters } from '../config/InsuranceSlice';

const InsuranceTable = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);

  const { insuranceCompaniesList, payersFilters } = useSelector((state) => state.InsuranceSlice);

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { insurance_companies } = roleHasPermissionList;

  const [isShow, setIsShow] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(0);
  const [customersInsurance, setCustomersInsurance] = useState([]);
  const [tpaInsurances, setTpaInsurances] = useState([]);

  const { handleSubmit, control, reset } = useForm({
    defaultValues: {
      search: '',
      corporate_type: '',
    },
  });

  const body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(
      GetInsuranceCompanies({
        ...body,
        ...{
          company_type:
            payersFilters?.customer_id?.customer_type === 'TPA' ? payersFilters?.customer_id?.customer_type : '',
          status: payersFilters?.status || '',
          code: payersFilters?.code || '',
          tpa_id: payersFilters?.tpa_id?.id || '',
          customer_id: payersFilters?.customer_id?.id || '',
        },
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.data?.total_rows);
        }
      });
  };

  useEffect(() => {
    dispatch(InsTpaList())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setCustomersInsurance(data?.data);
        }
      });
    if (payersFilters?.customer_id?.id) {
      dispatch(TpaInsurances(payersFilters?.customer_id?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.data) {
            setTpaInsurances(data?.data);
          }
        });
    }

    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const clearFilters = () => {
    reset();
    fetchList();
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop={0}
      marginBottom={1}
      component="form"
      noValidate
      onSubmit={handleSubmit(fetchList)}
    >
      <Grid item xs={6} md={3}>
        <MuiTextField
          name="code"
          label={t('Code')}
          inputValue={payersFilters.code}
          changehandler={(value) => {
            handleFilter({ check: 'code', value });
          }}
          placeholder="Search code..."
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <Autocomplete
          options={['Active', 'Archived']}
          getOptionLabel={(option) => option || ''}
          fullWidth
          value={payersFilters?.status || ''}
          size="small"
          onChange={(_, value) => {
            handleFilter({ check: 'status', value });
          }}
          renderInput={(params) => <TextField {...params} label="Status" variant="outlined" focused />}
        />
      </Grid>
      {/* <Grid item xs={6} md={3}>
        <Autocomplete
          getOptionLabel={(option) => option || ''}
          value={payersFilters?.customer_type || ''}
          options={['TPA', 'Credit', 'Insurance', 'Company', 'Individual', 'Proprietorship', 'Partnership']}
          fullWidth
          size="small"
          onChange={(_, value) => {
            handleFilter({ check: 'customer_type', value });
          }}
          renderInput={(params) => <TextField {...params} label="Customer Type" variant="outlined" focused />}
        />
      </Grid> */}
      <Grid item xs={6} md={3}>
        <Autocomplete
          getOptionLabel={(option) => option.name || ''}
          options={customersInsurance || []}
          fullWidth
          size="small"
          value={payersFilters?.customer_id || ''}
          onChange={(_, value) => {
            handleFilter({ check: 'customer_id', value });
          }}
          renderInput={(params) => <TextField {...params} label="Customers" variant="outlined" focused />}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <Autocomplete
          disabled={payersFilters?.customer_id?.customer_type !== 'TPA'}
          getOptionLabel={(option) => option.name || ''}
          options={tpaInsurances || []}
          fullWidth
          size="small"
          value={payersFilters?.tpa_id || ''}
          onChange={(_, value) => {
            handleFilter({ check: 'tpa_id', value });
          }}
          renderInput={(params) => <TextField {...params} label="TPA" variant="outlined" focused />}
        />
      </Grid>
      <Grid item xs={2}>
        <MuiSubmitBtn text={t('filter')} />
      </Grid>
    </Grid>
  );

  const handlePageChange = useCallback((page) => {
    // console.log(body);
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(body);
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const handleApiCall = (data) => {
    console.log('helllo israila');
  };
  const handleFilter = (data) => {
    dispatch(handlePayersFilters(data));
  };

  // const handleTableStatus = (status) => {
  //   var color = '';
  //   var bgColor = '';

  //   if (status === 'Active') {
  //     color = 'rgb(17, 141, 87)';
  //     bgColor = 'rgba(34, 197, 94, 0.16)';
  //   } else {
  //     color = 'rgb(183, 29, 24)';
  //     bgColor = 'rgba(255, 86, 48, 0.16)';
  //   }

  //   return (
  //     <>
  //       {status ? <MuiChip color={color} bgColor={bgColor} label={status === 'Approved' ? 'Completed' : status} /> : ''}
  //     </>
  //   );
  // };

  // const TableNameField = ({ row }) => {
  //   const handlePatientNavigate = () => {
  //     navigate(`update/${row?.id}`);
  //   };
  //   const name = (
  //     <Typography
  //       component="p"
  //       sx={{
  //         fontSize: '14px',
  //         fontWeight: '600',
  //         ':hover': {
  //           color: (t) => t.palette.primary.main,
  //           cursor: 'pointer',
  //         },
  //       }}
  //       onClick={() => handlePatientNavigate()}
  //     >
  //       <HtmlTooltip
  //         title={
  //           <Typography variant="caption" color="inherit">
  //             {row?.name}
  //           </Typography>
  //         }
  //       >
  //         <span>{`${row?.name} `}</span>
  //       </HtmlTooltip>
  //     </Typography>
  //   );
  //   return <CustomTableCell value={name} />;
  // };

  return (
    <>
      <Box sx={boxWrapper}>
        <PermissionsGate access={insurance_companies?.view}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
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
            <Grid item xs={12}>
              {isShow ? filters : ''}
            </Grid>
            <Grid item xs={12}>
              <InsuranceActiveTable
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

export default InsuranceTable;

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
