import React, { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { t } from 'i18next';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import { FormControl, IconButton, InputLabel, Typography } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import EntryListTable from './pages/EntryListTable';
import { getAllJournals } from './config/JournalApi';
import { useDispatch } from 'react-redux';
import { Autocomplete, MenuItem, Select, TextField } from '@mui/material';
import { debounceFunc } from 'src/constants/helper';
import { TitleWrapper, HeadTitle, Wrapper, boxWrapper, HtmlTooltip } from 'src/services/shared/sharedStyle';

import FilterAltIcon from '@mui/icons-material/FilterAlt';
import FilterAltOffIcon from '@mui/icons-material/FilterAltOff';

import AddIcon from '@mui/icons-material/Add';
import GoBack from 'src/components/ui/GoBack';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { handleFilters } from './config/JournalSlice';
import moment from 'moment';

const validationSchema = Yup.object({
  start_date: Yup.date(),
  end_date: Yup.date(),
  entry_number: Yup.string(),
  draft_number: Yup.string(),
  business_unit_id: Yup.object(),
  entry_status: Yup.string(),
  sort_order: Yup.object(),
});

// const initialValues = {
//   start_date: null,
//   end_date: null,
//   entry_number: '',
//   draft_number: '',
//   business_unit_id: null,
//   entry_status: 'All',
//   sort_order: {
//     order_by: 'posting_date',
//     order_by_type: 'desc',
//   },
// };

const JournalEntryMain = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const ref = useRef();

  const [totalRows, setTotalRows] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [loading, setLoading] = useState(false);
  const [isShowFilter, setIsShowFilter] = useState(true);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { journalListFilters } = useSelector((state) => state.JournalSlice);

  const formik = useFormik({
    initialValues: journalListFilters,
    validationSchema,
    onSubmit: (values) => {
      console.log('Form submitted with values:', values);
    },
  });

  const fetchList = (page = 0, newPerPage = 10) => {
    setLoading(true);
    const { entry_status, sort_order, end_date, start_date, business_unit_id, ...rest } = formik.values;
    // console.log('rest', rest);
    dispatch(
      getAllJournals({
        ...rest,
        ...sort_order,
        business_unit_id: business_unit_id?.id || '',
        end_date: end_date ? moment(end_date).format('DD-MM-YYYY') : '',
        start_date: start_date ? moment(start_date).format('DD-MM-YYYY') : '',
        entry_status: entry_status === 'All' ? '' : entry_status,
        start_point: page,
        limit: newPerPage,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          setTotalRows(data?.total_rows);
        }
      });
  };

  const handlePerRowsChange = useCallback((newPerPage, page) => {
    fetchList(0, newPerPage);
  }, []);

  const debouncedFetchList = useCallback(
    debounceFunc(() => {
      fetchList();
    }, 500),
    [formik.values]
  );

  useEffect(() => {
    debouncedFetchList();
  }, [formik.values, debouncedFetchList, rowsPerPage]);

  useEffect(() => {
    dispatch(handleFilters(formik.values));
  }, [formik.values]);

  return (
    <>
      <TitleWrapper>
        <GoBack to="/accounts" />
        <HeadTitle>{t('journal_entry')}</HeadTitle>
        <Wrapper>
          <HtmlTooltip
            title={
              <Typography color="inherit" variant="caption">
                {t('filters')}
              </Typography>
            }
          >
            <IconButton
              sx={{
                backgroundColor: (t) => (isShowFilter ? t.palette.gray.lighter : ''),
                color: (t) => (isShowFilter ? t.palette.secondary.main : ''),
              }}
              onClick={() => setIsShowFilter((o) => !o)}
            >
              <FilterAltIcon />
            </IconButton>
          </HtmlTooltip>
          <HtmlTooltip
            title={
              <Typography color="inherit" variant="caption">
                {t('clear_filters')}
              </Typography>
            }
          >
            <IconButton onClick={() => formik.resetForm()}>
              <FilterAltOffIcon />
            </IconButton>
          </HtmlTooltip>
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => {
              navigate('/accounts/journal-entry/add');
            }}
          />
        </Wrapper>
      </TitleWrapper>
      <Box sx={boxWrapper}>
        <Box component={'form'} noValidate onSubmit={formik.handleSubmit}>
          {isShowFilter && (
            <Grid container spacing={2} marginTop marginBottom component="form" noValidate>
              <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <Autocomplete
                  name="business_unit_id"
                  size="small"
                  options={logedinBusinessunitList || []}
                  getOptionLabel={(option) => option.name || ''}
                  onChange={(_, newValue) => formik.setFieldValue('business_unit_id', newValue)}
                  value={formik.values.business_unit_id || null}
                  renderInput={(params) => (
                    <TextField
                      {...params}
                      fullWidth
                      placeholder="choose"
                      InputLabelProps={{ shrink: true }}
                      label={t('Business Unit')}
                    />
                  )}
                />
              </Grid>
              <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <TextField
                  name="entry_number"
                  label={t('Entry No.')}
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
                <FormControl fullWidth>
                  <InputLabel id="status">{t('Status')}</InputLabel>
                  <Select
                    labelId="status"
                    name="entry_status"
                    label={t('Status')}
                    value={formik.values.entry_status}
                    onChange={(e) => {
                      formik.setFieldValue('entry_status', e.target.value);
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
                </FormControl>
              </Grid>

              <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <CustomDatePicker
                  label={t('Start Date')}
                  selected={formik.values.start_date}
                  onChange={(date) => {
                    formik.setFieldValue('start_date', date);
                  }}
                />
              </Grid>

              <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <CustomDatePicker
                  label={t('End Date')}
                  selected={formik.values.end_date}
                  onChange={(date) => {
                    formik.setFieldValue('end_date', date);
                  }}
                />
              </Grid>
              {/* <Grid item xs={12} sx={6} md={6} lg={3} xl={2}>
                <LocalizationProvider dateAdapter={AdapterDateFns}>
                  <DesktopDatePicker
                    label={t('Start Date')}
                    name="start_date"
                    inputFormat="dd-MM-yyyy"
                    views={['year', 'month', 'day']}
                    maxDate={formik.values.end_date}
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
                    minDate={formik.values.start_date}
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
                      />
                    )}
                  />
                </LocalizationProvider>
              </Grid> */}
            </Grid>
          )}

          <Box sx={{ mt: '1rem' }}>
            <EntryListTable
              loading={loading}
              handleSort={({ fieldName }, sortDirection) => {
                formik.setFieldValue('sort_order', {
                  order_by: fieldName || 'posting_date',
                  order_by_type: sortDirection,
                });
              }}
              totalRows={totalRows}
              setRowsPerPage={setRowsPerPage}
              handlePageChange={(page) => {
                fetchList(page - 1);
              }}
              handlePerRowsChange={handlePerRowsChange}
              fetchList={fetchList}
            />
          </Box>
        </Box>
      </Box>
    </>
  );
};
export default JournalEntryMain;

const StatusList = ['All', 'Draft', 'Approved'];
