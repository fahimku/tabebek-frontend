import React, { useCallback, useEffect, useRef, useState } from 'react';
import ReferralsTable from './ReferralsTable';
import { AppointmentReferral } from '../../../config/AppointmentApi';
import { useDispatch } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import {
  Autocomplete,
  Box,
  CircularProgress,
  Grid,
  IconButton,
  InputAdornment,
  MenuItem,
  TextField,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import { useFormik } from 'formik';
import moment from 'moment';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

import { handleAppointmentReferralFilters } from '../../../config/AppointmentSlice';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import {
  CalendarPatient,
  CalendarSpStaff,
  CalendarStaff,
} from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { useNavigate } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';

const AptReferrals = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const navigate = useNavigate();

  const { appointmentReferralFilters } = useSelector((state) => state.AppointmentSlice);
  const { calendarPatientList, calendarStaffList, calendarSpList } = useSelector((state) => state.ApptCalendarSlice);

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [data, setData] = useState([]);

  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [show, setShow] = useState(false);
  const patientRef = useRef('');

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setPLoading(true);
        return dispatch(
          CalendarPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setPLoading(false);
        });
      }
    }, 1000),
    []
  );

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

    formik.setFieldValue('limit', newPerPage);
    formik.setFieldValue('start_point', 0);
    setRowsPerPage(newPerPage);
    fetchList(newPerPage);
  };

  useEffect(() => {
    dispatch(CalendarStaff())
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          // handleFilter({ check: 'staff_id', value: data?.data[0] });
          fetchList();
        }
      });
  }, []);

  const handleFilter = (args) => {
    dispatch(handleAppointmentReferralFilters(args));
  };

  // const pName = (option) =>
  //   option?.patient_mrn
  //     ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
  //         option?.family_name || ''
  //       } - ${option?.phone || ''} `
  //     : '';
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  const fetchList = (limitRecords) => {
    const { limit, start_point } = formik.values;
    setLoading(true);
    dispatch(
      AppointmentReferral({
        patient_id: (appointmentReferralFilters?.patient_id && appointmentReferralFilters?.patient_id?.id) || '',

        to_staff_id:
          appointmentReferralFilters?.to_staff_id && appointmentReferralFilters?.to_staff_id?.id !== -1
            ? appointmentReferralFilters?.to_staff_id?.id
            : '',
        from_staff_id:
          appointmentReferralFilters?.from_staff_id && appointmentReferralFilters?.from_staff_id?.id !== -1
            ? appointmentReferralFilters?.from_staff_id?.id
            : '',
        speciality_id:
          appointmentReferralFilters?.speciality_id && appointmentReferralFilters?.speciality_id?.id !== -1
            ? appointmentReferralFilters?.speciality_id?.id
            : '',
        sub_speciality_id:
          appointmentReferralFilters?.speciality_id && appointmentReferralFilters?.speciality_id?.id !== -1
            ? appointmentReferralFilters?.speciality_id?.sub_specialities &&
              appointmentReferralFilters?.speciality_id?.sub_specialities.length > 0 &&
              appointmentReferralFilters?.speciality_id?.sub_specialities[0].id
            : '',
        end_date: appointmentReferralFilters.end_date
          ? moment(appointmentReferralFilters.end_date).format('DD-MM-YYYY')
          : '',
        start_date: appointmentReferralFilters.start_date
          ? moment(appointmentReferralFilters.start_date).format('DD-MM-YYYY')
          : '',

        bill_type: '',
        status: appointmentReferralFilters.status || '',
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
      <Grid item xs={6} md={3}>
        <Autocomplete
          label={t('From Practitioner')}
          value={appointmentReferralFilters?.from_staff_id || ''}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.name === value?.name}
          disableClearable={false}
          getOptionDisabled={(option) => {
            if (option?.name === 'All') {
              return false;
            }
            return option?.name === appointmentReferralFilters?.to_staff_id.name;
          }}
          size="small"
          onChange={(_, newValue) => {
            handleFilter({ check: 'from_staff_id', value: newValue });
            // handleFilter({ check: 'speciality_id', value: newValue ? { id: -1, speciality_name: 'All' } : '' });
            if (newValue && newValue.id !== -1) {
              dispatch(
                CalendarSpStaff({
                  date: moment().format('DD-MM-YYYY'),
                  practitioner_id: newValue?.id,
                  allow_multiple_appointments: newValue?.allow_multiple_appointments,
                })
              );
            }
          }}
          options={[{ id: -1, name: 'All' }, ...(calendarStaffList || [])]}
          renderInput={(params) => (
            <TextField
              focused
              {...params}
              size="small"
              label={t('From Practitioner')}
              placeholder="Select Practitioner ..."
            />
          )}
        />
      </Grid>
      <Grid item xs={6} md={3}>
        <Autocomplete
          label={t('To Practitioner')}
          value={appointmentReferralFilters.to_staff_id || ''}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.name === value?.name}
          disableClearable={false}
          getOptionDisabled={(option) => {
            if (option?.name === 'All') {
              return false;
            }
            return option?.name === appointmentReferralFilters?.from_staff_id?.name;
          }}
          size="small"
          onChange={(_, newValue) => {
            handleFilter({ check: 'to_staff_id', value: newValue });
            // handleFilter({ check: 'speciality_id', value: newValue ? { id: -1, speciality_name: 'All' } : '' });
            if (newValue && newValue.id !== -1) {
              dispatch(
                CalendarSpStaff({
                  date: moment().format('DD-MM-YYYY'),
                  practitioner_id: newValue?.id,
                  allow_multiple_appointments: newValue?.allow_multiple_appointments,
                })
              );
            }
          }}
          options={[{ id: -1, name: 'All' }, ...(calendarStaffList || [])]}
          renderInput={(params) => (
            <TextField
              focused
              {...params}
              size="small"
              label={t('To Practitioner')}
              placeholder="Select Practitioner ..."
            />
          )}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          label={t('Speciality')}
          disabled={!appointmentReferralFilters.from_staff_id && !appointmentReferralFilters.to_staff_id}
          value={appointmentReferralFilters?.speciality_id || ''}
          getOptionLabel={(option) => option?.speciality_name || ''}
          isOptionEqualToValue={(option, value) => option?.speciality_name === value?.speciality_name}
          disableClearable={true}
          size="small"
          onChange={(_, newValue) => {
            handleFilter({ check: 'speciality_id', value: newValue });
          }}
          options={calendarSpList || []}
          renderInput={(params) => (
            <TextField focused {...params} size="small" label="Speciality" placeholder="Select Speciality ..." />
          )}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          size="small"
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={appointmentReferralFilters.patient_id || ''}
          onChange={(_, data) => {
            handleFilter({ check: 'patient_id', value: data });
          }}
          // inputValue={appointmentReferralFilters .staff_id}
          inputValue={patientName}
          onInputChange={(_, value) => {
            patientRef.current = value;
            setPatientName(value);
          }}
          renderInput={(params) => {
            params.inputProps.onKeyDown = (e) => handlePatientSearch(e);
            params.InputProps.endAdornment = (
              <>
                <InputAdornment position="end">
                  {PLoading && <CircularProgress color="inherit" size={20} />}
                </InputAdornment>
                {params.InputProps.endAdornment}
              </>
            );
            return (
              <TextField
                {...params}
                variant="outlined"
                size="small"
                focused
                label="Patient"
                placeholder="Search patient by name/ MRN/ Phone/ ID"
              />
            );
          }}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          sx={insuranceStyle}
          size="small"
          options={['Pending', 'Approved', 'Rejected']}
          value={appointmentReferralFilters.status}
          onChange={(_, value) => {
            handleFilter({ check: 'status', value });
          }}
          getOptionLabel={(option) => option || ''}
          renderInput={(params) => <TextField focused {...params} label={t('Status')} placeholder="Choose" />}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <CustomDatePicker
          label={t('Start Date')}
          selected={appointmentReferralFilters.start_date}
          maxDate={appointmentReferralFilters?.end_date}
          onChange={(date) => {
            handleFilter({ check: 'start_date', value: date });
          }}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <CustomDatePicker
          label={t('End Date')}
          selected={appointmentReferralFilters?.end_date}
          minDate={appointmentReferralFilters?.start_date}
          onChange={(date) => {
            handleFilter({ check: 'end_date', value: date });
          }}
        />
      </Grid>

      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0" />
      </Grid>
    </Grid>
  );

  const downloadExcel = async () => {
    const sDate = appointmentReferralFilters.start_date ? getDateFormate(appointmentReferralFilters.start_date) : null;
    const eDate = appointmentReferralFilters.end_date ? getDateFormate(appointmentReferralFilters.end_date) : null;

    const body = {
      patient_id: (appointmentReferralFilters?.patient_id && appointmentReferralFilters?.patient_id?.id) || '',

      to_staff_id:
        appointmentReferralFilters?.to_staff_id && appointmentReferralFilters?.to_staff_id?.id !== -1
          ? appointmentReferralFilters?.to_staff_id?.id
          : '',
      from_staff_id:
        appointmentReferralFilters?.from_staff_id && appointmentReferralFilters?.from_staff_id?.id !== -1
          ? appointmentReferralFilters?.from_staff_id?.id
          : '',
      speciality_id:
        appointmentReferralFilters?.speciality_id && appointmentReferralFilters?.speciality_id?.id !== -1
          ? appointmentReferralFilters?.speciality_id?.id
          : '',
      sub_speciality_id:
        appointmentReferralFilters?.speciality_id && appointmentReferralFilters?.speciality_id?.id !== -1
          ? appointmentReferralFilters?.speciality_id?.sub_specialities &&
            appointmentReferralFilters?.speciality_id?.sub_specialities.length > 0 &&
            appointmentReferralFilters?.speciality_id?.sub_specialities[0].id
          : '',
      bill_type: 'Cash',
      status: appointmentReferralFilters.status || '',
      start_date: sDate,
      end_date: eDate,
      start_point: 0,
      limit: 10000000000,
    };

    dispatch(AppointmentReferral(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array
        var flattenedArray = [];
        if (data?.data?.length > 0) {
          flattenedArray = data?.data?.reduce((result, row) => {
            var staticArr1 = [
              row.referral_date ? moment(row.referral_date).format('DD-MM-YYYY') : '-',
              `${row?.patient_information?.patient_mrn || ''}`,
              `${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''} ${row?.patient_information?.family_name || ''}`,
              row?.speciality_information?.name || '-',
              row?.sub_speciality_information?.name || '',
              row?.to_staff_information?.name || '',
              row?.from_staff_information?.name || '',
              row?.from_business_unit_information?.name || '',
              row?.status || '',
              row?.note || '-',
            ];
            result.push([...staticArr1]);
            return result;
          }, []);
        }

        var mainTitles = [
          'Date',
          'Patient MRN',
          'Patient Name',
          'Speciality',
          'Sub Speciality',
          'Practitioner',
          'Referred By',
          'Referred By Business Unit',
          'Status',
          'Note',
        ];

        await handleDownloadXLSX([mainTitles, ...(flattenedArray || [])], 'Referrals');
      });
  };

  return (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'end' }}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/appointment" />
            {t('referral')}
          </HeadTitle>
        </TitleWrapper>

        <Wrapper>
          <IconButton
            sx={{
              backgroundColor: (t) => (isShowFilter ? t.palette.grey[300] : ''),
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
          <MuiSubmitBtn
            text={t('new')}
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => {
              navigate('add');
            }}
          />
          <IconButton onClick={(event) => setShow(event.currentTarget)}>
            <MoreVertIcon />
          </IconButton>
          {/* menu */}
          <DropDown ddlist={[]} control={show} setcontrol={setShow}>
            <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
            <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
          </DropDown>
        </Wrapper>
      </Box>
      <Box sx={boxWrapper}>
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
