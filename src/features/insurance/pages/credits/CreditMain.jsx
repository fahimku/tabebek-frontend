import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Autocomplete, Box, Grid, IconButton, MenuItem, TextField } from '@mui/material';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch } from 'react-redux';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import MuiTextField from 'src/components/form/MuiTextField';
import { useForm } from 'react-hook-form';
import AddIcon from '@mui/icons-material/Add';
import { t } from 'i18next';
import MoreVertIcon from '@mui/icons-material/MoreVert';

import CreditTable from './credits-table';
import { useSelector } from 'react-redux';
import { CreditCusList, GetCreditCompany, GetInsuranceCompanies, InsTpaList, TpaInsurances } from './config/CreditApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { handleCreditFilters, handleResetFilters } from './config/CreditSlice';
import GoBack from 'src/components/ui/GoBack';
import ImportModal from 'src/components/ui/ImportModal';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';

const CreditMain = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const navigate = useNavigate(false);

  const { creditCompaniesList, creditFilters } = useSelector((state) => state.CreditSlice);

  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [loading, setLoading] = useState(0);
  const [customersInsurance, setCustomersInsurance] = useState([]);
  const [tpaInsurances, setTpaInsurances] = useState([]);
  const [show1, setShow1] = useState(false);
  const [isShow, setIsShow] = useState(true);
  const [menu1, setMenu1] = useState(null);

  const creditRef = useRef(null)

  const { handleSubmit, reset } = useForm({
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
      GetCreditCompany({
        ...body,
        ...{
          status: creditFilters?.status || '',
          code: creditFilters?.code || '',
          customer_id: creditFilters?.customer_id?.id || '',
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
    dispatch(CreditCusList())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setCustomersInsurance(data?.data);
        }
      });

    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);
  useEffect(() => {
    if (!creditRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = creditRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop={0}
      marginBottom={1}
      component="form"
      noValidate
      ref={creditRef}
      onSubmit={handleSubmit(fetchList)}
    >
      <Grid item xs={6} md={3}>
        <MuiTextField
          name="code"
          label={t('Code')}
          inputValue={creditFilters.code}
          changehandler={(value) => {
            handleFilter({ check: 'code', value });
          }}
          placeholder="Search code..."
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <Autocomplete
          options={['Draft', 'Approved']}
          getOptionLabel={(option) => option || ''}
          fullWidth
          value={creditFilters?.status || ''}
          size="small"
          onChange={(_, value) => {
            handleFilter({ check: 'status', value });
          }}
          renderInput={(params) => <TextField {...params} label="Status" variant="outlined" focused />}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          getOptionLabel={(option) => option.name || ''}
          options={customersInsurance || []}
          fullWidth
          size="small"
          value={creditFilters?.customer_id || ''}
          onChange={(_, value) => {
            handleFilter({ check: 'customer_id', value });

            if (value?.customer_type === 'TPA')
              dispatch(TpaInsurances(value?.id))
                .unwrap()
                .then(({ data }) => {
                  if (data?.data) {
                    setTpaInsurances(data?.data);
                  }
                });
          }}
          renderInput={(params) => <TextField {...params} label="Customers" variant="outlined" focused />}
        />
      </Grid>

      <Grid item xs={2}>
        <MuiSubmitBtn marginLeft={'0rem'} text={t('filter')} />
      </Grid>
    </Grid>
  );

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const handleFilter = (data) => {
    dispatch(handleCreditFilters(data));
  };

  const handleReset = () => {
    dispatch(handleResetFilters({
      filters: {
        customer_id: '',
        tpa_id: '',
        code: '',
        status: '',
        company_type: '',
      }
    }));
    setLoading(true);
    dispatch(
      GetCreditCompany({
        ...body,
        ...{
          status: '',
          code: '',
          customer_id: '',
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
  }

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/insurance-dashboard" />
          {t('creditors')}
        </HeadTitle>
        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShow ? t.palette.grey[300] : ''),
              color: (t) => (isShow ? t.palette.secondary.main : ''),
            }}
            onClick={() => setIsShow(!isShow)}
          >
            <FilterAltIcon />
          </IconButton>
          <IconButton onClick={handleReset}>
            <FilterAltOffIcon />
          </IconButton>

          <MuiSubmitBtn
            text={t('new')}
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => navigate('/credit-add')}
          />

          <IconButton onClick={(e) => setMenu1(e.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {isShow ? filters : ''}
          </Grid>
          <Grid item xs={12}>
            <CreditTable
              loading={loading}
              totalRows={totalRows}
              tableData={creditCompaniesList?.data}
              handlePageChange={handlePageChange}
              handlePerRowsChange={handlePerRowsChange}
              fetchList={fetchList}
            />
          </Grid>
        </Grid>
      </Box>
      {show1 && <ImportModal open={show1} close={() => setShow1(false)} name="insurance" type="insurance" />}
      {/* {menu1 && ( */}
      {!1 && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu1} setcontrol={setMenu1}>
          <MenuItem onClick={() => navigate('/insurance/policy')}>{t('Policies')}</MenuItem>

          <MenuItem onClick={() => setShow1(true)}>Import</MenuItem>
          <MenuItem onClick={() => dispatch(ExportFile('insurance'))}>Export</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default CreditMain;
