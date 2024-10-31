import React, { useEffect } from 'react';
import { CircularProgress, Grid, MenuItem } from '@mui/material';
import { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import MuiSelect from 'src/components/form/MuiSelect';
import { debounceFunc, getDateFormate, getToday } from 'src/constants/helper';
import MuiSideModal from 'src/components/ui/MuiSideModal';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { AptDoctors, AptPatients, SearchAppointment } from '../../../config/AppointmentApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { useCallback } from 'react';
import SearchApptTable from './search-appt-table/SearchApptTable';
import { handleNotify } from 'src/services/shared/SharedSlice';

const SearchAppointmentModal = ({ close }) => {
  const dispatch = useDispatch();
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
  const { isNotify } = useSelector((state) => state.SharedSlice);

  const [show, setShow] = useState(false);
  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [isPatient, setIsPatient] = useState(false);

  const [loading, setLoading] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    start_date: getDateFormate(watch('start_date')),
    end_date: getDateFormate(watch('end_date')),
    appointment_status: watch('appointment_status'),
    patient_id: watch('patient_id'),
    staff_id: watch('staff_id'),
    start_point: page1,
    limit: rowsPerPage1,
  };
  console.log('ASDFFA');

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
    console.log(isNotify);
    if (isNotify) {
      fetchList();
      if (isNotify) dispatch(handleNotify(false));
    }
  }, [isNotify]);

  useEffect(() => {
    show && fetchList();
  }, [page1, rowsPerPage1]);
 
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
    console.log(data);
    setLoading(true);
    setPage1(0);
    setRowsPerPage1(10);
    data.start_point = 0;
    data.limit = 10;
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

  const handleSearchApt = () => {
    fetchList();
    setShow(true);
    close();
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

  return (
    <>
      <MenuItem onClick={() => handleSearchApt()}>Search Appointment List</MenuItem>
      <MuiSideModal
        open={show}
        close={() => {
          reset();
          setShow(false);
        }}
        title="Appointments List View"
      >
        <SearchApptTable tableData={searchAppointmentList} fetchList={fetchList} />
      </MuiSideModal>
    </>
  );
};

export default SearchAppointmentModal;

const list = ['Scheduled', 'Confirmed', 'Arrived', 'Visited', 'Cancelled', 'No Show'];
