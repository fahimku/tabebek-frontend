import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { Formik, Field, useFormik } from 'formik';
import * as Yup from 'yup';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import EntryListTable from './pages/EntryListTable';
import { getAllJournals } from './config/JournalApi';
import { useDispatch } from 'react-redux';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiTextField from '@mui/material/TextField';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import { Autocomplete, MenuItem, Select, TextField } from '@mui/material';
import { debounceFunc, getDateFormate } from 'src/constants/helper';
import { TitleWrapper, HeadTitle, Wrapper } from 'src/services/shared/sharedStyle';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';

const validationSchema = Yup.object({
  start_date: Yup.date().test({
    name: 'start-date',
    exclusive: true,
    message: 'Start date must be earlier than end date',
    test: function (start_date) {
      const { end_date } = this.parent;
      return !start_date || !end_date || start_date < end_date;
    },
  }),
  end_date: Yup.date().test({
    name: 'end-date',
    exclusive: true,
    message: 'End date must be later than start date',
    test: function (end_date) {
      const { start_date } = this.parent;
      return !start_date || !end_date || end_date > start_date;
    },
  }),
  entry_number: Yup.string(),
  draft_number: Yup.string(),
  business_unit_id: Yup.object().required('Business Unit is required'),
  entry_status: Yup.string(),
});

const initialValues = {
  start_date: null,
  end_date: null,
  entry_number: '',
  draft_number: '',
  business_unit_id: null,
  entry_status: '',
};

const JournalEntryMain = () => {
  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ref = useRef();
  const draft_numberRef = useRef();
  const entry_numberRef = useRef();

  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      // Handle form submission here
      console.log('Form submitted with values:', values);
    },
  });

  const fetchList = (page = 0) => {
    setLoading(true);
    const { data } = { ...formik.values };
    dispatch(getAllJournals({ ...formik.values, start_point: page, limit: rowsPerPage }))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    setRowsPerPage(newPerPage);
  }, []);

  const handlePageChange = useCallback((page) => {
    fetchList(page);
  }, []);

  const debouncedFetchList = useCallback(
    debounceFunc(() => {
      fetchList();
    }, 1000),
    [formik.values]
  );

  useEffect(() => {
    debouncedFetchList();
  }, [formik.values, debouncedFetchList, rowsPerPage, setRowsPerPage]);

  useEffect(() => {
    fetchList();
  }, []);

  const handleSubmit = (values) => {
    // Your form submission logic here
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>{t('Journal Entry')}</HeadTitle>
        <Wrapper>
          <MuiSubmitBtn
            variant="contained"
            text={t('Create Journal')}
            onClick={() => {
              navigate('/accounts/journal-entry/add');
            }}
          />
        </Wrapper>
      </TitleWrapper>

      <Box component={'form'} noValidate onSubmit={formik.handleSubmit}>
        <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                label={t('Start Date')}
                name="start_date"
                inputFormat="dd-MM-yyyy"
                views={['year', 'month', 'day']}
                value={formik.values.start_date}
                onChange={(newValue) => formik.setFieldValue('start_date', newValue)}
                sx={{
                  '& .css-7w1q46-MuiSvgIcon-root': {
                    transform: 'scaleX(-1) !important',
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    error={formik.touched.start_date && Boolean(formik.errors.start_date)}
                    helperText={formik.touched.start_date && formik.errors.start_date}
                  />
                )}
              />
            </LocalizationProvider>
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <LocalizationProvider dateAdapter={AdapterDateFns}>
              <DesktopDatePicker
                label={t('End Date')}
                name="end_date"
                inputFormat="dd-MM-yyyy"
                views={['year', 'month', 'day']}
                value={formik.values.end_date}
                onChange={(newValue) => formik.setFieldValue('end_date', newValue)}
                sx={{
                  '& .css-7w1q46-MuiSvgIcon-root': {
                    transform: 'scaleX(-1) !important',
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    variant="outlined"
                    fullWidth
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    error={formik.touched.end_date && Boolean(formik.errors.end_date)}
                    helperText={formik.touched.end_date && formik.errors.end_date}
                  />
                )}
              />
            </LocalizationProvider>
          </Grid>

          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <TextField
              name="entry_number"
              label={t('Entry Number')}
              size="small"
              value={formik.values.entry_number}
              InputLabelProps={{ shrink: true }}
              fullWidth
              onChange={formik.handleChange}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <TextField
              innerRef={ref}
              name="draft_number"
              label={t('Draft No.')}
              size="small"
              value={formik.values.draft_number}
              InputLabelProps={{ shrink: true }}
              onChange={formik.handleChange}
              fullWidth
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <Autocomplete
              name="business_unit_id"
              size="small"
              options={logedinBusinessunitList}
              getOptionLabel={(option) => option.name || ''}
              onChange={(event, newValue) => formik.setFieldValue('business_unit_id', newValue)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  fullWidth
                  InputLabelProps={{ shrink: true }}
                  label={t('Business Unit')}
                  error={formik.touched.business_unit_id && Boolean(formik.errors.business_unit_id)}
                  helperText={formik.touched.business_unit_id && formik.errors.business_unit_id}
                />
              )}
            />
          </Grid>
          <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
            <Select
              name="entry_status"
              // label={t('Entry Status')}
              value={formik.values.entry_status}
              onChange={(e) => {
                formik.setFieldValue('entry_status', e.target.value === 'All' ? '' : e.target.value);
              }}
              fullWidth
              onBlur={formik.handleBlur}
              size="small"
              placeholder={'Entry Status'}
              // error={formik.touched.entry_status && Boolean(formik.errors.entry_status)}
            >
              {StatusList.map((item) => (
                <MenuItem key={item} value={item}>
                  {item}
                </MenuItem>
              ))}
            </Select>
          </Grid>
          {/*
              <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <MuiSelect
                  name="entry_status"
                  label="Entry Status"
                  changeHandler={(newValue) => handleBillType(newValue)}
                  control={control}
                  rules={{
                    required: false,
                  }}
                >
                  <MenuItem value="">All</MenuItem>
                  {StatusList.map((item) => (
                    <MenuItem key={item} value={item}>
                      {item}
                    </MenuItem>
                  ))}
                </MuiSelect>
              </Grid> */}
        </Grid>

        <Box sx={{ mt: '1.5rem' }}>
          <EntryListTable
            totalRows={totalRows}
            setRowsPerPage={setRowsPerPage}
            handlePageChange={handlePageChange}
            handlePerRowsChange={handlePerRowsChange}
            fetchList={fetchList}
          />
        </Box>
      </Box>
    </>
  );
};
export default JournalEntryMain;

const StatusList = ['All', 'Draft', 'Approved'];
