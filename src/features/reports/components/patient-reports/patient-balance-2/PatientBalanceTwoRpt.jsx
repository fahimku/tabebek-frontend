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
import { GetPatientDCBalance2Report } from '../../../config/ReportsApi';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import { debounceFunc, getDateFormate, getFixedAmount, getToday } from '../../../../../constants/helper';
import DropDown from '../../../../../components/ui/DropDown';
import { reportTableWrapper } from '../../insuranceCompanyReports/tawuniya-report/TawuniyaReport';
import { handleDownloadXLSX } from 'src/utils/fileFunctions';
import PatientBalanceRptTable from './PatientBalanceTwoRptTable';
import moment from 'moment';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { handleFiltersPatientsBalance2 } from 'src/features/reports/config/ReportsSlice';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import DatePicker from 'react-datepicker';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PatientBalanceTwoRpt = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const patientRef = useRef('');
  const { handleSubmit, control, setValue } = useForm({
    defaultValues: {
      patient_id: '',
      type: 'All',
      start_date: getToday(),
      end_date: getToday(),
    },
  });
  const { filtersPatientsBalance2, patientBalances2List } = useSelector((state) => state.ReportsSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);

  const [show, setShow] = useState(false);
  const [loading, setLoading] = useState(false);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');
  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);

  const body = {
    patient_id: (filtersPatientsBalance2.patient_id && filtersPatientsBalance2.patient_id?.id) || '',
    bill_type: '',
    type: 'All',
    start_point: 0,
    limit: rowsPerPage,
    start_date: filtersPatientsBalance2?.start_date,
    end_date: filtersPatientsBalance2?.end_date,
  };

  const fetchList = () => {
    setLoading(true);
    const sDate = (filtersPatientsBalance2?.start_date && getDateFormate(filtersPatientsBalance2?.start_date)) || null;
    const eDate = (filtersPatientsBalance2?.end_date && getDateFormate(filtersPatientsBalance2?.end_date)) || null;
    body.patient_id = (filtersPatientsBalance2?.patient_id && filtersPatientsBalance2?.patient_id?.id) || '';
    body.type = (filtersPatientsBalance2?.type && filtersPatientsBalance2?.type) || 'All';
    body.start_date = sDate;
    body.end_date = eDate;

    dispatch(GetPatientDCBalance2Report(body))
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
    dispatch(handleFiltersPatientsBalance2(args));
  };

  const downloadExcel = async () => {
    const sDate = (filtersPatientsBalance2?.start_date && getDateFormate(filtersPatientsBalance2?.start_date)) || null;
    const eDate = (filtersPatientsBalance2?.end_date && getDateFormate(filtersPatientsBalance2?.end_date)) || null;
    const body = {
      patient_id: (filtersPatientsBalance2?.patient_id && filtersPatientsBalance2?.patient_id?.id) || '',
      bill_type: '',
      type: 'All',
      start_date: sDate,
      end_date: eDate,
      start_point: 0,
      limit: 10000000,
    };
    dispatch(GetPatientDCBalance2Report(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const flattenedArray =
            data?.data &&
            data?.data?.length > 0 &&
            data?.data?.reduce((result, row) => {
              const calculateBalance = (advance, due) => {
                if (advance > due) {
                  const value = advance - due;
                  return { value, color: "green", formatted: `${value || 0}` };
                } else {
                  const value = due - advance;
                  return { value, color: "red", formatted: `${value || 0}` };
                }
              };

              const getFixedAmount = (value) => (value ? parseFloat(value).toFixed(2) : "0.00");

              const calculateFinalBalance = (row) => {
                const opening = calculateBalance(
                  row?.patient_opening_balance?.advance_balance || 0,
                  row?.patient_opening_balance?.due_balance || 0
                );

                const current = calculateBalance(
                  row?.patient_balance?.advance_balance || 0,
                  row?.patient_balance?.due_balance || 0
                );

                let finalBalance;
                if (opening.color === "green") {
                  if (current.color === "green") {
                    finalBalance = { value: opening.value + current.value, color: "green" };
                  } else {
                    finalBalance =
                      current.value > opening.value
                        ? { value: current.value - opening.value, color: "red" }
                        : { value: opening.value - current.value, color: "green" };
                  }
                } else {
                  if (current.color === "red") {
                    finalBalance = { value: opening.value + current.value, color: "red" };
                  } else {
                    finalBalance =
                      current.value > opening.value
                        ? { value: current.value - opening.value, color: "green" }
                        : { value: opening.value - current.value, color: "red" };
                  }
                }

                return finalBalance.color === "green" ? -finalBalance?.value : finalBalance?.value;
              };
              // Add speciality to the result array
              result.push([
                row?.patient_mrn || '',
                ` ${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''}`,
                row?.iqama_id_no || '',
                row?.phone || '',
                row?.id_type || '',
                row?.gender || '',
                row?.date_of_birth ? moment(row?.date_of_birth).format('DD-MM-YYYY') : '',
                row.bill_type || '',
                row?.name || '',
                getFixedAmount(calculateBalance(row?.patient_opening_balance?.advance_balance || 0, row?.patient_opening_balance?.due_balance || 0).formatted) || 0,
                getFixedAmount(row?.patient_balance?.due_balance) || 0,
                getFixedAmount(row?.patient_balance?.advance_balance) || 0,
                getFixedAmount(calculateFinalBalance(row) || 0),
              ]);

              return result;
            }, []);
          handleDownloadXLSX(
            [
              [
                'Patient MRN',
                'Patient Name',
                'Iqama / ID',
                'Phone',
                'Id Type',
                'Gender',
                'Date Of Birth',
                'Bill Type',
                'Nationality',
                "Opening Balance [Till Date]",
                'Debit',
                'Credit',
                'Balance',
              ],
              ...(flattenedArray || []),
            ],
            'Patient-balance-2'
          );
        }
      });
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
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={filtersPatientsBalance2.patient_id || ''}
          onChange={(_, data) => {
            handleFilter({ check: 'patient_id', value: data });
            handleFilter({ check: 'type', value: 'All' });
            setValue('type', 'All');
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
                placeholder={t('search_patient_by_placeholder')}
              />
            );
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <MuiAutoComplete
          name="type"
          label={t('type')}
          list={['All', 'Debit', 'Credit']}
          disabled={filtersPatientsBalance2?.patient_id?.id}
          disableClearable={true}
          getOptionLabel={(option) => option || ''}
          changehandler={(newValue) => handleFilter({ check: 'type', value: newValue })}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={filtersPatientsBalance2.start_date}
          onChange={(date) => {
            handleFilter({ check: 'start_date', value: date });
          }}
        />
      </Grid>
      <Grid item xs={12} sm={6} md={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={filtersPatientsBalance2?.end_date}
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
            {t('patient_balances')}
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
          tableData={patientBalances2List?.data || []}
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

export default PatientBalanceTwoRpt;
