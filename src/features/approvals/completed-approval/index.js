import { useRef } from 'react';
import { Autocomplete, Box, CircularProgress, Grid, InputAdornment, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { debounceFunc } from 'src/constants/helper';
import { useCallback } from 'react';
import { GetApprovalDoctors, GetAprlInsurances, GetCompletedApr } from '../config/ApprovalApi';
import CompletedApprovalTable from './CompletedApprovalTable';
import moment from 'moment';
import { handleCompletedFilters } from '../config/ApprovalSlice';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import { boxWrapper, insuranceStyle } from 'src/services/shared/sharedStyle';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';

const CompletedApproval = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const patientRef = useRef('');
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);
  const { completedAprlFilter, approvalDoctors, aprlInsuranceList, completedAprList } = useSelector(
    (state) => state.ApprovalSlice
  );
  const logedInBUObj = logedinBusinessunitList.length > 0 ? logedinBusinessunitList[0] : null;
  const completeApprovalRef = useRef(null);
  console.log({ logedinBusinessunitList });

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');

  const body = {
    business_unit_id: logedInBUObj?.id || '',
    patient_id: completedAprlFilter?.patient_id?.id || '',
    staff_id: completedAprlFilter?.staff_id?.id || '',
    draft_number: completedAprlFilter?.draft_number || '',
    order_number: completedAprlFilter?.order_number || '',
    approval_number: completedAprlFilter?.approval_number || '',
    performa_number: completedAprlFilter?.performa_number || '',
    service_order_id: '',
    insurance_company_id: completedAprlFilter?.insurance_company_id?.id || '',
    start_date: moment(completedAprlFilter?.start_date),
    end_date: moment(completedAprlFilter?.end_date),
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    setLoading(true);
    var sDate = completedAprlFilter?.start_date ? moment(completedAprlFilter?.start_date).format('DD-MM-YYYY') : null;
    var eDate = completedAprlFilter?.end_date ? moment(completedAprlFilter?.end_date).format('DD-MM-YYYY') : null;
    body.business_unit_id = logedInBUObj?.id || '';
    body.start_date = sDate;
    body.end_date = eDate;
    body.patient_id = completedAprlFilter?.patient_id?.id || '';
    body.staff_id = completedAprlFilter?.staff_id?.id || '';
    body.insurance_company_id = completedAprlFilter?.insurance_company_id?.id || '';
    body.draft_number = completedAprlFilter?.draft_number || '';
    body.order_number = completedAprlFilter?.order_number || '';
    body.approval_number = completedAprlFilter?.approval_number || '';
    body.performa_number = completedAprlFilter?.performa_number || '';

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
    if (fetchRef.current && !logedInBUObj?.id) return;
    fetchRef.current = true;
    console.log({ logedInBUObj });
    if (logedInBUObj?.id) fetchList();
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
      handleCompletedFilters({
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
      handleCompletedFilters({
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
      handleCompletedFilters({
        check: 'changeValue',
        name: 'insurance_company_id',
        value: newValue,
      })
    );
  };

  const handleDraftNoChange = (newValue) => {
    dispatch(
      handleCompletedFilters({
        check: 'changeValue',
        name: 'draft_number',
        value: newValue,
      })
    );
  };

  const handleOrderChange = (newValue) => {
    dispatch(
      handleCompletedFilters({
        check: 'changeValue',
        name: 'order_number',
        value: newValue,
      })
    );
  };

  const handleApprovalNoChange = (newValue) => {
    dispatch(
      handleCompletedFilters({
        check: 'changeValue',
        name: 'approval_number',
        value: newValue,
      })
    );
  };

  const handleProformaNoChange = (newValue) => {
    dispatch(
      handleCompletedFilters({
        check: 'changeValue',
        name: 'performa_number',
        value: newValue,
      })
    );
  };

  const handleStartDate = (newValue) => {
    dispatch(
      handleCompletedFilters({
        check: 'changeValue',
        name: 'start_date',
        value: newValue,
      })
    );
  };

  const handleEndDate = (newValue) => {
    dispatch(
      handleCompletedFilters({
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
  useEffect(() => {
    if (!completeApprovalRef.current) return;

    const handleKeyDown = (event) => {
      if (event.key === 'Enter') {
        event.preventDefault(); // Prevent default form submission behavior
        fetchList();
      }
    };

    const inputElement = completeApprovalRef.current;
    inputElement.addEventListener('keydown', handleKeyDown);

    return () => {
      inputElement.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom ref={completeApprovalRef}>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          size="small"
          id="patient_id"
          name="patient_id"
          ref={patientRef}
          options={calendarPatientList}
          getOptionLabel={(option) => pName(option) || ''}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          value={completedAprlFilter.patient_id || ''}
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
          value={completedAprlFilter?.staff_id}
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
          value={completedAprlFilter?.insurance_company_id}
          onChange={(e, newValue) => handleInsurance(newValue)}
          onOpen={() => handleInsOpen()}
          renderInput={(params) => <TextField focused {...params} label="Insurance" placeholder="Choose" />}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="draft_number"
          label={t('Draft Number')}
          placeholder="123456"
          required={false}
          inputValue={completedAprlFilter?.draft_number}
          changehandler={(newValue) => handleDraftNoChange(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="order_number"
          label={t('Order Number')}
          placeholder="123456"
          required={false}
          inputValue={completedAprlFilter?.order_number}
          changehandler={(newValue) => handleOrderChange(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="approval_number"
          label={t('Approval Number')}
          placeholder="123456"
          required={false}
          inputValue={completedAprlFilter?.approval_number}
          changehandler={(newValue) => handleApprovalNoChange(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          name="performa_number"
          label={t('Proforma Number')}
          placeholder="123456"
          required={false}
          inputValue={completedAprlFilter?.performa_number}
          changehandler={(newValue) => handleProformaNoChange(newValue)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={completedAprlFilter?.start_date}
          onChange={(date) => handleStartDate(date)}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={completedAprlFilter?.end_date}
          onChange={(date) => handleEndDate(date)}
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
        <CompletedApprovalTable
          tableData={completedAprList?.data}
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
