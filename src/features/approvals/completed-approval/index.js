import { useRef } from 'react';
import { Autocomplete, Box, CircularProgress, Grid, InputAdornment, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { useCallback } from 'react';
import { invoiceWrapper } from 'src/features/billing/components/Invoices';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { GetApprovalDoctors, GetAprlInsurances, GetCompletedApr } from '../config/ApprovalApi';
import CompletedApprovalTable from './CompletedApprovalTable';
import moment from 'moment';
import { handlePendingFilters } from '../config/ApprovalSlice';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const CompletedApproval = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const orderNoRef = useRef('');
  const patientRef = useRef('');
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);
  const { pendingAprlFilter, approvalDoctors, aprlInsuranceList, completedAprList } = useSelector(
    (state) => state.ApprovalSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { control, watch } = useForm({
    defaultValues: {
      start_date: moment(pendingAprlFilter?.start_date),
      end_date: moment(pendingAprlFilter?.end_date),
      patient_id: pendingAprlFilter?.patient_id,
      staff_id: pendingAprlFilter?.staff_id,
      order_number: pendingAprlFilter?.order_number,
      insurance_company_id: pendingAprlFilter?.insurance_company_id,
    },
  });
  const { pending_approval } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');

  const body = {
    business_unit_id: logedInBUObj?.id || '',
    patient_id: pendingAprlFilter?.patient_id,
    staff_id: pendingAprlFilter?.staff_id,
    order_number: pendingAprlFilter?.order_number,
    service_order_id: '',
    insurance_company_id: pendingAprlFilter?.insurance_company_id,
    start_date: moment(pendingAprlFilter?.start_date),
    end_date: moment(pendingAprlFilter?.end_date),
    approval_number: '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    setLoading(true);
    var sDate = watch('start_date') ? moment(watch('start_date')).format('DD-MM-YYYY') : moment()?.format('DD-MM-YYYY');
    var eDate = watch('end_date') ? moment(watch('end_date')).format('DD-MM-YYYY') : moment()?.format('DD-MM-YYYY');
    body.start_date = sDate;
    body.end_date = eDate;
    body.patient_id = pendingAprlFilter?.patient_id;
    body.order_number = watch('order_number');

    dispatch(GetCompletedApr(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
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

  const handlePatientName = (newValue) => {
    dispatch(
      handlePendingFilters({
        check: 'changeValue',
        name: 'patient_id',
        value: newValue,
      })
    );
  };

  const handleDocOpen = () => {
    if (approvalDoctors?.length === 0) {
      dispatch(GetApprovalDoctors(logedInBUObj?.id));
    }
  };

  const handleStaff = (newValue) => {
    dispatch(
      handlePendingFilters({
        check: 'changeValue',
        name: 'staff_id',
        value: newValue,
      })
    );
  };

  const handleInsOpen = () => {
    if (aprlInsuranceList?.length === 0) {
      dispatch(GetAprlInsurances(logedInBUObj?.id));
    }
  };

  const handleInsurance = (newValue) => {
    dispatch(
      handlePendingFilters({
        check: 'changeValue',
        name: 'insurance_company_id',
        value: newValue,
      })
    );
  };

  const handleOrderChange = useCallback(
    debounceFunc((newValue) => {
      orderNoRef.current = newValue;
      dispatch(
        handlePendingFilters({
          check: 'changeValue',
          name: 'order_number',
          value: newValue,
        })
      );
    }, 1000),
    []
  );

  const handleStartDate = (newValue) => {
    dispatch(
      handlePendingFilters({
        check: 'changeValue',
        name: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handlePendingFilters({
        check: 'changeValue',
        name: 'end_date',
        value: newValue,
      })
    );
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, _) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
  }, []);

  const pName = (option) =>
    option?.patient_mrn
      ? `${option?.patient_mrn || ''} - ${option?.first_name || ''} ${option?.middle_name || ''} ${
          option?.family_name || ''
        } - ${option?.phone || ''} `
      : '';

  const handleFilter = () => {
    body.start_point = 0;
    body.limit = 10;
    fetchList();
  };

  const filters = (
    <Grid container spacing={2} marginTop marginBottom>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={pendingAprlFilter.patient_id || ''}
          onChange={(_, data) => handlePatientName(data)}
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
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={approvalDoctors}
          getOptionLabel={(option) => option?.name || ''}
          value={pendingAprlFilter?.staff_id}
          onChange={(e, newValue) => handleStaff(newValue)}
          onOpen={() => handleDocOpen()}
          renderInput={(params) => <TextField focused {...params} label="Practitioner" placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          fullWidth
          sx={insuranceStyle}
          options={aprlInsuranceList}
          getOptionLabel={(option) => option?.name || ''}
          value={pendingAprlFilter?.insurance_company_id}
          onChange={(e, newValue) => handleInsurance(newValue)}
          onOpen={() => handleInsOpen()}
          renderInput={(params) => <TextField focused {...params} label="Insurance" placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={orderNoRef}
          name="order_number"
          label={t('Order Number')}
          required={false}
          inputValue={pendingAprlFilter?.order_number}
          changehandler={(newValue) => handleOrderChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          inputFormat="dd-MM-yyyy"
          maxDate={watch('end_date')}
          value={pendingAprlFilter?.start_date}
          handleChange={(newValue) => handleStartDate(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          inputFormat="dd-MM-yyyy"
          minDate={watch('start_date')}
          value={pendingAprlFilter?.end_date}
          handleChange={(newValue) => handleEndDate(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="Filter" marginLeft="0px" onClick={() => handleFilter()} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={invoiceWrapper}>
        <CompletedApprovalTable
          tableData={completedAprList?.data}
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

export default CompletedApproval;
