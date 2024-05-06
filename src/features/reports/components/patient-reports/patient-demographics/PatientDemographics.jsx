import {
  Autocomplete,
  Box,
  Checkbox,
  Chip,
  CircularProgress,
  FormControlLabel,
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
import DatePicker from 'react-datepicker';

import {
  ExportAppointmentSummary,
  GetBuSpSubSpAndStaff,
  GetReportBUApi,
  AllAppointmentsData,
  getPatientRegisterUser,
  patientRegistrationFileReport,
  getPatientRegistrationFileExport,
} from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate, debounceFunc } from '../../../../../constants/helper';
import { handleFiltersPatientDemographics, handleSpSubSpStaff } from '../../../config/ReportsSlice';
import MuiSelect from '../../../../../components/form/MuiSelect';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientDemographicsTable from './PatientDemographicsTable';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { get } from 'jquery';

const PatientDemographics = () => {
  const dispatch = useDispatch();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      patient_id: '',
      speciality_ids: [],
      sub_speciality_ids: [],
      staff_ids: [],
      branch_id: '',
      start_date: getToday(),
      end_date: getToday(),
      start_point: 0,
      limit: 10,
      appointment_status: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { filtersPatientDemographics } = useSelector((state) => state.ReportsSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [selectedStaff, setSelectedStaff] = useState([]);
  const [speciality, setSpeciality] = useState([]);
  const [subSpeciality, setSubSpeciality] = useState([]);
  const [tableData, setTableData] = useState([]);
  const [patientRegisterUsers, setPatientRegisterUsers] = useState([]);
  const [isClear, setIsClear] = useState(false);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');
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

  const body = {
    patient_id: (filtersPatientDemographics.patient_id && filtersPatientDemographics.patient_id?.id) || '',
    start_date: filtersPatientDemographics.start_date || '',
    end_date: filtersPatientDemographics.end_date || '',
    bill_type: '',
    country_id: (filtersPatientDemographics.country_id && filtersPatientDemographics.country_id.phone) || '',
    gender: filtersPatientDemographics.gender || '',
    created_by_id: (filtersPatientDemographics?.created_by_id && filtersPatientDemographics?.created_by_id?.id) || '',
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);

    body.patient_id = (filtersPatientDemographics.patient_id && filtersPatientDemographics.patient_id?.id) || '';
    body.start_date = getDateFormate(filtersPatientDemographics.start_date) || '';
    body.end_date = getDateFormate(filtersPatientDemographics.end_date) || '';
    body.bill_type = '';
    body.country_id =
      (filtersPatientDemographics.country_id && filtersPatientDemographics.country_id.phone) || '' || '';
    body.gender = filtersPatientDemographics.gender || '';
    body.created_by_id =
      (filtersPatientDemographics?.created_by_id && filtersPatientDemographics?.created_by_id?.id) || '';

    dispatch(patientRegistrationFileReport(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
    dispatch(getPatientRegisterUser())
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPatientRegisterUsers(data?.data);
        }
      });
    fetchList();
  }, []);

  const handleFilters = () => {
    setRowsPerPage(10);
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

  const handlePkgArr = (row) => {
    var name = [];
    var codeArr = [];
    row?.package_information?.map((i) => {
      name.push(i?.english_description);
      codeArr.push(`Pkg - ${i?.code}`);
    });
    return {
      name,
      codeArr,
    };
  };
  const downloadExcel = async () => {
    const body = {
      patient_id: (filtersPatientDemographics.patient_id && filtersPatientDemographics.patient_id?.id) || '',
      start_date: filtersPatientDemographics.start_date || '',
      end_date: filtersPatientDemographics.end_date || '',
      bill_type: '',
      country_id: (filtersPatientDemographics.country_id && filtersPatientDemographics.country_id.phone) || '',
      gender: filtersPatientDemographics.gender || '',
      created_by_id: (filtersPatientDemographics?.created_by_id && filtersPatientDemographics?.created_by_id?.id) || '',
      start_point: 0,
      limit: rowsPerPage,
    };

    dispatch(getPatientRegistrationFileExport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array
        let count = 0;
        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array
            count = count + 1;
            result.push([
              count,
              row?.registration_date || '',
              row?.salutation || '',
              row?.patient_mrn || '',
              ` ${row?.first_name || ''} ${row?.family_name || ''}`,
              row?.iqama_id_no || '',
              row?.phone || '',
              row?.email || '',
              row?.id_type || '',
              row?.iqama_id_no || '',
              row?.gender || '',
              row?.dob ? moment(row?.dob).format('DD-MM-YYYY') : '',
              row?.hijri_date_of_birth ? moment(row?.hijri_date_of_birth).format('DD-MM-YYYY') : '',
              row.bill_type || '',
              row.reference_mrn || '',
              row?.country_information?.name || '',
              row?.created_by_information?.name || '',
              row?.patient_categorie || '',
              row?.religion || '',
              row?.profession || '',
              row?.language || '',
              row?.new_born || '',
              row?.address || '',
              row?.marital_status || '',
              row?.location || '',
              row?.referred_by || '',
              row?.blood_group || '',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'Serial No',
              'Registration Date',
              'Salutation',
              'Patient MRN',
              'Patient Name',
              'Iqama / ID',
              'Phone',
              'Email',
              'Id Type',
              'Iqama Id No',
              'Gender',
              'Dob',
              'Hijri Dob',
              'Bill Type',
              'Reference MRN',
              'Nationality',
              'Created By',
              'Patient Category',
              'Religion',
              'Profession',
              'Language',
              'New Born',
              'Address',
              'Marital Status',
              'Location',
              'Referred By',
              'Blood Group',
            ],
            ...(flattenedArray || []),
          ],
          'Patient-Demographics'
        );
      });
  };
  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        } - ${option?.phone || ''} `
      : '';

  const handleFilter = (args) => {
    dispatch(handleFiltersPatientDemographics(args));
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
      <Grid item xs={6} md={3}>
        <Autocomplete
          size="small"
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={filtersPatientDemographics.patient_id || ''}
          onChange={(_, data) => {
            handleFilter({ check: 'patient_id', value: data });
          }}
          // inputValue={filtersPatientDemographics.staff_id}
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
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={patientRegisterUsers}
          getOptionLabel={(option) => option.name || ''}
          value={filtersPatientDemographics.created_by_id}
          onChange={(e, newValue) => {
            handleFilter({
              check: 'created_by_id',
              value: newValue,
            });
          }}
          renderInput={(params) => <TextField focused {...params} label="Created By" placeholder="Select..." />}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={['Male', 'Female', 'Other']}
          getOptionLabel={(option) => option}
          value={filtersPatientDemographics.gender}
          onChange={(e, newValue) => {
            handleFilter({
              check: 'gender',
              value: newValue,
            });
          }}
          renderInput={(params) => <TextField focused {...params} label="Gender" placeholder="Select..." />}
        />
      </Grid>

      <Grid item xs={6} md={3}>
        <Autocomplete
          name="country_id"
          label={t('country')}
          //   defaultValue={country_list[0]}
          size="small"
          options={country_list}
          value={filtersPatientDemographics.country_id}
          isOptionEqualToValue={(option, value) => option?.value === value?.value}
          getOptionLabel={(option) => option?.label || ''}
          renderOption={(props, option) => {
            return (
              <li {...props}>
                <Box component="span" mr={2}>
                  <ReactCountryFlag countryCode={option?.code} svg />
                </Box>
                {option?.label}
              </li>
            );
          }}
          endIcon={
            filtersPatientDemographics?.country_id?.code && (
              <ReactCountryFlag countryCode={filtersPatientDemographics?.country_id?.code || ''} svg />
            )
          }
          renderInput={(params) => (
            <TextField
              size="small"
              InputLabelProps={{ shrink: true }}
              focused
              {...params}
              label="Country Code"
              placeholder="Select multiple.."
            />
          )}
          onChange={(_, newValue) => {
            handleFilter({
              check: 'country_id',
              value: newValue,
            });
          }}
        />
      </Grid>
      {/* <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={['Cash']}
          getOptionLabel={(option) => option}
          value={filtersPatientDemographics.bill_type}
          onChange={(e, newValue) => {
            handleFilter({
              check: 'bill_type',
              value: newValue,
            });
          }}
          renderInput={(params) => <TextField focused {...params} label="Bill Type" placeholder="Select multiple.." />}
        />
      </Grid> */}

      <Grid item xs={6} md={3}>
        <CustomDatePicker label={t('Start Date')}>
          <DatePicker
            selected={filtersPatientDemographics.start_date}
            // maxDate={filtersPatientDemographics?.end_date}
            onChange={(date) => {
              handleFilter({ check: 'start_date', value: date });
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            className="custom-date-picker"
          />
        </CustomDatePicker>
      </Grid>

      <Grid item xs={6} md={3}>
        <CustomDatePicker label={t('End Date')}>
          <DatePicker
            selected={filtersPatientDemographics?.end_date}
            // minDate={filtersPatientDemographics?.start_date}
            onChange={(date) => {
              handleFilter({ check: 'end_date', value: date });
            }}
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
            className="custom-date-picker"
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} md={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={reportTableWrapper}>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/reports" />
            Patient Demographics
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
        <PatientDemographicsTable
          tableData={tableData || []}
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

export default PatientDemographics;

const statusList = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show', 'Walk In'];

const insuranceStyle = {
  '& .MuiAutocomplete-tag': {
    height: '1.4rem',
    fontSize: '12px !important',
    maxWidth: '70px !important',
    '& .MuiChip-deleteIcon': {
      fontSize: '15px !important',
    },
  },
};
