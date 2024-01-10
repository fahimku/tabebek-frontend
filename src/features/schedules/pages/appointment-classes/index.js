import { Box, Grid } from '@mui/material';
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

const AppointmentClassesMain = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const searchRef = useRef('');
  const { apptClassesList } = useSelector((state) => state?.ApptClassSlice);
  const { control, watch, setValue } = useForm({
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
  const [totalRows, setTotalRows] = useState();

  const body = {
    date: '',
    search: '',
    staff_id: '',
    speciality_id: '',
    sub_speciality_id: '',
    created_by_id: '',
    start_point: 0,
    limit: 10,
  };

  const fetchList = () => {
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

  const handlePageChange = useCallback((page) => {
    body.start_point = page - 1;
    fetchList();
  }, []);

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    body.start_point = 0;
    body.limit = newPerPage;
    fetchList();
    // setRowsPerPage(newPerPage);
  }, []);

  const filters = (
    <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
      <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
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
  );

  return (
    <>
      <Box sx={boxWrapper}>
        <TitleWrapper>
          <HeadTitle>{t('Classes')}</HeadTitle>
          <Wrapper>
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
    </>
  );
};

export default AppointmentClassesMain;
