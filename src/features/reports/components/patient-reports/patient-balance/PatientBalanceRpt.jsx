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
import { GetPatientBalanceReport } from '../../../config/ReportsApi';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { getToday, getDateFormate, debounceFunc, getFixedAmount } from '../../../../../constants/helper';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientBalanceRptTable from './PatientBalanceRptTable';
import moment from 'moment';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { handleFiltersPatientBalance } from 'src/features/reports/config/ReportsSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PatientBalanceRpt = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit } = useForm({
    defaultValues: {
      patient_id: '',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { filtersPatientBalance, patientBalancesList } = useSelector((state) => state.ReportsSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');
  const patientRef = useRef('');

  const body = {
    patient_id: (filtersPatientBalance.patient_id && filtersPatientBalance.patient_id?.id) || '',
    start_date: filtersPatientBalance.start_date || '',
    end_date: filtersPatientBalance.end_date || '',
    bill_type: '',
  };

  const fetchList = () => {
    setLoading(true);
    body.patient_id = (filtersPatientBalance.patient_id && filtersPatientBalance.patient_id?.id) || '';
    body.start_date = getDateFormate(filtersPatientBalance.start_date) || '';
    body.end_date = getDateFormate(filtersPatientBalance.end_date) || '';
    body.bill_type = '';

    dispatch(GetPatientBalanceReport(body))
      .unwrap()
      .then(({ data }) => {
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef?.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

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
    fetchList();
  };

  const handleFilter = (args) => {
    dispatch(handleFiltersPatientBalance(args));
  };

  const downloadExcel = async () => {
    // Flatten the array
    // let count = 0;
    dispatch(GetPatientBalanceReport(body)).unwrap().then(({ data }) => {
      if (data?.success) {
        const flattenedArray =
          patientBalancesList?.data &&
          patientBalancesList?.data?.length > 0 &&
          patientBalancesList?.data?.reduce((result, row) => {
            // Add speciality to the result array
            // count = count + 1;
            result.push([
              // count,
              row?.patient_mrn || '',
              ` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
              row?.iqama_id_no || '',
              row?.phone || '',
              row?.id_type || '',
              row?.gender || '',
              row?.date_of_birth ? moment(row?.date_of_birth).format('DD-MM-YYYY') : '',
              row.bill_type || '',
              row?.name || '',
              getFixedAmount(row?.balance_amount) || 0,
            ]);

            return result;
          }, []);

        handleDownloadXLSX(
          [
            [
              // 'Serial No',
              'Patient MRN',
              'Patient Name',
              'Iqama / ID',
              'Phone',
              'Id Type',
              'Gender',
              'Date Of Birth',
              'Bill Type',
              'Nationality',
              'Balance',
            ],
            ...(flattenedArray || []),
          ],
          'Patient-balance'
        );
      }
    })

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
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={filtersPatientBalance.patient_id || ''}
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
                label={t('patient')}
                placeholder="Search patient by name/ MRN/ Phone/ ID"
              />
            );
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('Start Date')}
          selected={filtersPatientBalance.start_date}
          onChange={(date) => {
            handleFilter({ check: 'start_date', value: date });
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('End Date')}
          selected={filtersPatientBalance?.end_date}
          onChange={(date) => {
            handleFilter({ check: 'end_date', value: date });
          }}
        />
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
            {t('patient_debit_balances')}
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
        <PatientBalanceRptTable
          tableData={patientBalancesList?.data || []}
          filters={filters}
          loading={loading}
          filtersPatientBalance={filtersPatientBalance}
        />
      </Box>
    </>
  );
};

export default PatientBalanceRpt;
