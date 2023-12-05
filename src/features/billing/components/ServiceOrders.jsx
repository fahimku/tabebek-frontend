import React, { useCallback, useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from '../../../components/form/MuiTextField';
import { GetServiceOrders } from '../config/BillingApi';
import MuiDatePicker from '../../../components/form/MuiDatePicker';
import MuiSelect from '../../../components/form/MuiSelect';
import { debounceFunc, getDateFormate } from '../../../constants/helper';
import { invoiceWrapper } from './Invoices';
import ServiceOrderTable from '../blocks/service-order-blocks/ServiceOrderTable';
import SearchInvoicePatient from '../blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { useRef } from 'react';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import SearchCreatedBy from '../blocks/SearchCreatedBy';

const ServiceOrders = () => {
  const dispatch = useDispatch();
  const aptId = useRef();
  const fetchData = useRef(false);
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      appointment_id: '',
      search: '',
      bill_type: '',
      patient_id: '',
      start_date: null,
      end_date: null,
      created_by_id: '',
    },
  });
  const { serviceOrderList } = useSelector((state) => state.BillingSlice);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(false);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    appointment_id: watch('appointment_id'),
    search: watch('search'),
    bill_type: watch('bill_type'),
    patient_id: watch('patient_id'),
    start_date: null,
    end_date: null,
    created_by_id: watch('created_by_id'),
  };

  const fetchList = useCallback(() => {
    setLoading(true);
    // console.log(body);
    body.appointment_id = watch('appointment_id');
    body.search = watch('search');
    body.bill_type = watch('bill_type');
    body.patient_id = watch('patient_id');
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.created_by_id = watch('created_by_id') || '';
    // console.log(body);
    dispatch(GetServiceOrders(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  }, []);

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList();
  }, []);

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
    fetchList();
  };

  const handleAptId = useCallback(
    debounceFunc((newValue) => {
      aptId.current = newValue;
      body.appointment_id = aptId.current;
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

  const handleStartDate = (newValue) => {
    body.start_date = getDateFormate(newValue);
    fetchList();
  };

  const handleEndDate = (newValue) => {
    body.end_date = getDateFormate(newValue);
    fetchList();
  };

  const handlePageChange = useCallback((page) => {
    // console.log(body);
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    // console.log(body);
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const handleReset = () => {
    reset();
    setValue('patient_id', '');
    fetchList();
  };

  const filters = (
    // <Grow in={isShow} style={{ transformOrigin: '0 0 0' }} {...(isShow ? { timeout: 1000 } : {})}>
    <Grid container spacing={2} marginTop component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_id"
          label={t('Appointment ID')}
          required={false}
          changehandler={(newValue) => handleAptId(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="bill_type"
          label={t('Bill Type')}
          changeHandler={(newValue) => handleBillType(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Select Bill type</MenuItem>
          {billTypeList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchCreatedBy fetchData={handleCreatedByName} modName="service order" />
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
          // isfuture={true}
          inputFormat="dd-MM-yyyy"
          handleChange={(newValue) => handleEndDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn
          type="reset"
          marginLeft="0"
          variant="contained"
          startIcon={<FilterAltOffIcon />}
          text="Clear Filters"
          onClick={() => handleReset()}
        />
      </Grid> */}
    </Grid>
    // </Grow>
  );

  return (
    <>
      <Box sx={invoiceWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Service Orders')}</HeadTitle>
          <Wrapper>
            <IconButton
              sx={{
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
        <ServiceOrderTable
          tableData={serviceOrderList?.data}
          filters={isShow ? filters : ''}
          loading={loading}
          totalRows={totalRows}
          body={body}
          fetchList={fetchList}
          setRowsPerPage={setRowsPerPage}
          handlePageChange={handlePageChange}
          handlePerRowsChange={handlePerRowsChange}
        />
      </Box>
    </>
  );
};

export default ServiceOrders;

const billTypeList = ['Cash', 'Insurance', 'Credit'];

{
  /* <IconButton
sx={{
  borderRadius: '0',
  ':hover': {
    backgroundColor: (t) => t.palette.primary.main,
    color: (t) => t.palette.common.white,
  },
}}
onClick={() => setIsShow(!isShow)}
>
<FilterAltOffIcon />
</IconButton> */
}
