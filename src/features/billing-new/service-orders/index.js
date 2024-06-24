import React, { useCallback, useEffect, useState } from 'react';
import { Box, Grid, IconButton, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';
import { useRef } from 'react';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { GetServiceOrders } from './config/ServiceOrderApi';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import SearchInvoicePatient from '../components/SearchInvoicePatient';
import CreatedByAutoComplete from '../components/CreatedByAutoComplete';
import ServiceOrderTable from './service-order-table';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import SOImportDropdown from './service-order-table/SOImportDropdown';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { handleAppointmentData } from 'src/features/schedules/pages/appointments/config/AppointmentSlice';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { handleSOReset, handleSOSelectedItems } from './config/ServiceOrderSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { GetDoctorsBUApi } from 'src/features/reports/config/ReportsApi';
import { handleSplitPaymentMode } from '../payments/config/BillsPaymentSlice';

const ServiceOrders = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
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
      staff_id: '',
      code: '',
      approved_by_id: '',
      draft_number: '',
      order_number: '',
      status: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { serviceOrderList } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_orders } = roleHasPermissionList;
  // console.log(roleHasPermissionList);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [isShow, setIsShow] = useState(true);
  const [isClear, setIsClear] = useState(false);
  const [doctors, setDoctors] = useState([]);

  const body = {
    start_point: 0,
    limit: rowsPerPage,
    appointment_id: watch('appointment_id'),
    search: watch('search'),
    bill_type: watch('bill_type'),
    patient_id: watch('patient_id'),
    staff_id: watch('staff_id'),
    start_date: null,
    end_date: null,
    created_by_id: watch('created_by_id'),
    code: watch('code'),
    approved_by_id: watch('approved_by_id'),
    draft_number: watch('draft_number'),
    order_number: watch('order_number'),
    status: watch('status'),
  };

  const fetchList = useCallback(() => {
    setLoading(true);
    // console.log(body);
    body.appointment_id = watch('appointment_id');
    body.search = watch('search');
    body.bill_type = watch('bill_type');
    body.patient_id = watch('patient_id');
    body.staff_id = watch('staff_id')?.id || '';
    body.start_date = watch('start_date') ? getDateFormate(watch('start_date')) : null;
    body.end_date = watch('end_date') ? getDateFormate(watch('end_date')) : null;
    body.created_by_id = watch('created_by_id') || '';
    body.code = watch('code') || '';
    body.status = watch('status') || '';
    // console.log(body);
    dispatch(GetServiceOrders(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        } else {
          setLoading(false);
        }
      });
  }, []);

  useEffect(() => {
    if (fetchData.current) return;
    fetchData.current = true;
    fetchList();
  }, []);

  const handleDocOpen = () => {
    dispatch(GetDoctorsBUApi(userData?.default_login_business_unit_id))
      .unwrap()
      .then(({ data }) => {
        setDoctors(data?.data || []);
      });
  };

  const handlePatientName = (newValue) => {
    setIsClear(false);
    setValue('patient_id', newValue?.id || '');
    body.patient_id = newValue?.id || '';
    fetchList();
  };

  const handleAptId = useCallback(
    debounceFunc((newValue) => {
      // aptId.current = newValue;
      body.appointment_id = newValue;
      return fetchList();
    }, 1000),
    []
  );

  const handleDraftId = useCallback(
    debounceFunc((newValue) => {
      // aptId.current = newValue;
      body.draft_number = newValue;
      return fetchList();
    }, 1000),
    []
  );

  const handleOrderId = useCallback(
    debounceFunc((newValue) => {
      body.order_number = newValue;
      return fetchList();
    }, 1000),
    []
  );

  const handleDoctorChange = (newValue) => {
    setValue('staff_id', newValue);
    body.staff_id = newValue;
    fetchList();
  };

  const handleBillType = (newValue) => {
    body.bill_type = newValue;
    fetchList();
  };
  const handleStatus = (newValue) => {
    body.status = newValue;
    fetchList();
  };

  const handleCreatedByName = (newValue) => {
    setIsClear(false);
    setValue('created_by_id', newValue || '');
    body.created_by_id = newValue || '';
    fetchList();
  };

  const handleStartDate = (newValue) => {
    body.start_date = newValue ? getDateFormate(newValue) : null;
    fetchList();
  };

  const handleEndDate = (newValue) => {
    body.end_date = newValue ? getDateFormate(newValue) : null;
    fetchList();
  };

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

  const handleReset = () => {
    reset();
    setIsShow(true);
    setIsClear(true);
    fetchList();
  };

  const filters = (
    // <Grow in={isShow} style={{ transformOrigin: '0 0 0' }} {...(isShow ? { timeout: 1000 } : {})}>
    <Grid container spacing={2} component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatientName} isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="staff_id"
          label={t('Practitioner')}
          list={doctors}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleDoctorChange(newValue)}
          onOpen={() => handleDocOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="appointment_id"
          label={t('Appointment ID')}
          required={false}
          placeholder="123456"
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
          <MenuItem value="">Choose</MenuItem>
          {billTypeList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="draft_number"
          label={t('Draft Number')}
          required={false}
          placeholder="123456"
          changehandler={(newValue) => handleDraftId(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="order_number"
          label={t('Order Number')}
          required={false}
          placeholder="123456"
          changehandler={(newValue) => handleOrderId(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CreatedByAutoComplete fetchData={handleCreatedByName} modName="service order" isClear={isClear} />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="status"
          label={t('Status')}
          changeHandler={(newValue) => handleStatus(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">Choose</MenuItem>
          {statusList.map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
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

  const handleCreateOrder = () => {
    dispatch(
      handleSOSelectedItems({
        check: 'empty',
      })
    );
    dispatch(
      handleAppointmentData({
        check: 'reset',
      })
    );
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(
      handleSOReset({
        check: 'reset',
      })
    );
    navigate(`/add-service-order`);
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>
                {t('Service Orders')}
                <PermissionsGate access={billing_service_orders?.add}>
                  <IconButton
                    sx={{
                      marginLeft: '5px',
                      ':hover': {
                        backgroundColor: (t) => t.palette.primary.main,
                        color: (t) => t.palette.common.white,
                      },
                    }}
                    onClick={() => handleCreateOrder()}
                  >
                    <AddIcon />
                  </IconButton>
                </PermissionsGate>
              </HeadTitle>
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
                <IconButton onClick={() => handleReset()}>
                  <FilterAltOffIcon />
                </IconButton>
                <SOImportDropdown watch={watch} fetchList={fetchList} />
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            {isShow ? filters : ''}
          </Grid>
          <Grid item xs={12}>
            <ServiceOrderTable
              tableData={serviceOrderList?.data}
              filters=""
              loading={loading}
              totalRows={totalRows}
              body={body}
              setRowsPerPage={setRowsPerPage}
              handlePageChange={handlePageChange}
              handlePerRowsChange={handlePerRowsChange}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ServiceOrders;

const billTypeList = ['Cash'];
const statusList = [
  'Draft',
  'Cancelled',
  'To Deliver and Bill',
  'To Deliver',
  'To Bill',
  'Completed',
  'On Hold',
  'Closed',
];

// , 'Insurance', 'Credit'
