import { useRef } from 'react';
import { Box, Grid, IconButton } from '@mui/material';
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

const PendingBulkApts = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const invNoRef = useRef();
  const aprlNoRef = useRef();
  const serviceOrderNumberRef = useRef();
  const receiptNumberRef = useRef();
  const { control, setValue, watch, reset } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
      patient_id: '',
      approval_number: '',
      status: '',
      start_date: getToday(),
      end_date: getToday(),
      invoice_number: '',
      patient_id: '',
      receipt_number: '',
      service_order_number: '',
    },
  });
  const { bulkAppoinmentList } = useSelector((state) => state.BulkAppointmentSlice);
  // console.log(bulkAppoinmentList);

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  let body = {
    start_point: 0,
    limit: rowsPerPage,
    patient_id: watch('patient_id') || '',
    approval_number: watch('approval_number'),
    invoice_number: watch('invoice_number'),
    start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
    end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
    receipt_number: watch('receipt_number') || '',
    service_order_number: watch('service_order_number') || '',
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetPendingBulkApts(body))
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
    // dispatch(GetBranchPractitioners());
    // dispatch(handleInvoiceStatus(false));
  }, []);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    fetchList();
  };

  const handleInvChange = debounceFunc((newValue) => {
    invNoRef.current = newValue;
    body.invoice_number = invNoRef.current;
    return fetchList();
  }, 1000);

  const handleSerOrderChange = debounceFunc((newValue) => {
    console.log('newValue', newValue);
    serviceOrderNumberRef.current = newValue;
    body.service_order_number = serviceOrderNumberRef.current;
    return fetchList();
  }, 1000);

  const handleRecpNumberChange = debounceFunc((newValue) => {
    receiptNumberRef.current = newValue;
    body.receipt_number = receiptNumberRef.current;
    return fetchList();
  }, 1000);

  const handleAprlChange = debounceFunc((newValue) => {
    invNoRef.current = newValue;
    body.approval_number = aprlNoRef.current;
    return fetchList();
  }, 1000);

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    fetchList();
  };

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

  const filters = (
    <>
      <Box display={'flex'} justifyContent={'flex-end'}>
        <IconButton
          sx={{
            mt: '0.125rem',
            p: '0.4325rem',
            ml: '0.3125rem',
            ':hover': {
              backgroundColor: (t) => t.palette.primary.main,
              color: (t) => t.palette.common.white,
            },
          }}
          onClick={() => setIsShowFilter((o) => !o)}
        >
          <FilterAltIcon />
        </IconButton>
        <IconButton
          sx={{
            mt: '0.125rem',
            p: '0.4325rem',
            ml: '0.3125rem',
            ':hover': {
              backgroundColor: (t) => t.palette.primary.main,
              color: (t) => t.palette.common.white,
            },
          }}
          onClick={() => {
            reset();
            fetchRef.current = null;
            invNoRef.current = null;
            aprlNoRef.current = null;
            serviceOrderNumberRef.current = null;
            receiptNumberRef.current = null;
            body = {
              start_point: 0,
              limit: rowsPerPage,
              patient_id: watch('patient_id') || '',
              approval_number: watch('approval_number'),
              invoice_number: watch('invoice_number'),
              start_date: getDateFormate(watch('start_date')) || getDateFormate(getToday()),
              end_date: getDateFormate(watch('end_date')) || getDateFormate(getToday()),
              receipt_number: watch('receipt_number') || '',
              service_order_number: watch('service_order_number') || '',
            };

            fetchList();
          }}
        >
          <FilterAltOffIcon />
        </IconButton>
      </Box>
      {isShowFilter && (
        <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <SearchInvoicePatient fetchData={handlePatientName} />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
        </Grid>
      )}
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
