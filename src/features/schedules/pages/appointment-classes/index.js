import { Box, Grid, IconButton } from '@mui/material';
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
import { handleCleanData, handleSubSpList } from './config/ApptClassSlice';
import moment from 'moment';
import { getToday } from 'src/constants/helper';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';

const AppointmentClassesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { userData } = useSelector((state) => state.AuthSlice);
  const { apptClassSpList, apptClassSubSpList, apptClassDoctorList, apptClassesList } = useSelector(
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
    date: watch('date') || '',
    search: watch('search') || '',
    speciality_id: watch('speciality_id') || '',
    sub_speciality_id: watch('sub_speciality_id') || '',
    staff_id: watch('staff_id') || '',
    created_by_id: watch('created_by_id') || '',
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
    body.date = data?.date ? moment(data?.date).format('DD-MM-YYYY') : '';
    body.search = data?.search;
    body.speciality_id = data?.speciality_id?.id;
    body.sub_speciality_id = data?.sub_speciality_id?.id;
    body.staff_id = data?.staff_id?.id || '';
    body.created_by_id = data?.created_by_id || '';

    dispatch(GetApptClasses(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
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
    handleSubSpChange(newValue?.sub_specialities[0]);
    setValue('sub_speciality_id', newValue?.sub_specialities[0]);
    setValue('staff_id', '');
    dispatch(handleSubSpList(newValue?.sub_specialities));
  };

  const handleSubSpChange = (newValue) => {
    setValue('staff_id', null);
    const body = {
      sub_speciality_id: newValue?.id,
      appointment_date: watch('date') ? moment(watch('date')).format('DD-MM-YYYY') : getToday(),
      // practitioner_id: newValue?.id,
    };
    if (newValue) {
      dispatch(GetClassDocs(body));
    }
  };

  const handleStaffChange = (newValue) => {};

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
          name="search"
          label={t('Search')}
          required={false}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <MuiAutoComplete
          name="speciality_id"
          label={t('Speciality')}
          list={apptClassSpList}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option?.speciality_name || ''}
          changehandler={(newValue) => handleSpChange(newValue)}
          onOpen={() => handleSpOpen()}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <MuiAutoComplete
          name="sub_speciality_id"
          label={t('Sub Speciality')}
          list={apptClassSubSpList || []}
          disabled={!watch('speciality_id')}
          isOptionEqualToValue={(option, value) => option?.id === value?.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleSubSpChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <MuiAutoComplete
          name="staff_id"
          label={t('Practitioner')}
          list={apptClassDoctorList || []}
          disabled={!watch('sub_speciality_id')}
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option?.name || ''}
          changehandler={(newValue) => handleStaffChange(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
      <Grid item xs={12} md={4} lg={3}>
        <MuiDatePicker
          name="date"
          label={t('Date')}
          inputFormat="dd-MM-yyyy"
          handleChange={(newValue) => {
            const body = {
              sub_speciality_id: watch('sub_speciality_id')?.id,
              appointment_date: newValue,
            };
            if (newValue) {
              dispatch(GetClassDocs(body));
            }
          }}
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
                <IconButton onClick={() => reset()}>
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
