import React, { useEffect, useRef } from 'react';
import { CircularProgress, Grid, IconButton, MenuItem } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import { AptDoctors, AptPatients, SearchAppointment } from '../../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useCallback } from 'react';
import SearchApptTable from '../search-appt-table/SearchApptTable';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import { handleSearchApptFilters } from '../../../../config/AppointmentSlice';

const ApptListView = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { aptDoctorsList, aptPatientsList, searchAppointmentList, searchApptFilterObj } = useSelector(
    (state) => state.AppointmentSlice
  );
  const { control, watch, reset } = useForm({
    defaultValues: {
      start_date: searchApptFilterObj?.start_date,
      end_date: searchApptFilterObj?.end_date,
      appointment_status: searchApptFilterObj?.appointment_status,
      patient_id: searchApptFilterObj?.patient_id,
      staff_id: searchApptFilterObj?.staff_id,
    },
  });

  const [isPatient, setIsPatient] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    appointment_status: watch('appointment_status'),
    patient_id: watch('patient_id'),
    staff_id: watch('staff_id'),
    start_point: 0,
    limit: 1000,
    specialty_id: '',
    sub_specialty_id: '',
  };

  const fetchList = () => {
    setLoading(true);
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
    body.appointment_status = watch('appointment_status');
    body.patient_id = watch('patient_id');
    body.staff_id = watch('staff_id');
    body.specialty_id = watch('specialty_id') || '';
    body.sub_specialty_id = watch('sub_specialty_id') || '';
    // body.limit += 10;
    dispatch(SearchAppointment(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  // const handleScroll = (event) => {
  //   const target = event.target;
  //   console.log(target.scrollHeight - target.scrollTop, target.clientHeight);
  //   if (target.scrollHeight - target.scrollTop === target.clientHeight) {
  //     fetchList();
  //   }
  // };

  const handleDocList = () => {
    if (aptDoctorsList?.length === 0) {
      dispatch(AptDoctors());
    }
  };

  const handleDoctor = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'staff_id',
        value: newValue,
      })
    );
    fetchList();
  };

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc((value) => {
      setIsPatient(true);
      return dispatch(
        AptPatients({
          search: value,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsPatient(false);
          }
        });
    }, 1000),
    []
  );

  const handlePatient = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'patient_id',
        value: newValue,
      })
    );
    fetchList();
  };

  const handleApptStatus = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'appt_status',
        value: newValue,
      })
    );
    fetchList();
  };

  const handleStartDate = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'start_date',
        value: newValue,
      })
    );
    fetchList();
  };
  const handleEndDate = (newValue) => {
    dispatch(
      handleSearchApptFilters({
        check: 'end_date',
        value: newValue,
      })
    );
    fetchList();
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      // noValidate
      // onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="staff_id"
          label="Doctors"
          list={aptDoctorsList}
          onOpen={() => handleDocList()}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleDoctor(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiAutoComplete
          name="patient_id"
          label={t('patient_name')}
          placeholder="Search patient by name/ MRN/ Phone/ ID"
          list={aptPatientsList}
          getOptionLabel={(option) => option?.name || ''}
          onInputChange={(newValue) => handlePatientSearch(newValue)}
          changehandler={(newValue) => handlePatient(newValue)}
          //   handleKeyDown={(e) => handleSearchKeyDown(e)}
          endIcon={isPatient && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiSelect
          name="appointment_status"
          label={t('Appointment Status')}
          changeHandler={(newValue) => handleApptStatus(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        >
          <MenuItem value="">All</MenuItem>
          {list.map((item) => (
            <MenuItem key={item} value={item}>
              {item}
            </MenuItem>
          ))}
        </MuiSelect>
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          inputFormat="dd-MM-yyyy"
          maxDate={watch('end_date')}
          handleChange={(newValue) => handleStartDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3} xl={2}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          inputFormat="dd-MM-yyyy"
          minDate={watch('start_date')}
          handleChange={(newValue) => handleEndDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  );

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    page = 0;
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  const clearFilters = () => {
    reset();
  };

  return (
    <>
      <Grid container>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>Appointments</HeadTitle>
            <Wrapper>
              <IconButton
                sx={{
                  backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
                  color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
                }}
                onClick={() => setIsShowFilter((o) => !o)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton onClick={() => clearFilters()}>
                <FilterAltOffIcon />
              </IconButton>
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}
        //  sx={{ maxHeight: '100vh', overflowY: 'auto' }} onScroll={handleScroll}
         >
          <SearchApptTable
            tableData={searchAppointmentList?.data}
            filters={isShowFilter ? filters : ''}
            loading={loading}
            totalRows={totalRows}
            handlePerRowsChange={handlePerRowsChange}
            handlePageChange={handlePageChange}
            fetchList={fetchList}
            expandableRows
            expandableRowDisabled={true}
            // expandableRowsComponent={ExpandedComponent}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default ApptListView;

const list = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show'];
