import { useRef } from 'react';
import { Autocomplete, Box, CircularProgress, Grid, InputAdornment, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { debounceFunc } from 'src/constants/helper';
import { useCallback } from 'react';
import { CalendarPatient } from 'src/features/schedules/appt-calendar/config/ApptCalendarApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetAskTabebek } from '../config/TabebekApplicationSettingsApi';
import { handleAskFilters } from '../config/TabebekApplicationSettingsSlice';
import moment from 'moment';
import AskDataTable from './AskDataTable';

const PendingApproval = () => {
  const dispatch = useDispatch();
  const patientRef = useRef('');
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { calendarPatientList } = useSelector((state) => state.ApptCalendarSlice);
  const { askFilters, askList } = useSelector((state) => state.TabebekApplicationSettingsSlice);
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];

  const [loading, setLoading] = useState(false);
  const [totalRows, setTotalRows] = useState(0);
  const [PLoading, setPLoading] = useState(false);
  const [patientName, setPatientName] = useState('');

  const body = {
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    setLoading(true);
    const obj = {
      patient_id: askFilters?.patient_id?.id || '',
      status: askFilters?.status || '',
      start_date: askFilters?.start_date ? moment(askFilters?.start_date).format('DD-MM-YYYY') : '',
      end_date: askFilters?.end_date ? moment(askFilters?.end_date).format('DD-MM-YYYY') : '',
      ...body,
    };

    dispatch(GetAskTabebek(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  useEffect(() => {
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
  const handleRdxFilter = (args) => {
    dispatch(handleAskFilters(args));
  };

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
  }, []);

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
          value={askFilters.patient_id || ''}
          onChange={(_, value) => handleRdxFilter({ check: 'patient_id', value })}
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

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('start_date')}
          selected={askFilters?.start_date}
          onChange={(value) => handleRdxFilter({ check: 'start_date', value })}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker
          label={t('end_date')}
          selected={askFilters?.end_date}
          onChange={(value) => handleRdxFilter({ check: 'end_date', value })}
        />
      </Grid>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiSubmitBtn text={t('filter')} marginLeft="0px" onClick={() => fetchList()} />
      </Grid>
    </Grid>
  );

  return (
    <>
      <Box mb={2}>{filters}</Box>
      <AskDataTable
        tableData={askList}
        loading={loading}
        totalRows={totalRows}
        handlePerRowsChange={handlePerRowsChange}
        handlePageChange={handlePageChange}
      />
    </>
  );
};

export default PendingApproval;
