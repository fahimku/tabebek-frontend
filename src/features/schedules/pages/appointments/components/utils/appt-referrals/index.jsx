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
import { getDateFormate } from 'src/constants/helper';
import { useFormik } from 'formik';
import moment from 'moment';

const AptReferrals = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { servicesList, servicetypeList, serviceClassificationList } = useSelector((state) => state.ServiceSlice);
  const { subspecialitiesWithIdList, businessUnitStaffList, aptFilters, aptSpecialitiesList } = useSelector(
    (state) => state.AppointmentSlice
  );

  const { control, watch, handleSubmit, setValue, reset } = useForm({
    defaultValues: {
      patient_id: '',
      to_staff_id: '',
      bill_type: '',
      speciality_id: '',
      sub_speciality_id: '',
      status: '',
      start_date: '',
      end_date: '',
      from_staff_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [data, setData] = useState([]);
  const [subClassificationList, setSubClassificationList] = useState([]);

  const formik = useFormik({
    initialValues: {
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
    },
    onSubmit: (values) => {
      fetchList();
    },
  });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handlePageChange = useCallback((page) => {
    formik.setFieldValue('start_point', page - 1);
    fetchList();
  }, []);

  const handlePerRowsChange = (newPerPage, page) => {
    page = 0;
    // body.start_point = 0;
    // body.limit = newPerPage;
    console.log('helo', page, newPerPage);
    formik.setFieldValue('limit', newPerPage);
    formik.setFieldValue('start_point', 0);
    setRowsPerPage(newPerPage);
    fetchList(newPerPage);
  };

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

  const handleSpeciality = (newValue) => {
    formik.setFieldValue('speciality_id', newValue || '');
    // body.speciality_id = newValue?.id || '';
  };
  const handleSubSpeciality = (newValue) => {
    formik.setFieldValue('sub_speciality_id', newValue || '');
    // body.sub_speciality_id = newValue?.id || '';
  };
  const handlePatientName = (newValue) => {
    formik.setFieldValue('patient_id', newValue || '');
    // body.patient_id = newValue?.id || '';
  };
  const handleToStaffId = (newValue) => {
    formik.setFieldValue('to_staff_id', newValue || '');
    // body.to_staff_id = newValue?.id || '';
  };
  const handleFromStaffId = (newValue) => {
    formik.setFieldValue('from_staff_id', newValue || '');
    // body.from_staff_id = newValue?.id || '';
  };
  const handleEndDate = (newValue) => {
    formik.setFieldValue('end_date', newValue || '');
    // body.end_date = getDateFormate(newValue) || '';
  };
  const handleStartDate = (newValue) => {
    formik.setFieldValue('start_date', newValue || '');
    // body.start_date = getDateFormate(newValue) || '';
  };

  // const handleStaffId = (newValue) => {
  //   setValue('staff_id', newValue || '');
  //   body.staff_id = newValue || '';
  // };

  const fetchList = (limitRecords) => {
    const {
      patient_id,
      to_staff_id,
      bill_type,
      speciality_id,
      sub_speciality_id,
      status,
      start_date,
      end_date,
      from_staff_id,
      limit,
      start_point,
    } = formik.values;
    setLoading(true);
    dispatch(
      AppointmentReferral({
        patient_id: patient_id?.id || '',
        to_staff_id: to_staff_id?.id || '',
        from_staff_id: from_staff_id?.id || '',
        speciality_id: speciality_id?.id || '',
        sub_speciality_id: sub_speciality_id?.id || '',
        start_date: start_date ? moment(start_date).format('DD-MM-YYYY') : '',
        end_date: end_date ? moment(end_date).format('DD-MM-YYYY') : '',
        bill_type,
        status,
        limit: limitRecords || limit,
        start_point,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
          setData(data?.data);
        }
      });
  };
  const filters = (
    <Grid container spacing={2} component="form" noValidate onSubmit={formik.handleSubmit}>
      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={aptSpecialitiesList || []}
          onChange={(_, newValue) => handleSpeciality(newValue)}
          getOptionLabel={(option) => option?.speciality_name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Speciality')} placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={subspecialitiesWithIdList || []}
          onChange={(_, newValue) => handleSubSpeciality(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Speciality')} placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={businessUnitStaffList || []}
          onChange={(_, newValue) => handleFromStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('From Doctor')} placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={businessUnitStaffList || []}
          onChange={(_, newValue) => handleToStaffId(newValue)}
          getOptionLabel={(option) => option?.name || ''}
          renderInput={(params) => <TextField focused {...params} label={t('To Doctor')} placeholder="Choose" />}
        />
      </Grid>

      <Grid item xs={12} md={3}>
        <SearchInvoicePatient fetchData={handlePatientName} />
      </Grid>

      <Grid item xs={12} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={['Active', 'Archived']}
          onChange={(_, newValue) => handleBusinessUnitId(newValue)}
          getOptionLabel={(option) => option || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Status')} placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <MuiDatePicker
          name="start_date"
          label={t('Start date')}
          maxDate={watch('start_date')}
          inputFormat="dd-MM-yyyy"
          handleChange={(newValue) => handleStartDate(newValue)}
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
          minDate={watch('end_date')}
          inputFormat="dd-MM-yyyy"
          control={control}
          handleChange={(newValue) => handleEndDate(newValue)}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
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
              formik.resetForm();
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
