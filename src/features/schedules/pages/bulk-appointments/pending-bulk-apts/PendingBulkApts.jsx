import { useRef } from 'react';
import { Autocomplete, Box, Grid, IconButton, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { invoiceWrapper } from 'src/features/billing/components/Invoices';
import PendingBulkTable from './components/PendingBulkTable';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { GetPendingBulkApts } from '../config/BulkAppointmentApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { handleFiltersBulkApt, handleResetFilters } from '../config/BulkAppointmentSlice';
import DatePicker from 'react-datepicker';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetReportBUCredit, GetReportBUInsurance } from 'src/features/reports/config/ReportsApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CompanyProfileSlice from 'src/features/comapny-profile/config/CompanyProfileSlice';
import moment from 'moment';

const PendingBulkApts = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const invNoRef = useRef();
  const aprlNoRef = useRef();
  const serviceOrderNumberRef = useRef();
  const receiptNumberRef = useRef();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUCreditList, reportBUInsuranceList } = useSelector((state) => state.ReportsSlice);

  const { control, setValue, watch, reset, handleSubmit } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
    },
  });
  const { bulkAppoinmentList, filtersBulkApt } = useSelector((state) => state.BulkAppointmentSlice);

  // console.log(bulkAppoinmentList);

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  let body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    const fetchObj = {
      ...body,
      patient_id: filtersBulkApt?.patient_id || '',
      start_date: filtersBulkApt?.start_date ? moment(filtersBulkApt?.start_date).format('MM-DD-YYYY') : '',
      end_date: filtersBulkApt?.end_date ? moment(filtersBulkApt?.end_date).format('MM-DD-YYYY') : '',
      insurance_id: (filtersBulkApt?.insurance_id && filtersBulkApt?.insurance_id?.id) || '',
      so_number: filtersBulkApt?.so_number || '',
      bill_type: filtersBulkApt?.bill_type || '',
      credit_id:
        filtersBulkApt?.bill_type === 'Credit' || filtersBulkApt?.bill_type === '' ? filtersBulkApt?.bill_type : '',
      insurance_id:
        filtersBulkApt?.bill_type === 'Insurance' || filtersBulkApt?.bill_type === ''
          ? filtersBulkApt?.insurance_id
          : '',
      invoice_number: filtersBulkApt?.invoice_number || '',
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetPendingBulkApts(fetchObj))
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
    dispatch(GetReportBUCredit(userData?.default_login_business_unit_id));
    dispatch(GetReportBUInsurance(userData?.default_login_business_unit_id));

    fetchList();
    // dispatch(GetBranchPractitioners());
    // dispatch(handleInvoiceStatus(false));
  }, []);

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };
  const handleFilter = (args) => {
    dispatch(handleFiltersBulkApt(args));
  };

  const filters = (
    <>
      <Box display={'flex'} justifyContent={'flex-end'}>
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
            dispatch(handleResetFilters());
            fetchList();
          }}
        >
          <FilterAltOffIcon />
        </IconButton>
      </Box>
      {isShowFilter && (
        <Grid
          container
          spacing={2}
          marginBottom
          marginTop
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => fetchList())}
        >
          <Grid item xs={6} md={4} lg={3}>
            <SearchInvoicePatient
              fetchData={(value) => {
                handleFilter({ check: 'patient_id', value });
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              name="so_number"
              label={t('So Number')}
              placeholder={t('So Number')}
              required={false}
              changehandler={(newValue) => handleFilter({ check: 'so_number', value: newValue })}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              name="invoice_number"
              label={t('invoice_number')}
              placeholder={t('Invoice Number')}
              required={false}
              changehandler={(newValue) => handleFilter({ check: 'so_number', value: newValue })}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={6} md={4} lg={3}>
            <MuiAutoComplete
              name="bill_type"
              label={t('Bill Type')}
              list={['Cash', 'Credit', 'Insurance']}
              inputValue={filtersBulkApt?.bill_type}
              getOptionLabel={(option) => option || ''}
              changehandler={(value) => {
                handleFilter({ check: 'bill_type', value });
              }}
            />
          </Grid>

          {(filtersBulkApt?.bill_type === 'Insurance' || filtersBulkApt?.bill_type === '') && (
            <Grid item xs={6} md={4} lg={3}>
              <Autocomplete
                name="insurance_id"
                disableClearable={true}
                value={filtersBulkApt?.insurance_id}
                options={reportBUInsuranceList}
                onChange={(_, value) => {
                  handleFilter({ check: 'insurance_id', value });
                }}
                renderInput={(params) => (
                  <TextField
                    label={t('Insurance Company')}
                    placeholder="choose"
                    {...params}
                    variant="outlined"
                    size="small"
                    focused
                  />
                )}
                getOptionLabel={(option) => option?.name || ''}
              />
            </Grid>
          )}
          {(filtersBulkApt?.bill_type === 'Credit' || filtersBulkApt?.bill_type === '') && (
            <Grid item xs={6} md={4} lg={3}>
              <Autocomplete
                name="credit_id"
                disableClearable={true}
                value={filtersBulkApt?.credit_id}
                options={reportBUCreditList}
                onChange={(_, value) => {
                  handleFilter({ check: 'credit_id', value });
                }}
                renderInput={(params) => (
                  <TextField
                    label={t('Credit Company')}
                    placeholder="choose"
                    {...params}
                    variant="outlined"
                    size="small"
                    focused
                  />
                )}
                getOptionLabel={(option) => option?.name || ''}
              />
            </Grid>
          )}

          <Grid item xs={6} md={4} lg={3}>
            <CustomDatePicker label={<>{t('Start Date')}</>}>
              <DatePicker
                selected={filtersBulkApt.start_date}
                // maxDate={filtersBulkApt?.end_date}
                onChange={(value) => {
                  handleFilter({ check: 'start_date', value });
                }}
                dateFormat="dd/MM/yyyy"
                placeholderText="DD/MM/YYYY"
                isClearable
                className="custom-date-picker"
              />
            </CustomDatePicker>
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <CustomDatePicker label={t('End Date')}>
              <DatePicker
                selected={filtersBulkApt.end_date}
                // maxDate={filtersBulkApt?.end_date}
                onChange={(value) => {
                  handleFilter({ check: 'end_date', value });
                }}
                dateFormat="dd/MM/yyyy"
                placeholderText="DD/MM/YYYY"
                isClearable
                className="custom-date-picker"
              />
            </CustomDatePicker>
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiSubmitBtn marginLeft={'0px'} text={t('filters')} />
          </Grid>
        </Grid>
      )}
      {/* {isShowFilter && (
        <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
          <Grid item xs={6} md={4} lg={3}>
            <SearchInvoicePatient fetchData={handlePatientName} />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              innerRef={invNoRef}
              name="approval_number"
              placeholder={t('Approval No.')}
              required={false}
              changehandler={(newValue) => handleAprlChange(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              innerRef={invNoRef}
              name="invoice_number"
              placeholder={t('Invoice No.')}
              required={false}
              changehandler={(newValue) => handleInvChange(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              innerRef={receiptNumberRef}
              name="receipt_number"
              placeholder={t('Receipt Number')}
              required={false}
              changehandler={(newValue) => handleRecpNumberChange(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              innerRef={serviceOrderNumberRef}
              name="service_order_number"
              placeholder={t('Service Order Number')}
              required={false}
              changehandler={(newValue) => handleSerOrderChange(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiDatePicker
              name="start_date"
              placeholder="start_date"
              maxDate={watch('end_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleStartDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiDatePicker
              name="end_date"
              minDate={watch('start_date')}
              inputFormat="dd-MM-yyyy"
              handleChange={(newValue) => handleEndDate(newValue)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
        </Grid>
      )} */}
    </>
  );

  return (
    <>
      <Box sx={invoiceWrapper}>
        <PendingBulkTable
          tableData={bulkAppoinmentList?.data}
          filters={filters}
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

export default PendingBulkApts;
