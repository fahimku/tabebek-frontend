import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReferralsTable from './ReferralsTable';
import { AppointmentReferral } from '../../../config/AppointmentApi';
import { useDispatch } from 'react-redux';
import { useForm } from 'react-hook-form';
import { Autocomplete, Box, Grid, IconButton, TextField } from '@mui/material';
import MuiTextField from 'src/components/form/MuiTextField';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper, boxWrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';

const AptReferrals = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { servicesList, servicetypeList, serviceClassificationList } = useSelector((state) => state.ServiceSlice);
  const { control, watch, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      search: '',
      classification_id: '',
      sub_classification_id: '',
      service_type: '',
      created_by_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [data, setData] = useState([]);
  const [subClassificationList, setSubClassificationList] = useState([]);

  const body = {
    patient_id: '',
    to_staff_id: '',
    bill_type: '',
    speciality_id: '',
    sub_speciality_id: '',
    status: '',
    start_date: '',
    end_date: '',
    from_staff_id: '',
    limit: 10,
    start_point: 0,
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(AppointmentReferral(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
          setData(data?.data);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleFilters = (data) => {
    setLoading(true);
    body.search = data?.search || '';
    // body.classification_id = data?.classification_id?.id || '';
    // body.sub_classification_id = data?.sub_classification_id?.id || '';
    // body.service_type = data?.service_type?.title || '';
    // body.created_by_id = data?.created_by_id || '';

    fetchList();
  };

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

  // const handlePageChange = (page) => {
  //   body.start_point = page - 1;
  //   if (reportBUList?.length !== 0) fetchList();
  // };

  // const handlePerRowsChange = (newPerPage, page) => {
  //   body.start_point = 0;
  //   body.limit = newPerPage;
  //   if (reportBUList?.length !== 0) fetchList();
  //   setRowsPerPage(newPerPage);
  // };

  const handlePatientName = (newValue) => {
    setValue('patient_id', newValue || '');
    body.patient_id = newValue || '';
  };
  // const handleBusinessUnitId = (newValue) => {
  //   setValue('business_unit_id', newValue || '');
  //   body.business_unit_id = newValue || '';
  // };
  // const handleStaffId = (newValue) => {
  //   setValue('staff_id', newValue || '');
  //   body.staff_id = newValue || '';
  // };

  // const filters = (
  //   <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit((data) => handleFilters(data))}>
  //     <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
  //       <MuiTextField
  //         name="search"
  //         label={t('Search')}
  //         required={false}
  //         control={control}
  //         rules={{
  //           required: false,
  //         }}
  //       />
  //     </Grid>
  //     <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
  //       <MuiAutoComplete
  //         name="classification_id"
  //         label={t('Classification')}
  //         list={serviceClassificationList}
  //         getOptionLabel={(option) => option?.name || ''}
  //         changehandler={(data) => {
  //           setValue('sub_classification_id', null);
  //           setSubClassificationList(data?.sub_classification);
  //         }}
  //         control={control}
  //         rules={{
  //           required: false,
  //         }}
  //       />
  //     </Grid>
  //     <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
  //       <MuiAutoComplete
  //         name="sub_classification_id"
  //         label={t('Sub Classification')}
  //         list={subClassificationList}
  //         getOptionLabel={(option) => option?.name || ''}
  //         control={control}
  //         rules={{
  //           required: false,
  //         }}
  //       />
  //     </Grid>
  //     <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
  //       <MuiAutoComplete
  //         name="service_type"
  //         label="Service Type"
  //         list={servicetypeList}
  //         getOptionLabel={(option) => option?.title || ''}
  //         control={control}
  //         rules={{
  //           required: false,
  //         }}
  //       />
  //     </Grid>
  //     {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
  //       <SearchCreatedBy fetchData={handleCreatedByName} modName="invoice" />
  //     </Grid> */}
  //     <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
  //       <MuiSubmitBtn text="Filter" marginLeft="0px" />
  //     </Grid>
  //   </Grid>
  // );

  const filters = (
    <Grid container spacing={2} component="form" noValidate onSubmit={handleSubmit((data) => handleFilters(data))}>
      <Grid item xs={12} md={3}>
        {/* <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={[]}
          onChange={(_, newValue) => handleBusinessUnitId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Business Unites')} placeholder="Choose" />}
        /> */}
      </Grid>
      <Grid item xs={12} md={3}>
        {/* <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={doctors}
          onChange={(_, newValue) => handleStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Doctors')} placeholder="Choose" />}
        /> */}
      </Grid>
      <Grid item xs={12} md={3}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>

      <Grid item xs={12} md={3}>
        {/* <MuiTextField
          name="search"
          label={t('Order Number')}
          placeholder="Search Order Number..."
          // changehandler={(newValue) => handleSearch(newValue)}
          changehandler={(newValue) => setValue('order_number', newValue)}
          control={control}
          rules={{
            required: false,
          }}
        /> */}
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          name="start_date"
          label={t('Start date')}
          maxDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          minDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="Filter" marginLeft="0px" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <Box sx={{ display: 'flex', justifyContent: 'end', mb: '0.25rem' }}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/appointment" />
              {t('Appointment Referrals')}
            </HeadTitle>
          </TitleWrapper>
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
              if (
                watch('search') !== '' ||
                watch('sub_classification_id') !== '' ||
                watch('service_type') !== '' ||
                watch('classification_id') !== ''
              ) {
                reset();
                handleFilters();
              }
            }}
          >
            <FilterAltOffIcon />
          </IconButton>
        </Box>
        <ReferralsTable
          tableData={data || []}
          filters={isShowFilter ? filters : <></>}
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

export default AptReferrals;
