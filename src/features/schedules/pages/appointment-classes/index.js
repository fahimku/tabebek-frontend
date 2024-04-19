import { Autocomplete, Box, Grid, IconButton, TextField } from '@mui/material';
import React, { useCallback, useEffect, useRef, useState } from 'react';
import { HeadTitle, TitleWrapper, Wrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import ApptClassTable from './appt-class-table/ApptClassTable';
import AddIcon from '@mui/icons-material/Add';
import { useNavigate } from 'react-router-dom';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { GetApptClasses, GetClassDocs, GetClassSpeciality } from './config/ApptClassApi';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import { handleClassFilters, handleClassFiltersReset, handleCleanData, handleSubSpList } from './config/ApptClassSlice';
import moment from 'moment';
import { getToday } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const AppointmentClassesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { userData } = useSelector((state) => state.AuthSlice);
  const { apptClassSpList, apptClassSubSpList, apptClassDoctorList, apptClassesList, classFilters } = useSelector(
    (state) => state.ApptClassSlice
  );
  const { handleSubmit, control, watch, setValue, reset } = useForm({
    defaultValues: {
      date: null,
      search: '',
      staff_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      created_by_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  const body = {
    date: classFilters?.date ? moment(classFilters?.date).format('DD-MM-YYYY') : '',
    search: classFilters.search || '',
    speciality_id: classFilters?.speciality_id?.id || '',
    sub_speciality_id: classFilters?.sub_speciality_id?.id || '',
    staff_id: classFilters.staff_id?.id || '',
    created_by_id: classFilters.created_by_id || '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
    setLoading(true);
    dispatch(GetApptClasses(body))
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
    fetchList();
  }, []);

  const handleFilter = (data) => {
    setLoading(true);
    body.start_point = 0;
    body.limit = rowsPerPage;
    body.date = classFilters?.date ? moment(classFilters?.date).format('DD-MM-YYYY') : '';
    body.search = classFilters?.search;
    body.speciality_id = classFilters?.speciality_id?.id;
    body.sub_speciality_id = classFilters?.sub_speciality_id?.id;
    body.staff_id = classFilters?.staff_id?.id;
    body.created_by_id = classFilters?.created_by_id || '';

    dispatch(GetApptClasses(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body));
  };

  const handleSpChange = (newValue) => {
    handleFilterClass({
      check: 'speciality_id',
      value: newValue,
    });
    handleSubSpChange(newValue?.sub_specialities[0]);
    // setValue('sub_speciality_id', newValue?.sub_specialities[0]);

    handleFilterClass({
      check: 'sub_speciality_id',
      value: newValue?.sub_specialities[0],
    });
    handleFilterClass({
      check: 'staff_id',
      value: null,
    });
    // setValue('staff_id', '');
    dispatch(handleSubSpList(newValue?.sub_specialities));
  };

  const handleSubSpChange = (newValue) => {
    // setValue('staff_id', null);
    handleFilterClass({
      check: 'staff_id',
      value: null,
    });

    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: classFilters.date ? moment(classFilters.date).format('DD-MM-YYYY') : getToday(),
    };
    if (newValue) {
      dispatch(GetClassDocs(body));
    }
  };

  const handleStaffChange = (newValue) => {
    handleFilterClass({
      check: 'staff_id',
      value: newValue,
    });
  };

  const handleFilterClass = (opts) => {
    dispatch(handleClassFilters(opts));
  };

  useEffect(() => {
    handleSpOpen();
  }, []);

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
      <Grid item xs={12} md={4} lg={3}>
        <MuiTextField
          innerRef={searchRef}
          // name="search"
          label={t('Search')}
          inputValue={classFilters.search}
          // required={false}
          // control={control}
          changehandler={(value) => {
            handleFilterClass({
              check: 'search',
              value,
            });
          }}
          // rules={{
          //   required: false,
          // }}
        />
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <Autocomplete
          id="speciality-autocomplete"
          options={apptClassSpList}
          size="small"
          getOptionLabel={(option) => option?.speciality_name || ''}
          value={classFilters.speciality_id}
          onChange={(event, newValue) => handleSpChange(newValue)}
          onOpen={() => handleSpOpen()}
          renderInput={(params) => <TextField {...params} label="Speciality" variant="outlined" />}
        />
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <Autocomplete
          id="sub_speciality_id"
          options={apptClassSubSpList || []}
          size="small"
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          disabled={!classFilters.speciality_id}
          getOptionLabel={(option) => option?.name || ''}
          value={classFilters.sub_speciality_id}
          onChange={(event, newValue) => handleSubSpChange(newValue)}
          renderInput={(params) => <TextField {...params} label={t('Sub Speciality')} variant="outlined" />}
        />

        {/* <MuiAutoComplete
          name="sub_speciality_id"
          label={t('Sub Speciality')}
          value={classFilters.sub_speciality_id}
          list={apptClassSubSpList || []}
          disabled={!classFilters.speciality_id}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleSubSpChange(newValue)}
          // control={control}
          // rules={{
          //   required: false,
          // }}
        /> */}
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <Autocomplete
          id="staff_id"
          options={apptClassDoctorList || []}
          size="small"
          isOptionEqualToValue={(option, value) => option.id === value.id}
          disabled={!classFilters.sub_speciality_id}
          getOptionLabel={(option) => option?.name || ''}
          value={classFilters.staff_id}
          onChange={(event, newValue) => handleStaffChange(newValue)}
          renderInput={(params) => <TextField {...params} label={t('Practitioner')} variant="outlined" />}
        />
        {/* <MuiAutoComplete
          name="staff_id"
          label={t('Practitioner')}
          list={apptClassDoctorList || []}
          disabled={!classFilters.sub_speciality_id}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleStaffChange(newValue)}
          // control={control}
          // rules={{
          //   required: false,
          // }}
        /> */}
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <MuiDatePicker
          label={t('Date')}
          inputFormat="dd-MM-yyyy"
          value={classFilters.date}
          handleChange={(newValue) => {
            handleFilterClass({
              check: 'date',
              value: newValue,
            });
            const body = {
              sub_speciality_id: classFilters?.sub_speciality_id?.id,
              appointment_date: newValue,
            };
            if (newValue) {
              dispatch(GetClassDocs(body));
            }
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
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    setRowsPerPage(newPerPage);
  }, []);

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid container>
          <Grid item xs={12}>
            <TitleWrapper>
              <GoBack to="/appointment" /> <HeadTitle>{t('Classes')}</HeadTitle>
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
                <IconButton
                  onClick={() => {
                    dispatch(handleClassFiltersReset());
                    handleFilter();
                  }}
                >
                  <FilterAltOffIcon />
                </IconButton>
                <MuiSubmitBtn
                  text="new"
                  type="button"
                  width="5rem"
                  height="2rem"
                  textSize="16px"
                  startIcon={<AddIcon />}
                  onClick={() => {
                    dispatch(handleCleanData());
                    navigate(`/appointment-classes/create`);
                  }}
                />
              </Wrapper>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            <ApptClassTable
              filters={isShowFilter ? filters : ''}
              tableData={apptClassesList}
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

export default AppointmentClassesMain;
