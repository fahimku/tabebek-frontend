import { useCallback, useRef } from 'react';
import {
  Autocomplete,
  Box,
  CircularProgress,
  FormControl,
  Grid,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  TextField,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { invoiceWrapper } from 'src/features/billing/components/Invoices';
import PendingBulkTable from './components/PendingBulkTable';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import SearchInvoicePatient from 'src/features/billing/blocks/invoice-blocks/invoice-table/SearchInvoicePatient';
import { CalendarBulkPatient, GetPendingBulkApts } from '../config/BulkAppointmentApi';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from 'src/components/form/MuiTextField';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';

import { handleFiltersBulkApt, handleResetFilters } from '../config/BulkAppointmentSlice';

import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetReportBUCredit, GetReportBUInsurance } from 'src/features/reports/config/ReportsApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

import moment from 'moment';
import MuiSelect from 'src/components/form/MuiSelect';
import { handleAptFilterBody } from 'src/features/schedules/appt-calendar/config/ApptCalendarSlice';

const PendingBulkApts = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();

  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUCreditList, reportBUInsuranceList } = useSelector((state) => state.ReportsSlice);

  const { control, setValue, watch, reset, handleSubmit } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
    },
  });
  const { bulkAppoinmentList, filtersBulkApt, patientList } = useSelector((state) => state.BulkAppointmentSlice);

  // console.log(bulkAppoinmentList);

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [patientName, setPatientName] = useState('');

  const { apptFilterObj, calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);

  const patientRef = useRef();
  let body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    const fetchObj = {
      ...body,
      patient_id: filtersBulkApt?.patient_id || '',
      start_date: filtersBulkApt?.start_date ? moment(filtersBulkApt?.start_date).format('DD-MM-YYYY') : '',
      end_date: filtersBulkApt?.end_date ? moment(filtersBulkApt?.end_date).format('DD-MM-YYYY') : '',
      insurance_id: (filtersBulkApt?.insurance_id && filtersBulkApt?.insurance_id?.id) || '',
      so_number: filtersBulkApt?.so_number || '',
      bill_type: filtersBulkApt?.bill_type === 'Choose' ? '' : filtersBulkApt?.bill_type,
      credit_id:
        filtersBulkApt?.bill_type === 'Credit' ? filtersBulkApt?.credit_id && filtersBulkApt?.credit_id?.id : '',

      insurance_id:
        filtersBulkApt?.bill_type === 'Insurance'
          ? filtersBulkApt?.insurance_id && filtersBulkApt?.insurance_id?.id
          : '',
      // insurance_id:
      //   filtersBulkApt?.bill_type === 'Insurance' || filtersBulkApt?.bill_type === ''
      //     ? filtersBulkApt?.insurance_id && filtersBulkApt?.insurance_id?.id
      //     : '',
      invoice_number: filtersBulkApt?.invoice_number || '',
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetPendingBulkApts(fetchObj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetReportBUCredit(userData?.default_login_business_unit_id));
    dispatch(GetReportBUInsurance(userData?.default_login_business_unit_id));

    fetchList();
  }, []);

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
  const handleFilter = (args) => {
    dispatch(handleFiltersBulkApt(args));
  };

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        } - ${option?.phone || ''} `
      : '';
  const handlePatientChange = (newValue) => {
    dispatch(
      handleAptFilterBody({
        check: 'patient',
        newValue,
      })
    );

    // const body = {
    //   date: apptFilterObj?.appt_date,
    //   patient_id: newValue?.id || '',
    //   appointment_status: apptFilterObj?.appt_status === 'All' ? '' : apptFilterObj?.appt_status,
    //   practitioner_id: apptFilterObj?.staff_id || '',
    //   sub_speciality_id: apptFilterObj?.sub_sp_id === -1 ? '' : apptFilterObj?.sub_sp_id,
    // };
    // handleCalendarApi(body);
  };
  // useEffect(() => {
  //   // if (isClear) {
  //     setSearch('');
  //     patientRef.current = null;
  //   // }
  // }, []);
  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(
          CalendarBulkPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setLoading(false);
        });
      }
    }, 1000),
    []
  );
  const filters = (
    <>
      <Box display={'flex'} justifyContent={'flex-end'}>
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
            dispatch(handleResetFilters());
          }}
        >
          <FilterAltOffIcon />
        </IconButton>
      </Box>
      {isShowFilter && (
        <Grid
          container
          spacing={2}
          marginBottom
          marginTop
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => fetchList())}
        >
          <Grid item xs={6} md={4} lg={3}>
            <Autocomplete
              size="small"
              ref={patientRef}
              id="patient_id"
              // sx={doctorList}

              options={patientList || []}
              // getOptionLabel={(option) => pName(option) || ''}
              getOptionLabel={(option) => pName(option) || ''}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              value={filtersBulkApt?.patient_id || ''}
              onChange={(_, value) => handleFilter({ check: 'patient_id', value })}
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
                      {loading && <CircularProgress color="inherit" size={20} />}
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

            {/* <SearchInvoicePatient
              fetchData={(value) => {
                handleFilter({ check: 'patient_id', value });
              }}
            /> */}
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              name="so_number"
              inputValue={filtersBulkApt?.so_number}
              label={t('So Number')}
              placeholder={t('So Number')}
              required={false}
              changehandler={(newValue) => handleFilter({ check: 'so_number', value: newValue })}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={6} md={4} lg={3}>
            <MuiTextField
              name="invoice_number"
              label={t('invoice_number')}
              inputValue={filtersBulkApt?.invoice_number}
              placeholder={t('Invoice Number')}
              required={false}
              changehandler={(newValue) => handleFilter({ check: 'invoice_number', value: newValue })}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={6} md={4} lg={3}>
            <MuiSelect
              name="bill_type"
              label={t('Bill Type')}
              value={filtersBulkApt?.bill_type}
              changeHandler={(value) => {
                handleFilter({ check: 'bill_type', value });
              }}
            >
              {['Choose', 'Cash', 'Credit', 'Insurance'].map((val) => (
                <MenuItem value={val}>{val}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>

          {filtersBulkApt?.bill_type === 'Insurance' && (
            <Grid item xs={6} md={4} lg={3}>
              <Autocomplete
                name="insurance_id"
                // disableClearable={true}
                value={filtersBulkApt?.insurance_id || ''}
                options={reportBUInsuranceList}
                onChange={(_, value) => {
                  handleFilter({ check: 'insurance_id', value });
                }}
                renderInput={(params) => (
                  <TextField
                    label={t('Insurance Company')}
                    placeholder="choose"
                    {...params}
                    variant="outlined"
                    size="small"
                    focused
                  />
                )}
                getOptionLabel={(option) => option?.name || ''}
              />
            </Grid>
          )}
          {filtersBulkApt?.bill_type === 'Credit' && (
            <Grid item xs={6} md={4} lg={3}>
              <Autocomplete
                name="credit_id"
                // disableClearable={true}
                value={filtersBulkApt?.credit_id || ''}
                options={reportBUCreditList}
                onChange={(_, value) => {
                  handleFilter({ check: 'credit_id', value });
                }}
                renderInput={(params) => (
                  <TextField
                    label={t('Credit Company')}
                    placeholder="choose"
                    {...params}
                    variant="outlined"
                    size="small"
                    focused
                  />
                )}
                getOptionLabel={(option) => option?.name || ''}
              />
            </Grid>
          )}

          <Grid item xs={6} md={4} lg={3}>
            <CustomDatePicker
              label={t('Start Date')}
              selected={filtersBulkApt.start_date}
              onChange={(value) => {
                handleFilter({ check: 'start_date', value });
              }}
            />
          </Grid>
          <Grid item xs={6} md={4} lg={3}>
            <CustomDatePicker
              label={t('End Date')}
              selected={filtersBulkApt.end_date}
              onChange={(value) => {
                handleFilter({ check: 'end_date', value });
              }}
            />
          </Grid>
          <Grid item xs={12} md={2}>
            <MuiSubmitBtn marginLeft={'0px'} text={t('filters')} />
          </Grid>
        </Grid>
      )}
    </>
  );

  return (
    <>
      <Box sx={invoiceWrapper}>
        <PendingBulkTable
          tableData={bulkAppoinmentList?.data}
          filters={filters}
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

export default PendingBulkApts;
