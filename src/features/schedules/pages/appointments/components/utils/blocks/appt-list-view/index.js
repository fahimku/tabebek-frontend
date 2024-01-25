import React, { useEffect, useRef } from 'react';
import { Box, CircularProgress, Grid, IconButton, MenuItem } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { AptDoctors, AptPatients, SearchAppointment } from '../../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useCallback } from 'react';
import SearchApptTable from '../search-appt-table/SearchApptTable';
import { HeadTitle, TitleWrapper, Wrapper } from 'src/services/shared/sharedStyle';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';

const ApptListView = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { handleSubmit, control, watch, reset } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      appointment_status: '',
      patient_id: '',
      staff_id: '',
    },
  });
  const { aptDoctorsList, aptPatientsList, searchAppointmentList } = useSelector((state) => state.AppointmentSlice);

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
    limit: 10,
    specialty_id: '',
    sub_specialty_id: '',
  };

  const fetchList = () => {
    setLoading(true);
    body.start_date = getDateFormate(watch('start_date'));
    body.end_date = getDateFormate(watch('end_date'));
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

  const handleDocList = () => {
    if (aptDoctorsList?.length === 0) {
      dispatch(AptDoctors());
    }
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

  const handleFilter = (data) => {
    // console.log(data);
    setLoading(true);
    data.start_point = 0;
    data.limit = rowsPerPage;
    data.start_date = getDateFormate(data.start_date);
    data.end_date = getDateFormate(data.end_date);
    dispatch(SearchAppointment(data))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
          setLoading(false);
        }
      });
  };

  const filters = (
    <Grid
      container
      spacing={2}
      marginTop
      marginBottom
      component="form"
      noValidate
      onSubmit={handleSubmit((data) => handleFilter(data))}
    >
      <Grid item xs={12} md={6} lg={3}>
        <MuiAutoComplete
          name="staff_id"
          label="Doctors"
          list={aptDoctorsList}
          onOpen={() => handleDocList()}
          getOptionLabel={(option) => option?.name || ''}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3}>
        <MuiAutoComplete
          name="patient_id"
          label={t('patient_name')}
          placeholder="Search patient by name/ MRN/ Phone/ ID"
          list={aptPatientsList}
          getOptionLabel={(option) => option?.name || ''}
          onInputChange={(newValue) => handlePatientSearch(newValue)}
          //   changehandler={(newValue) => handlePatient(newValue)}
          //   handleKeyDown={(e) => handleSearchKeyDown(e)}
          endIcon={isPatient && <CircularProgress color="inherit" size={20} />}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3}>
        <MuiSelect
          name="appointment_status"
          label={t('Appointment Status')}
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
      <Grid item xs={12} md={6} lg={3}>
        <MuiDatePicker
          name="start_date"
          label={t('start_date')}
          inputFormat="dd-MM-yyyy"
          maxDate={watch('end_date')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={3}>
        <MuiDatePicker
          name="end_date"
          label={t('End Date')}
          inputFormat="dd-MM-yyyy"
          minDate={watch('start_date')}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={6} lg={2}>
        <MuiSubmitBtn text="Filter" marginLeft="0px" />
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
                  mt: '0.125rem',
                  p: '0.4325rem',
                  ml: '0.3125rem',
                  ':hover': {
                    backgroundColor: (t) => t.palette.primary.main,
                    color: (t) => t.palette.common.white,
                  },
                }}
                onClick={() => setIsShowFilter((o) => !o)}
              >
                <FilterAltIcon />
              </IconButton>
              <IconButton
                sx={{
                  mt: '0.125rem',
                  p: '0.4325rem',
                  ml: '0.3125rem',
                  ':hover': {
                    backgroundColor: (t) => t.palette.primary.main,
                    color: (t) => t.palette.common.white,
                  },
                }}
                onClick={() => clearFilters()}
              >
                <FilterAltOffIcon />
              </IconButton>
            </Wrapper>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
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
