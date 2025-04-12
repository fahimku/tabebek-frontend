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
import React, { useCallback, useEffect, useRef, useState } from 'react';
import GoBack from '../../../../../components/ui/GoBack';
import { HeadTitle, TitleWrapper, Wrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { GetPatientDCBalance2Report, GetPatientReferralsRpt } from '../../../config/ReportsApi';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { debounceFunc, getFixedAmount } from '../../../../../constants/helper';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientReferralsRptRptTable from './PatientReferralsRptRptTable';
import moment from 'moment';
import { CalendarPatient, CalendarStaff } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { handleFiltersPatientsReferrals } from 'src/features/reports/config/ReportsSlice';
import MuiTextField from 'src/components/form/MuiTextField';
import DatePicker from 'react-datepicker';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import MuiSelect from 'src/components/form/MuiSelect';

const PatientReferralsRpt = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const patientRef = useRef('');
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      from_business_unit_id: '',
      to_business_unit_id: '',
      from_staff_id: '',
      to_staff_id: '',
      patient_id: '',
      service_order_number: '',
      invoice_number: '',
      start_date: '',
      end_date: '',
    },
  });
  const { filtersPatientReferrals, patientReferralsRptList } = useSelector((state) => state.ReportsSlice);
  const { calendarPatientList, calendarStaffList } = useSelector((state) => state.ApptCalendarSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const body = {
    from_business_unit_id: filtersPatientReferrals?.from_business_unit_id?.id || '',
    to_business_unit_id: filtersPatientReferrals?.to_business_unit_id?.id || '',
    from_staff_id: filtersPatientReferrals?.from_staff_id?.id || '',
    to_staff_id: filtersPatientReferrals?.to_staff_id?.id || '',
    patient_id: filtersPatientReferrals?.patient_id?.id || '',
    service_order_number: filtersPatientReferrals?.service_order_number || '',
    invoice_number: filtersPatientReferrals?.invoice_number || '',
    code: filtersPatientReferrals?.referral_code || '',
    status: filtersPatientReferrals?.status || '',
    start_date: filtersPatientReferrals?.start_date || '',
    end_date: filtersPatientReferrals?.end_date || '',
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    var sDate = filtersPatientReferrals?.start_date
      ? moment(filtersPatientReferrals?.start_date).format('DD-MM-YYYY')
      : '';
    var eDate = filtersPatientReferrals?.end_date ? moment(filtersPatientReferrals?.end_date).format('DD-MM-YYYY') : '';
    body.from_business_unit_id = filtersPatientReferrals?.from_business_unit_id?.id || '';
    body.to_business_unit_id = filtersPatientReferrals?.to_business_unit_id?.id || '';
    body.from_staff_id = filtersPatientReferrals?.from_staff_id?.id || '';
    body.to_staff_id = filtersPatientReferrals?.to_staff_id?.id || '';
    body.patient_id = filtersPatientReferrals?.patient_id?.id || '';
    body.service_order_number = filtersPatientReferrals?.service_order_number || '';
    body.invoice_number = filtersPatientReferrals?.invoice_number || '';
    body.code = filtersPatientReferrals?.referral_code || '';
    body.status = filtersPatientReferrals?.status === 'Completed' ? 'Approved' : filtersPatientReferrals?.status || '';
    body.start_date = sDate || '';
    body.end_date = eDate || '';

    dispatch(GetPatientReferralsRpt(body))
      .unwrap()
      .then(({ data }) => {
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef?.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleStaffOpen = () => {
    if (calendarStaffList?.length === 0) dispatch(CalendarStaff());
  };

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

  const handleFilters = () => {
    setRowsPerPage(10);
    fetchList();
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersPatientsReferrals(args));
  };

  const downloadExcel = async () => {
    // Flatten the array
    dispatch(GetPatientReferralsRpt(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row) => {
              // Add speciality to the result array
              result.push([
                row?.code || "",
                row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-',
                row?.patient_mrn || '',
                ` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
                row?.iqama_id_no || '',
                row?.from_staff_name || '',
                row?.to_staff_name || '',
                row?.order_number || '',
                row.invoice_number || '',
                getFixedAmount(row?.net_amount) || '',
                getFixedAmount(row?.commission) || 0,
                row?.status || '',
              ]);

              return result;
            }, []);
          handleDownloadXLSX(
            [
              [
                "Code",
                'Date',
                'Patient MRN',
                'Patient Name',
                'Iqama / ID',
                'Referred By',
                'Referred To',
                'SO No.',
                'INV No.',
                'Net Amount',
                'Referral Earning',
                'Status',
              ],
              ...(flattenedArray || []),
            ],
            'Patient Referrals'
          );
        }
      })
  };

  const filters = (
    <Grid
      container
      spacing={2}
      component="form"
      marginTop
      noValidate
      onSubmit={handleSubmit((data) => handleFilters(data))}
    >
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          label={t('From Practitioner')}
          value={filtersPatientReferrals?.from_staff_id || ''}
          getOptionLabel={(option) => option?.name || ''}
          isOptionEqualToValue={(option, value) => option?.name === value?.name}
          disableClearable={false}
          getOptionDisabled={(option) => option?.name === filtersPatientReferrals?.to_staff_id?.name}
          size="small"
          onChange={(_, newValue) => handleFilter({ check: 'from_staff_id', value: newValue })}
          options={calendarStaffList || []}
          onOpen={() => handleStaffOpen()}
          renderInput={(params) => (
            <TextField
              focused
              {...params}
              size="small"
              label={t('Referred By')}
              placeholder="Select Practitioner ..."
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          label={t('To Practitioner')}
          value={filtersPatientReferrals.to_staff_id || ''}
          getOptionLabel={(option) => option.name || ''}
          isOptionEqualToValue={(option, value) => option?.name === value?.name}
          disableClearable={false}
          getOptionDisabled={(option) => option?.name === filtersPatientReferrals?.from_staff_id?.name}
          size="small"
          onChange={(_, newValue) => handleFilter({ check: 'to_staff_id', value: newValue })}
          options={calendarStaffList || []}
          onOpen={() => handleStaffOpen()}
          renderInput={(params) => (
            <TextField
              focused
              {...params}
              size="small"
              label={t('Referred To')}
              placeholder="Select Practitioner ..."
            />
          )}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={filtersPatientReferrals.patient_id || ''}
          onChange={(_, data) => {
            handleFilter({ check: 'patient_id', value: data });
          }}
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
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="service_order_number"
          label={t('Service Order Number')}
          placeholder="123456"
          inputValue={filtersPatientReferrals?.service_order_number}
          changehandler={(newValue) => handleFilter({ check: 'service_order_number', value: newValue })}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="invoice_number"
          label={t('Invoice Number')}
          placeholder="123456"
          inputValue={filtersPatientReferrals?.invoice_number}
          changehandler={(newValue) => handleFilter({ check: 'invoice_number', value: newValue })}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="referral_code"
          label={t('Referral Code')}
          placeholder="123456"
          inputValue={filtersPatientReferrals?.referral_code}
          changehandler={(newValue) => handleFilter({ check: 'referral_code', value: newValue })}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSelect
          name="status"
          label={t('Status')}
          value={filtersPatientReferrals?.status}
          changeHandler={(newValue) => handleFilter({ check: 'status', value: newValue })}
        >
          <MenuItem value="">All</MenuItem>
          {['Completed', 'Cancelled'].map((item) => (
            <MenuItem value={item}>{item}</MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          selected={filtersPatientReferrals?.start_date}
          onChange={(newValue) => handleFilter({ check: 'start_date', value: newValue })}
          className="custom-date-picker"
          label="Start Date"
          dateFormat="dd/MM/yyyy"
          placeholderText="DD/MM/YYYY"
          isClearable
        />

      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          selected={filtersPatientReferrals?.end_date}
          onChange={(newValue) => handleFilter({ check: 'end_date', value: newValue })}
          className="custom-date-picker"
          label={"End Date"}
          dateFormat="dd/MM/yyyy"
          placeholderText="DD/MM/YYYY"
          isClearable
        />
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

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

  // const pName = (option) =>
  //   option?.patient_mrn
  //     ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
  //         option?.family_name || ''
  //       } - ${option?.phone || ''} `
  //     : '';
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${option?.family_name || ''
      } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Internal Referrals
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>Export as pdf</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>Export as excel</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <PatientReferralsRptRptTable
          tableData={patientReferralsRptList?.data || []}
          filters={filters}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default PatientReferralsRpt;
