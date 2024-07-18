import { useRef } from 'react';
import { Autocomplete, Box, Grid, IconButton, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { invoiceWrapper } from 'src/features/billing/components/Invoices';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { GetCompletedBulkApts } from '../config/BulkAppointmentApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import CompletedBulkTable from './components/CompletedBulkTable';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetReportBUCredit, GetReportBUInsurance } from 'src/features/reports/config/ReportsApi';
import { handleCompleteFiltersBulkApt, handleCompleteResetFilters } from '../config/BulkAppointmentSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import moment from 'moment';

const CompletedBulkApts = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const invNoRef = useRef();
  const aprlNoRef = useRef();
  const serviceOrderNumberRef = useRef();
  const receiptNumberRef = useRef();

  const { control, setValue, watch, reset, handleSubmit } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
      patient_id: '',
      approval_number: '',
      status: '',
      start_date: '',
      end_date: '',
      invoice_number: '',
      patient_id: '',
      receipt_number: '',
      service_order_number: '',
    },
  });
  const { bulkAppoinmentList, filtersCompleteBulkApt } = useSelector((state) => state.BulkAppointmentSlice);
  // console.log(bulkAppoinmentList);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { reportBUInsuranceList, reportBUCreditList } = useSelector((state) => state.ReportsSlice);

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
      patient_id: filtersCompleteBulkApt?.patient_id || '',
      start_date: filtersCompleteBulkApt?.start_date
        ? moment(filtersCompleteBulkApt?.start_date).format('DD-MM-YYYY')
        : '',
      end_date: filtersCompleteBulkApt?.end_date ? moment(filtersCompleteBulkApt?.end_date).format('DD-MM-YYYY') : '',
      insurance_id: (filtersCompleteBulkApt?.insurance_id && filtersCompleteBulkApt?.insurance_id?.id) || '',
      so_number: filtersCompleteBulkApt?.so_number || '',
      bill_type: filtersCompleteBulkApt?.bill_type || '',
      credit_id:
        filtersCompleteBulkApt?.bill_type === 'Credit' || filtersCompleteBulkApt?.bill_type === ''
          ? filtersCompleteBulkApt?.bill_type
          : '',
      insurance_id:
        filtersCompleteBulkApt?.bill_type === 'Insurance' || filtersCompleteBulkApt?.bill_type === ''
          ? filtersCompleteBulkApt?.insurance_id && filtersCompleteBulkApt?.insurance_id?.id
          : '',
      invoice_number: filtersCompleteBulkApt?.invoice_number || '',
      business_unit_id: userData?.default_login_business_unit_id,
    };

    // const fetchObj = {
    //   ...body,
    //   patient_id: filtersCompleteBulkApt?.patient_id || '',
    //   start_date: filtersCompleteBulkApt?.start_date
    //     ? moment(filtersCompleteBulkApt?.start_date).format('DD-MM-YYYY')
    //     : '',
    //   end_date: filtersCompleteBulkApt?.end_date ? moment(filtersCompleteBulkApt?.end_date).format('DD-MM-YYYY') : '',
    //   insurance_id:
    //     filtersCompleteBulkApt?.bill_type === 'Insurance' || filtersCompleteBulkApt?.insurance_id?.id
    //       ? filtersCompleteBulkApt?.insurance_id?.id
    //       : '',

    //   // insurance_id:
    //   //   filtersCompleteBulkApt?.insurance_id && filtersCompleteBulkApt?.insurance_id?.id
    //   //     ? filtersCompleteBulkApt?.insurance_id?.id
    //   //     : '',
    //   so_number: filtersCompleteBulkApt?.so_number || '',
    //   bill_type: filtersCompleteBulkApt?.bill_type || '',
    //   credit_id:
    //     filtersCompleteBulkApt?.bill_type === 'Credit' || filtersCompleteBulkApt?.bill_type === ''
    //       ? filtersCompleteBulkApt?.bill_type
    //       : '',

    //   invoice_number: filtersCompleteBulkApt?.invoice_number || '',
    //   business_unit_id: userData?.default_login_business_unit_id,
    // };

    dispatch(GetCompletedBulkApts(fetchObj))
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
    dispatch(handleCompleteFiltersBulkApt(args));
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
            dispatch(handleCompleteResetFilters());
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
              changehandler={(newValue) => handleFilter({ check: 'invoice_number', value: newValue })}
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
              inputValue={filtersCompleteBulkApt?.bill_type}
              getOptionLabel={(option) => option || ''}
              changehandler={(value) => {
                handleFilter({ check: 'bill_type', value });
              }}
            />
          </Grid>

          {(filtersCompleteBulkApt?.bill_type === 'Insurance' || filtersCompleteBulkApt?.bill_type === '') && (
            <Grid item xs={6} md={4} lg={3}>
              <Autocomplete
                name="insurance_id"
                disableClearable={true}
                value={filtersCompleteBulkApt?.insurance_id}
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
          {(filtersCompleteBulkApt?.bill_type === 'Credit' || filtersCompleteBulkApt?.bill_type === '') && (
            <Grid item xs={6} md={4} lg={3}>
              <Autocomplete
                name="credit_id"
                disableClearable={true}
                value={filtersCompleteBulkApt?.credit_id}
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
            <CustomDatePicker
              label={t('Start Date')}
              selected={filtersCompleteBulkApt.start_date}
              onChange={(value) => {
                handleFilter({ check: 'start_date', value });
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <CustomDatePicker
              label={t('End Date')}
              selected={filtersCompleteBulkApt.end_date}
              onChange={(value) => {
                handleFilter({ check: 'end_date', value });
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiSubmitBtn marginLeft={'0px'} text={t('filters')} />
          </Grid>
        </Grid>
      )}
    </>
  );

  return (
    <>
      <Box sx={invoiceWrapper}>
        <CompletedBulkTable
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

export default CompletedBulkApts;
