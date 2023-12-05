import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import MuiTextField from '../../../components/form/MuiTextField';
import { useDispatch, useSelector } from 'react-redux';
import { GetInsuranceCompanies } from '../../insurance/pages/policies/config/PolicyApi';
import MuiAutoComplete from '../../../components/form/MuiAutoComplete';
import { GetPerformaInvoices, creditCompaniesInPerforma } from '../config/BillingApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import { debounceFunc, getDateFormate } from '../../../constants/helper';
import PerformaTable from '../blocks/performa-invoice/PerformaTable';
import { invoiceWrapper } from './Invoices';
import SearchInvoicePatient from '../blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import SearchInvoiceDoctor from '../blocks/invoice-blocks/invoice-table/SearchInvoiceDoctor';
import MuiSelect from 'src/components/form/MuiSelect';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import SearchCreatedBy from '../blocks/SearchCreatedBy';
import SearchApprovedBy from '../blocks/SearchApprovedBy';

const PerformaInvoices = () => {
  const dispatch = useDispatch();
  // const navigate = useNavigate();
  const fetchDataRef = useRef(false);
  const insRef = useRef();
  const navigate = useNavigate();
  const performaNoRef = useRef();
  const draftNoRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      patient_id: '',
      bill_type: '',
      staff_id: '',
      draft_number: '',
      credit_id: '',
      invoice_number: null,
      insurance_id: null,
      start_date: null,
      end_date: null,
      created_by_id: '',
      approved_by_id: '',
    },
  });
  const { insuranceCompaniesList } = useSelector((state) => state?.PolicySlice);
  const { performaInvoiceList, performaCreditList } = useSelector((state) => state?.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;
  // console.log(performaInvoiceList);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(false);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    patient_id: watch('patient_id'),
    staff_id: watch('staff_id'),
    insurance_id: watch('insurance_id'),
    invoice_number: watch('invoice_number'),
    bill_type: watch('bill_type'),
    credit_id: watch('credit_id'),
    draft_number: watch('draft_number'),
    start_date: null,
    end_date: null,
    created_by_id: watch('created_by_id'),
    approved_by_id: watch('approved_by_id'),
  };

  const fetchList = () => {
    setLoading(true);
    body.patient_id = watch('patient_id') || null;
    body.staff_id = watch('staff_id') || null;
    body.insurance_id = watch('insurance_id')?.id || null;
    body.credit_id = watch('credit_id')?.id || null;
    body.invoice_number = watch('invoice_number') || null;
    body.bill_type = watch('bill_type') || '';
    body.draft_number = watch('draft_number') || null;
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.created_by_id = watch('created_by_id') || '';
    body.approved_by_id = watch('approved_by_id') || '';
    dispatch(GetPerformaInvoices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchDataRef.current) return;
    fetchDataRef.current = true;
    fetchList();
  }, []);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    fetchList();
  };

  const handleDocName = (newValue) => {
    setValue('staff_id', newValue);
    body.staff_id = newValue || '';
    fetchList();
  };

  const handleInsuranceId = useCallback(
    debounceFunc((newValue) => {
      insRef.current = newValue;
      body.insurance_id = insRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handlePerformaNo = useCallback(
    debounceFunc((newValue) => {
      performaNoRef.current = newValue;
      body.invoice_number = performaNoRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handleDraftChange = useCallback(
    debounceFunc((newValue) => {
      draftNoRef.current = newValue;
      body.draft_number = draftNoRef.current;
      return fetchList();
    }, 1000),
    []
  );

  const handleBillType = (newValue) => {
    body.bill_type = newValue;
    fetchList();
  };

  const handleCreatedByName = (newValue) => {
    setValue('created_by_id', newValue || '');
    body.created_by_id = newValue || '';
    fetchList();
  };

  const handleApprovedByName = (newValue) => {
    setValue('approved_by_id', newValue || '');
    body.approved_by_id = newValue || '';
    fetchList();
  };

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    fetchList();
  };

  const filters = (
    <Grid container spacing={2} marginTop={0} marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoiceDoctor fetchData={handleDocName} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="invoice_number"
          label={t('Performa No.')}
          changehandler={(newValue) => handlePerformaNo(newValue)}
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={draftNoRef}
          name="draft_number"
          label={t('Draft No.')}
          required={false}
          changehandler={(newValue) => handleDraftChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="bill_type"
          label="Bill Type"
          changeHandler={(newValue) => handleBillType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {billTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      {watch('bill_type') === 'Insurance' && (
        <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
          <MuiAutoComplete
            name="insurance_id"
            label={t('Insurance Company')}
            list={insuranceCompaniesList}
            getOptionLabel={(option) => option.name || ''}
            onOpen={() => {
              if (insuranceCompaniesList?.length === 0) {
                dispatch(GetInsuranceCompanies());
              }
            }}
            changehandler={(newValue) => handleInsuranceId(newValue)}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}
      {watch('bill_type') === 'Credit' && (
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="credit_id"
            label={t('Credit Company')}
            disableClearable={true}
            list={performaCreditList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option?.name || ''}
            onOpen={() => {
              if (performaCreditList?.length === 0) {
                dispatch(creditCompaniesInPerforma());
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      )}

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchCreatedBy fetchData={handleCreatedByName} modName="invoice" />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchApprovedBy fetchData={handleApprovedByName} modName="invoice" />
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          handleChange={(newValue) => handleStartDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          isfuture={true}
          inputFormat="dd-MM-yyyy"
          handleChange={(newValue) => handleEndDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={invoiceWrapper}>
        <TitleWrapper>
          <HeadTitle>
            {t('performa invoices')}
            <PermissionsGate access={billing_performa_invoice?.add}>
              <IconButton
                sx={{
                  marginLeft: '5px',
                  ':hover': {
                    backgroundColor: (t) => t.palette.primary.main,
                    color: (t) => t.palette.common.white,
                  },
                }}
                onClick={() =>
                  navigate(`/performa/create-simple-invoice`, {
                    state: {
                      invoiceType: 'Customer',
                    },
                  })
                }
                // onClick={() => navigate('/performa/create-performa')}
              >
                <AddIcon />
              </IconButton>
            </PermissionsGate>
          </HeadTitle>
          <Wrapper>
            <IconButton
              sx={{
                marginLeft: '5px',
                ':hover': {
                  backgroundColor: (t) => t.palette.primary.main,
                  color: (t) => t.palette.common.white,
                },
              }}
              onClick={() => setIsShow(!isShow)}
            >
              <FilterAltIcon />
            </IconButton>
          </Wrapper>
        </TitleWrapper>
        <PerformaTable
          tableData={performaInvoiceList?.data}
          filters={isShow ? filters : ''}
          loading={loading}
          body={body}
          fetchList={fetchList}
          totalRows={totalRows}
          setRowsPerPage={setRowsPerPage}
        />
      </Box>
    </>
  );
};

export default PerformaInvoices;

const billTypeList = ['Credit', 'Insurance'];

// const performaTableHead = [
//   'performa no.',
//   'date',
//   'patient mrn',
//   'patient name',
//   'Approval no.',
//   'company',
//   'doctor name',
//   'new amt',
//   'vat amt',
//   'action',
// ];

{
  /* <Box mt={3}>
{performaInvoiceList?.total_rows !== 0 ? (
  <>
    <MuiTable headlist={performaTableHead}>
      {performaInvoiceList?.data?.map((item) => (
        <TableRow key={item?.id}>
          <TableCell>{item?.perfoma_id}</TableCell>
          <TableCell>{item?.invoice_date}</TableCell>
          <TableCell>{item?.patient_mrn}</TableCell>
          <TableCell>{item?.patient_name}</TableCell>
          <TableCell>{item?.approval_number}</TableCell>
          <TableCell>{item?.insurance_company_name}</TableCell>
          <TableCell>{item?.doctor_name}</TableCell>
          <TableCell>{item?.insurance_credit_receivable}</TableCell>
          <TableCell>{item?.vat_on_insurance_credit_receivable}</TableCell>
          <TableCell align="center">
            <InvoiceToolbar handleOpen={() => handleOpenPreview(item?.id)}>
              <PerformaPrint invoice={printAbleInvoice} />
            </InvoiceToolbar>
          </TableCell>
        </TableRow>
      ))}
    </MuiTable>
    <MuiPagination
      page={page1}
      rowsPerPage={rowsPerPage1}
      setPage={setPage1}
      setRowsPerPage={setRowsPerPage1}
      label={t('performa invoice per page')}
      count={performaInvoiceList?.total_rows}
    />
  </>
) : (
  <NoData value={t('performa invoices')} />
)}
</Box> */
}
