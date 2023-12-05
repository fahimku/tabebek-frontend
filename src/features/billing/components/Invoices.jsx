import { useRef } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../components/form/MuiTextField';
import { GetNewInvoices } from '../config/BillingApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiSelect from '../../../components/form/MuiSelect';
import { debounceFunc, getDateFormate } from '../../../constants/helper';
import SearchInvoiceDoctor from '../blocks/invoice-blocks/invoice-table/SearchInvoiceDoctor';
import InvoiceTable from '../blocks/invoice-blocks/invoice-table/InvoiceTable';
import SearchInvoicePatient from '../blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { handleInvoiceStatus } from '../config/BillingSlice';
import { useCallback } from 'react';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { useNavigate } from 'react-router-dom';
import AddIcon from '@mui/icons-material/Add';
import SearchCreatedBy from '../blocks/SearchCreatedBy';
import SearchApprovedBy from '../blocks/SearchApprovedBy';

const Invoices = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const invNoRef = useRef();
  const draftNoRef = useRef();
  const { control, watch, setValue } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
      invoice_number: '',
      invoice_status: '',
      search: '',
      bill_type: '',
      start_date: null,
      end_date: null,
      patient_id: '',
      staff_id: '',
      draft_number: '',
      created_by_id: '',
      approved_by_id: '',
    },
  });
  const { invoiceList } = useSelector((state) => state.BillingSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_performa_invoice } = roleHasPermissionList;
  // console.log(invoiceList);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(false);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    invoice_number: watch('invoice_number'),
    search: watch('search'),
    bill_type: watch('bill_type'),
    start_date: null,
    end_date: null,
    patient_id: watch('patient_id'),
    staff_id: watch('staff_id'),
    draft_number: watch('draft_number'),
    created_by_id: watch('created_by_id'),
    approved_by_id: watch('approved_by_id'),
  };

  const fetchList = () => {
    setLoading(true);
    body.invoice_number = watch('invoice_number');
    body.search = watch('search');
    body.invoice_status = watch('invoice_status');
    body.bill_type = watch('bill_type');
    body.patient_id = watch('patient_id');
    body.staff_id = watch('staff_id');
    body.draft_number = watch('draft_number');
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.created_by_id = watch('created_by_id') || '';
    body.approved_by_id = watch('approved_by_id') || '';
    dispatch(GetNewInvoices(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
    dispatch(handleInvoiceStatus(false));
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

  const handleInvChange = useCallback(
    debounceFunc((newValue) => {
      invNoRef.current = newValue;
      body.invoice_number = invNoRef.current;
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

  const handleInvStatus = (newValue) => {
    body.invoice_status = newValue;
    fetchList();
  };

  const handleBillType = (newValue) => {
    if (newValue === 'Cash') body.bill_type = newValue;
    else if (newValue === 'Insurance') {
      body.bill_type = 'Insurance,Cash Insurance,Credit Insurance';
    } else {
      body.bill_type = 'Credit,Credit Insurance,Cash Credit';
    }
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

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoiceDoctor fetchData={handleDocName} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={invNoRef}
          name="invoice_number"
          label={t('Invoice No.')}
          required={false}
          changehandler={(newValue) => handleInvChange(newValue)}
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
          name="invoice_status"
          label="Status"
          changeHandler={(newValue) => handleInvStatus(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {invoiceTypeList.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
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
          label={t('end_date')}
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
            {t('Invoices')}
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
                      invoiceType: 'Patient',
                    },
                  })
                }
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
        <InvoiceTable
          tableData={invoiceList?.data}
          filters={isShow ? filters : ''}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
          fetchList={fetchList}
        />
      </Box>
    </>
  );
};

export default Invoices;

const billTypeList = ['Cash', 'Insurance', 'Credit'];
const invoiceTypeList = ['Draft', 'Discount', 'Paid', 'Unpaid', 'Partially Paid', 'Cancelled', 'Deleted'];

export const invoiceWrapper = {
  boxShadow: '0px 1px 2px rgba(25, 39, 52, .05), 0px 0px 4px rgba(25, 39, 52, .1)',
  borderRadius: '10px',
  padding: '13px',
  backgroundColor: '#fff',
  marginTop: '24px',
};
