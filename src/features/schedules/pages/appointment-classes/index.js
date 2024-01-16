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
import { debounce } from 'lodash';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';

const AppointmentClassesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { apptClassesList } = useSelector((state) => state?.ApptClassSlice);
  const { control, watch, setValue, reset } = useForm({
    defaultValues: {
      date: '',
      search: '',
      staff_id: '',
      speciality_id: '',
      sub_speciality_id: '',
      created_by_id: '',
    },
  });

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(false);

  const [totalRows, setTotalRows] = useState();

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

  const debouncedFetchList = debounce(() => {
    fetchList();
  }, 750);

  useEffect(() => {
    fetchRef.current = true;
    debouncedFetchList();
    if (watch('search') !== '' && watch('date') !== '') {
    }
  }, [watch('search')]);

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    debouncedFetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    // setRowsPerPage(newPerPage);
  }, []);

  const filters = isShowFilter ? (
    <Grid container spacing={1} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={4}>
        <MuiTextField
          innerRef={searchRef}
          name="search"
          label={t('Search')}
          required={false}
          // changehandler={(newValue) => handleInvChange(newValue)}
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
          // handleChange={(newValue) => handleStartDate(newValue)}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid>
    </Grid>
  ) : (
    ''
  );

  return (
    <>
      <Box sx={boxWrapper}>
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
              onClick={() => navigate(`/appointment-classes/create`)}
            />
          </Wrapper>
        </TitleWrapper>
        <Box mt={isShowFilter ? 0 : 2}>
          <ApptClassTable
            filters={filters}
            tableData={apptClassesList}
            loading={loading}
            totalRows={totalRows}
            handlePerRowsChange={handlePerRowsChange}
            handlePageChange={handlePageChange}
            fetchList={fetchList}
          />
        </Box>
      </Box>
    </>
  );
};

export default AppointmentClassesMain;
