import { useRef } from 'react';
import { Autocomplete, Box, CircularProgress, Grid, InputAdornment, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { useCallback } from 'react';
import { GetApprovalDoctors, GetAprlInsurances, GetPendingApr } from '../config/ApprovalApi';
import PendingApprovalTable from './PendingApprovalTable';
import moment from 'moment';
import { handlePendingFilters } from '../config/ApprovalSlice';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { boxWrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const PendingApproval = () => {
  const dispatch = useDispatch();
  const patientRef = useRef('');
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);
  const { pendingAprlFilter, approvalDoctors, aprlInsuranceList, pendingAprList } = useSelector(
    (state) => state.ApprovalSlice
  );
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');
  const pendingApprovalRef = useRef(null);

  const body = {
    business_unit_id: logedInBUObj?.id || '',
    patient_id: pendingAprlFilter?.patient_id?.id || '',
    staff_id: pendingAprlFilter?.staff_id?.id || '',
    order_number: pendingAprlFilter?.order_number || '',
    service_order_id: '',
    insurance_company_id: pendingAprlFilter?.insurance_company_id?.id || '',
    start_date: pendingAprlFilter?.start_date,
    end_date: pendingAprlFilter?.end_date,
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    setLoading(true);
    var sDate = pendingAprlFilter?.start_date ? moment(pendingAprlFilter?.start_date).format('DD-MM-YYYY') : null;
    var eDate = pendingAprlFilter?.end_date ? moment(pendingAprlFilter?.end_date).format('DD-MM-YYYY') : null;
    body.business_unit_id = logedInBUObj?.id || '';
    body.start_date = sDate;
    body.end_date = eDate;
    body.patient_id = pendingAprlFilter?.patient_id?.id || '';
    body.staff_id = pendingAprlFilter?.staff_id?.id || '';
    body.insurance_company_id = pendingAprlFilter?.insurance_company_id?.id || '';
    body.order_number = pendingAprlFilter?.order_number || '';

    dispatch(GetPendingApr(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
    // if (fetchRef.current) return;
    // fetchRef.current = true;
    if (logedInBUObj?.id) {
      fetchList();
    }
  }, [logedinBusinessunitList]);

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

  const handleOrderChange = (newValue) => {
    dispatch(
      handlePendingFilters({
        check: 'changeValue',
        name: 'order_number',
        value: newValue,
      })
    );
  };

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
      ? `${option?.patient_mrn || ''} | ${option?.first_name || ''}${option?.middle_name || ' '}${
          option?.family_name || ''
        } | ${option?.iqama_id_no || ''} | ${option?.phone || ''} `
      : '';

  const handleFilter = () => {
    body.start_point = 0;
    body.limit = 10;
    fetchList();
  };

  const handleKeyPress = (event) => {
    if (event?.key === 'Enter') {
      body.start_point = 0;
      body.limit = 10;
      fetchList();
      fetchList(0, 10);
    }
  };

  useEffect(() => {
    if (!pendingApprovalRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = pendingApprovalRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom ref={pendingApprovalRef}>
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
          handleKeyDown={handleKeyPress}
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
          handleKeyDown={handleKeyPress}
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
          handleKeyDown={handleKeyPress}
          onOpen={() => handleInsOpen()}
          renderInput={(params) => <TextField focused {...params} label="Insurance" placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="order_number"
          label={t('Order Number')}
          placeholder="123456"
          required={false}
          handleKeyDown={handleKeyPress}
          inputValue={pendingAprlFilter?.order_number}
          changehandler={(newValue) => handleOrderChange(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={pendingAprlFilter?.start_date}
          onChange={(date) => handleStartDate(date)}
          handleKeyDown={handleKeyPress}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={pendingAprlFilter?.end_date}
          onChange={(date) => handleEndDate(date)}
          handleKeyDown={handleKeyPress}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text="Filter" marginLeft="0px" onClick={() => handleFilter()} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <Box mb={2}>{filters}</Box>
        <PendingApprovalTable
          tableData={pendingAprList?.data}
          loading={loading}
          totalRows={totalRows}
          handlePerRowsChange={handlePerRowsChange}
          handlePageChange={handlePageChange}
        />
      </Box>
    </>
  );
};

export default PendingApproval;
