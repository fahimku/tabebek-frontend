import { useEffect } from 'react';
import { t } from 'i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { useParams } from 'react-router-dom';
import { Grid, TextField, Box, Button, Accordion, Typography, Autocomplete } from '@mui/material';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { DesktopDatePicker } from '@mui/x-date-pickers/DesktopDatePicker';
import CircularProgress from '@mui/material/CircularProgress';
import EntryTable from './pages/EntryTable';

// other imports
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { codeGenerate, getSingleJournal } from './config/JournalApi';
import GoBack from 'src/components/ui/GoBack';
import CustomSwitch from 'src/components/form/CustomSwitch';

export default function AddEditJournal({ isAdd }) {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { editJournalData } = useSelector((state) => state.JournalSlice);

  const validationSchema = Yup.object({
    create_date: Yup.date(),
    business_unit_id: Yup.object(),
    reference_number: Yup.string().required('Reference Number is required'),
    journal_number: Yup.string(),
    remark: Yup.string(),
    receiptComment: Yup.string(),
    hasDateAccess: Yup.boolean(),
  });

  const formik = useFormik({
    initialValues: {
      create_date: new Date(),
      business_unit_id: null,
      reference_number: '',
      journal_number: '',
      remark: '',
      receiptComment: '',
      hasDateAccess: true,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {},
  });

  useEffect(() => {
    if (!isAdd) {
      dispatch(getSingleJournal({ id: id }))
        .unwrap()
        .then(({ data: { data, success } }) => {
          console.log('data', data);
          if (success) {
            formik.setFieldValue('create_date', data.posting_date || new Date());
            formik.setFieldValue('business_unit_id', data.business_unit_information || null);
            formik.setFieldValue('reference_number', data.reference_number || '');
            formik.setFieldValue('journal_number', data.journal_number || ''), //data.journal_number || '');
              formik.setFieldValue('receiptComment', data.receiptComment || '');
            formik.setFieldValue('remark', data.remark || '');
            formik.setFieldValue('hasDateAccess', data.hasDateAccess || false);
          }
        });
    } else {
      dispatch(codeGenerate()).then((data) => {
        if (data.payload.data.success) {
          formik.setFieldValue('journal_number', data.payload.data.data.code);
        }
      });
    }
  }, []);

  useEffect(() => {
    if (isAdd)
      formik.setFieldValue(
        'business_unit_id',
        (logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]) || null
      );
  }, [logedinBusinessunitList]);

  return (
    <Box>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="/accounts/journal-entry" />
          <HeadTitle>{t('Journal Entry')}</HeadTitle>
        </TitleWrapper>
      </Box>

      <Box sx={boxWrapper}>
        <form
          noValidate
          onSubmit={(e) => {
            e.preventDefault();
            formik.handleSubmit(e);
          }}
        >
          <Grid container marginTop spacing={2}>
            <Grid item xs={12}>
              <CustomSwitch
                labelJSX={<Box mb={0.75}>Edit date and time? </Box>}
                value={formik.values.hasDateAccess}
                onChange={() => formik.setFieldValue('hasDateAccess', !formik.values.hasDateAccess)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  disabled={!formik.values.hasDateAccess}
                  label={t('Date')}
                  name="create_date"
                  inputFormat="dd-MM-yyyy"
                  views={['year', 'month', 'day']}
                  value={formik.values.create_date}
                  onChange={(newValue) => formik.setFieldValue('create_date', newValue)}
                  sx={{
                    '& .css-7w1q46-MuiSvgIcon-root': {
                      // transform: "rotate(180deg)",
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
            <Grid item xs={12} md={4}>
              <Autocomplete
                id="business_unit_id"
                name="business_unit_id"
                size={'small'}
                disableClearable={true}
                options={logedinBusinessunitList}
                getOptionLabel={(option) => option.name}
                value={formik.values.business_unit_id}
                onChange={(_, newValue) => formik.setFieldValue('business_unit_id', newValue)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Business Unit"
                    variant="outlined"
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label="Reference Number *"
                variant="outlined"
                InputLabelProps={{
                  shrink: true,
                }}
                size={'small'}
                fullWidth
                value={formik.values.reference_number}
                id="reference_number"
                name="reference_number"
                onChange={formik.handleChange}
                error={formik.touched.reference_number && Boolean(formik.errors.reference_number)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label={t('Journal Number')}
                variant="outlined"
                value={formik.values.journal_number}
                InputLabelProps={{
                  shrink: true,
                }}
                size={'small'}
                fullWidth
                id="journal_number"
                name="journal_number"
                disabled
                onChange={formik.handleChange}
                error={formik.touched.journal_number && Boolean(formik.errors.journal_number)}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label={'Remark'}
                variant="outlined"
                value={formik.values.remark}
                InputLabelProps={{
                  shrink: true,
                }}
                size={'small'}
                fullWidth
                id="remark"
                name="remark"
                onChange={formik.handleChange}
              />
            </Grid>
          </Grid>
        </form>
        {formik.values.business_unit_id ? (
          <EntryTable isAdd={isAdd} formikMain={formik} />
        ) : (
          <Box sx={{ display: 'flex', height: '200px' }}>
            <CircularProgress sx={{ m: 'auto' }} />
          </Box>
        )}
      </Box>
    </Box>
  );
}
