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
import { GetApptClasses } from './config/ApptClassApi';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import { handleCleanData } from './config/ApptClassSlice';
import moment from 'moment';
import { getToday } from 'src/constants/helper';

const AppointmentClassesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { apptClassesList } = useSelector((state) => state?.ApptClassSlice);
  const { handleSubmit, control, watch, setValue, reset } = useForm({
    defaultValues: {
      date: getToday(),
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
    staff_id: '',
    speciality_id: '',
    sub_speciality_id: '',
    created_by_id: '',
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
    body.date = moment(data.date).format('DD-MM-YYYY');
    body.search = data?.search;
    dispatch(GetApptClasses(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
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
      <Grid item xs={12} sx={6} md={6} lg={4}>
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
      <Grid item xs={12} sx={6} md={6} lg={4}>
        <MuiDatePicker
          name="date"
          label={t('Date')}
          inputFormat="dd-MM-yyyy"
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
                    p: '0.3875rem',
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
                    p: '0.3875rem',
                    ml: '0.3125rem',
                    ':hover': {
                      backgroundColor: (t) => t.palette.primary.main,
                      color: (t) => t.palette.common.white,
                    },
                  }}
                  onClick={() => {
                    setValue('search', '');
                    setValue('date', null);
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
