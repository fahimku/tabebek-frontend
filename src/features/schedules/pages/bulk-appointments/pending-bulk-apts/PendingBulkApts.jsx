import { useCallback, useRef } from 'react';
import { Autocomplete, Box, CircularProgress, Grid, InputAdornment, MenuItem, TextField } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import PendingBulkTable from './components/PendingBulkTable';
import { debounceFunc } from 'src/constants/helper';
import { CalendarBulkPatient, GetPendingBulkApts } from '../config/BulkAppointmentApi';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleFiltersBulkApt } from '../config/BulkAppointmentSlice';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { GetReportBUCredit, GetReportBUInsurance } from 'src/features/reports/config/ReportsApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

import moment from 'moment';
import MuiSelect from 'src/components/form/MuiSelect';
import { boxWrapper } from 'src/services/shared/sharedStyle';

const PendingBulkApts = ({ isShow, isCheck }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const patientRef = useRef();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { reportBUCreditList, reportBUInsuranceList } = useSelector((state) => state.ReportsSlice);

  const { control, handleSubmit } = useForm({
    defaultValues: {
      start_point: 0,
      limit: 10,
    },
  });
  const { bulkAppoinmentList, filtersBulkApt, patientList } = useSelector((state) => state.BulkAppointmentSlice);
  const { logedinBusinessunitList, } = useSelector((state) => state.HeaderSlice);

  const [loading, setLoading] = useState(false);
  const [pLoad, setPLoad] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);
  const [patientName, setPatientName] = useState('');

  let body = {
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);
    const fetchObj = {
      ...body,
      patient_id: filtersBulkApt?.patient_id?.id || '',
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

      invoice_number: filtersBulkApt?.invoice_number || '',
      performa_number: filtersBulkApt?.performa_number || '',
      approval_number: filtersBulkApt?.approval_number || '',
      business_unit_id: logedinBusinessunitList[0]?.id,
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
    fetchList();
  }, [isCheck]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    dispatch(GetReportBUCredit(logedinBusinessunitList[0]?.id));
    dispatch(GetReportBUInsurance(logedinBusinessunitList[0]?.id));

    fetchList();
  }, []);

  const handlePageChange = (page) => {
    body.start_point = page - 1;
    fetchList();
  };

  const handlePerRowsChange = (newPerPage) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  };
  const handleFilter = (args) => {
    dispatch(handleFiltersBulkApt(args));
  };

  const handlePatientSearch = useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setPLoad(true);
        return dispatch(
          CalendarBulkPatient({
            text: patientRef.current,
          })
        ).then(() => {
          setPLoad(false);
        });
      }
    }, 1000),
    []
  );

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
          options={patientList || []}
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
                  {pLoad && <CircularProgress color="inherit" size={20} />}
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
      <Grid item xs={6} md={4} lg={3}>
        <MuiTextField
          name="so_number"
          inputValue={filtersBulkApt?.so_number}
          label={t('order_number')}
          placeholder={t('order_number')}
          required={false}
          changehandler={(newValue) => handleFilter({ check: 'so_number', value: newValue })}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>

      <Grid item xs={6} md={4} lg={3}>
        <TextField
          name="invoice_number"
          label={t('invoice_number')}
          value={filtersBulkApt?.invoice_number}
          type="text"
          variant="outlined"
          color="primary"
          size="small"
          fullWidth
          placeholder={t('Invoice Number')}
          focused
          onChange={(e) => {
            const value = e.target.value;

            // Allow only positive numbers (replace invalid input with blank)
            if (/^\d*$/.test(value)) {
              handleFilter({ check: 'invoice_number', value });
            } else {
              handleFilter({ check: 'invoice_number', value: '' });
            }
          }}
          inputProps={{
            inputMode: 'numeric',
            pattern: '[0-9]*',
          }}
        />
      </Grid>
      <Grid item xs={6} md={4} lg={3}>
        <TextField
          name="performa_number"
          label={t('performa_number')}
          value={filtersBulkApt?.performa_number}
          type="text"
          variant="outlined"
          color="primary"
          size="small"
          fullWidth
          placeholder={t('Perfoma Number')}
          focused
          onChange={(e) => {
            const value = e.target.value;
            console.log('value', value);
            // Allow only positive numbers (replace invalid input with blank)
            if (/^\d*$/.test(value)) {
              handleFilter({ check: 'performa_number', value });
            } else {
              handleFilter({ check: 'performa_number', value: '' });
            }
          }}
          inputProps={{
            inputMode: 'numeric',
            pattern: '[0-9]*',
          }}
        />
      </Grid>
      <Grid item xs={6} md={4} lg={3}>
        <TextField
          name="approval_number"
          label={t('approval_number')}
          value={filtersBulkApt?.approval_number}
          type="text"
          variant="outlined"
          color="primary"
          size="small"
          fullWidth
          placeholder={t('Approval Number')}
          focused
          onChange={(e) => {
            const value = e.target.value;
            handleFilter({ check: 'approval_number', value });
          }}
        />
      </Grid>

      <Grid item xs={6} md={4} lg={3}>
        <MuiSelect
          name="bill_type"
          label={t('bill_type')}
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
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12}>
            {isShow && filters}
          </Grid>
          <Grid item xs={12}>
            <PendingBulkTable
              tableData={bulkAppoinmentList?.data}
              loading={loading}
              totalRows={totalRows}
              handlePerRowsChange={handlePerRowsChange}
              handlePageChange={handlePageChange}
              fetchList={fetchList}
            />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PendingBulkApts;
