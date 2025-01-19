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
  getPatientsStatusReport,
} from '../../../config/ReportsApi';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { getToday, getDateFormate, debounceFunc } from '../../../../../constants/helper';
import {
  handleFiltersPatientDemographics,
  handleFiltersPatientStatusReport,
  handleSpSubSpStaff,
} from '../../../config/ReportsSlice';
import MuiSelect from '../../../../../components/form/MuiSelect';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientStatusReportTable from './PatientStatusReportTable';
import SearchInvoicePatient from 'src/features/billing-new/components/SearchInvoicePatient';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { get } from 'jquery';
import i18n from 'src/i18n/i18n';

const PatientStatusReport = () => {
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
  const { filtersPatientStatusReport } = useSelector((state) => state.ReportsSlice);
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
    date:
      moment()
        .subtract(filtersPatientStatusReport.date || 0, 'days')
        .format('DD-MM-YYYY') || '',
    // bill_type: filtersPatientStatusReport.bill_type || '',
    bill_type: '',
    patient_id: watch("patient_id")?.id || "",
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);

    body.date =
      moment()
        .subtract(filtersPatientStatusReport.date || 0, 'days')
        .format('DD-MM-YYYY') || '';
    // body.date = '';
    // body.bill_type = filtersPatientStatusReport.bill_type ;
    body.bill_type = '';
    body.patient_id = watch("patient_id")?.id || ""
    dispatch(getPatientsStatusReport(body))
      .unwrap()
      .then(({ data }) => {
        setTableData(data?.data);
        setTotalRows(data?.total_rows);
        setLoading(false);
      });
  };

  useEffect(() => {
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

  const handlePatient = newValue => {
    setValue("patient_id", newValue || "");
  }

  const downloadExcel = async () => {
    const body = {
      date:
        moment()
          .subtract(filtersPatientStatusReport.date || 0, 'days')
          .format('DD-MM-YYYY') || '',
      bill_type: '',
      start_point: 0,
      patient_id:"",
      limit: 1000000,
    };

    dispatch(getPatientsStatusReport(body))
      .unwrap()
      .then(async ({ data }) => {
        // Flatten the array

        const flattenedArray =
          data?.data &&
          data?.data?.length > 0 &&
          data?.data?.reduce((result, row) => {
            // Add speciality to the result array

            result.push([
              row?.patient_mrn || '-',
              ` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `,
              row?.iqama_id_no || '-',
              row?.phone || '-',
              row?.email || '-',
              row?.registration_date ? moment(row?.registration_date).format('DD-MM-YYYY') : '-',

              row?.country_information?.name || '-',
              row?.last_appt?.appointment_date || '-',
              row?.last_appt?.appointment_id || '-',
              row?.last_appt?.doctor_name || '-',
              row?.last_appt?.speciality || '-',

              (row?.last_appt?.services &&
                row?.last_appt?.services.length > 0 &&
                row?.last_appt?.services
                  .map((val) => val[i18n.dir() === 'ltr' ? 'english_description' : 'arabic_description'])
                  .toString()) ||
                '-',
            ]);

            return result;
          }, []);

        await handleDownloadXLSX(
          [
            [
              'Patient MRN',
              'Patient Name',
              'National ID',
              'Phone',
              'Email',
              'Registration Date',
              'Country',
              'Last Appt date',
              'Appt ID',
              'Doctor',
              'Speclaity',
              'Service',
            ],
            ...(flattenedArray || []),
          ],
          'Patient-Status-Report'
        );
      });
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersPatientStatusReport(args));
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
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <Autocomplete
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={['Cash', 'Insurance', 'Credit']}
          getOptionLabel={(option) => option || ''}
          value={filtersPatientStatusReport.bill_type}
          onChange={(e, newValue) => {
            handleFilter({
              check: 'bill_type',
              value: newValue,
            });
          }}
          renderInput={(params) => <TextField focused {...params} label={t('bill_type')} placeholder="Select..." />}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <SearchInvoicePatient fetchData={handlePatient} />
      </Grid>

      <Grid item xs={12} sm={6} md={3} xl={2}>
        <TextField
          label={t('interval')}
          focused
          fullWidth
          size="small"
          placeholder=""
          type="number"
          onChange={(e) => {
            const val = e.target.value.replace(/[^0-9]/g, '');

            // Ensure the value is non-negative
            if (val === '' || parseInt(val) >= 0) {
              handleFilter({
                check: 'date',
                value: val,
              });
            }
          }}
          inputProps={{ min: '0', step: '1' }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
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
            {t('patient_status_report')}
          </HeadTitle>
          <Wrapper>
            <IconButton onClick={(event) => setShow(event.currentTarget)}>
              <MoreVertIcon />
            </IconButton>
            {/* menu */}
            <DropDown ddlist={[]} control={show} setcontrol={setShow}>
              <MenuItem disabled>{t('export_as_pdf')}</MenuItem>
              <MenuItem onClick={() => downloadExcel()}>{t('export_as_excel')}</MenuItem>
            </DropDown>
          </Wrapper>
        </TitleWrapper>
        <PatientStatusReportTable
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

export default PatientStatusReport;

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
