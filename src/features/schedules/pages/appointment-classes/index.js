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
import {
  GetApptClasses,
  GetClassDocs,
  GetClassPractitioners,
  GetClassSpeciality,
  GetClassStaffSp,
} from './config/ApptClassApi';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';
import GoBack from 'src/components/ui/GoBack';
import { handleClassFilters, handleClassFiltersReset, handleCleanData, handleSubSpList } from './config/ApptClassSlice';
import moment from 'moment';
import { getToday } from 'src/constants/helper';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import DatePicker from 'react-datepicker';

const AppointmentClassesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    apptClassSpList,
    apptClassSubSpList,
    apptClassDoctorList,
    apptClassesList,
    classPractitionerList,
    classFilters,
  } = useSelector((state) => state.ApptClassSlice);

  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [totalRows, setTotalRows] = useState(0);

  var body = {
    date: classFilters?.date ? moment(classFilters?.date).format('DD-MM-YYYY') : '',
    search: classFilters.search || '',
    speciality_id: classFilters?.speciality_id?.id || '',
    sub_speciality_id: classFilters?.sub_speciality_id?.id || '',
    staff_id: classFilters.staff_id?.id || '',
    created_by_id: classFilters.created_by_id || '',
    start_point: 0,
    limit: rowsPerPage,
  };

  const fetchList = () => {
    setLoading(true);

    body.date = classFilters?.date ? moment(classFilters?.date).format('DD-MM-YYYY') : null;
    body.search = classFilters?.search || '';
    body.speciality_id = classFilters?.speciality_id?.id || '';
    body.sub_speciality_id = classFilters?.sub_speciality_id?.id || '';
    body.staff_id = classFilters?.staff_id?.id || '';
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

  useEffect(() => {
    handleSpOpen();
  }, []);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    fetchList();
  }, []);

  const handleStaffOpen = () => {
    if (classPractitionerList?.length === 0) {
      dispatch(GetClassPractitioners());
    }
  };

  const handleSpOpen = () => {
    const body = {
      user_id: userData?.id,
      business_unit_id: userData?.default_login_business_unit_id,
    };
    dispatch(GetClassSpeciality(body));
  };

  const handleStaffChange = (newValue) => {
    handleFilterClass({
      check: 'staff_id',
      value: newValue,
    });
    if (newValue) {
      dispatch(
        GetClassStaffSp({
          date: '',
          // date: moment(classFilters?.date || new Date()).format('DD-MM-YYYY'),
          practitioner_id: newValue?.id,
          allow_multiple_appointments: newValue?.allow_multiple_appointments,
        })
      )
        .unwrap()
        .then(({ data }) => {
          if (data?.success && data?.data?.length > 0) {
            handleSpChange(data?.data[0]);
          }
        });
    } else {
      handleSpChange(null);
    }
  };

  const handleSpChange = (newValue) => {
    handleFilterClass({
      check: 'speciality_id',
      value: newValue,
    });

    handleFilterClass({
      check: 'sub_speciality_id',
      value: newValue?.sub_specialities?.length > 0 ? newValue?.sub_specialities[0] : null,
    });
  };

  const handleDateChange = (date) => {
    handleFilterClass({
      check: 'date',
      value: date,
    });
  };

  const handleFilterClass = (opts) => {
    dispatch(handleClassFilters(opts));
  };

  const handleFilter = () => {
    setLoading(true);
    body.date = classFilters?.date ? moment(classFilters?.date).format('DD-MM-YYYY') : null;
    body.search = classFilters?.search || '';
    body.speciality_id = classFilters?.speciality_id?.id || '';
    body.sub_speciality_id = classFilters?.sub_speciality_id?.id || '';
    body.staff_id = classFilters?.staff_id?.id || '';
    body.created_by_id = classFilters?.created_by_id || '';
    body.limit = rowsPerPage;

    dispatch(GetApptClasses(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setTotalRows(data?.total_rows);
        }
        setLoading(false);
      });
  };

  const filters = (
    <Grid container spacing={2} marginTop marginBottom>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <MuiTextField
          innerRef={searchRef}
          label={t('Search')}
          inputValue={classFilters.search}
          changehandler={(value) => {
            handleFilterClass({
              check: 'search',
              value,
            });
          }}
        />
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          id="staff_id"
          options={classPractitionerList || []}
          size="small"
          isOptionEqualToValue={(option, value) => option.id === value.id}
          getOptionLabel={(option) => option?.name || ''}
          value={classFilters.staff_id}
          onChange={(event, newValue) => handleStaffChange(newValue)}
          onOpen={() => handleStaffOpen()}
          renderInput={(params) => <TextField focused {...params} label={t('Practitioner')} variant="outlined" />}
        />
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <Autocomplete
          id="speciality-autocomplete"
          options={apptClassSpList}
          size="small"
          getOptionLabel={(option) => option?.speciality_name || ''}
          value={classFilters.speciality_id}
          onChange={(event, newValue) => handleSpChange(newValue)}
          onOpen={() => handleSpOpen()}
          renderInput={(params) => <TextField focused {...params} label="Speciality" variant="outlined" />}
        />
      </Grid>

      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
        <CustomDatePicker label="Date">
          <DatePicker
            selected={classFilters?.date}
            onChange={(date) => handleDateChange(date)}
            className="custom-date-picker"
            dateFormat="dd/MM/yyyy"
            placeholderText="DD/MM/YYYY"
            isClearable
          />
        </CustomDatePicker>
      </Grid>
      <Grid item xs={12} md={6} lg={2}>
        <MuiSubmitBtn text="Filter" marginLeft="0px" onClick={() => handleFilter()} />
      </Grid>
    </Grid>
  );

  const handlePageChange = useCallback(
    (page) => {
      body.start_point = page - 1;
      fetchList();
    },
    [classFilters]
  );

  const handlePerRowsChange = useCallback(
    (newPerPage, page) => {
      body.start_point = 0;
      body.limit = newPerPage;
      fetchList();
      setRowsPerPage(newPerPage);
    },
    [classFilters]
  );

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
            {isShowFilter ? filters : ''}
          </Grid>
          <Grid item xs={12}>
            <ApptClassTable
              filters=""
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

{
  /* <MuiAutoComplete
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
        /> */
}

{
  /* <MuiAutoComplete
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
        /> */
}
