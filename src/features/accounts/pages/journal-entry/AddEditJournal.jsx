import { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector, useDispatch } from 'react-redux';
import { useLocation, useParams } from 'react-router-dom';
import { Grid, TextField, Box, Autocomplete, FormControlLabel, Checkbox, Stack, IconButton } from '@mui/material';
import LocalPrintshopTwoToneIcon from '@mui/icons-material/LocalPrintshopTwoTone';


import CircularProgress from '@mui/material/CircularProgress';
import EntryTable from './pages/EntryTable';

// other imports
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { codeGenerate, getSingleJournal } from './config/JournalApi';
import GoBack from 'src/components/ui/GoBack';

import CustomDatePicker from 'src/components/form/ReactDatePicker';
import PrintComponent from 'src/components/ui/PrintComponent';
import ApprovedPrint from './pages/ApprovedPrint';

export default function AddEditJournal({ isAdd }) {
  const dispatch = useDispatch();
  const { id } = useParams();
  const location = useLocation();
  const [isDraft, setIsDraft] = useState(false);
  const [openPrint, setOpenPrint] = useState(false);
  const [editJournalData, setEditJournalData] = useState(null);

  const { isClone, row } = location.state || {}; // Destructure the state
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { userData } = useSelector((state) => state.AuthSlice);

  const validationSchema = Yup.object({
    create_date: Yup.date(),
    // create_time: Yup.string().matches(/^([01]\d|2[0-3]):([0-5]\d)$/, 'Invalid time format (HH:mm)'),
    create_time: Yup.string(),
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
      create_time:
        new Date().getHours().toString().padStart(2, '0') + ':' + new Date().getMinutes().toString().padStart(2, '0'),
      business_unit_id: null,
      reference_number: '',
      journal_number: '',
      remark: '',
      receiptComment: '',
      hasDateAccess: false,
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {},
  });

  useEffect(() => {
    if (!isAdd || isClone) {
      dispatch(getSingleJournal({ id: id || row.id }))
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success) {
            formik.setFieldValue('create_date', data.posting_date || new Date());
            formik.setFieldValue('create_time', data.posting_time || '');
            formik.setFieldValue('reference_number', data.reference_number || '');
            formik.setFieldValue('journal_number', data.draft_number || ''), //data.journal_number || '');
              formik.setFieldValue('receiptComment', data.receiptComment || '');
            formik.setFieldValue('remark', data.remark || '');
            formik.setFieldValue('hasDateAccess', data.hasDateAccess || false);
            setEditJournalData(data);
            formik.setFieldValue('business_unit_id', data.business_unit_information || null);
            if (isClone) {
              dispatch(codeGenerate()).then((data) => {
                if (data.payload.data.success) {
                  formik.setFieldValue('journal_number', data.payload.data.data.code);
                }
              });
            }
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

  const chkTableReady = () => {
    if (isClone && editJournalData) {
      return true;
    } else if (formik.values.business_unit_id) {
      return true;
    } else {
      return false;
    }
  };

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
          <HeadTitle>{t(id ? 'update_journal_entry' : 'add_journal_entry')}</HeadTitle>

          <Stack direction="row" justifyContent="center" spacing={1.5}>
            <IconButton
              onClick={() => setOpenPrint(true)}
              disabled={!editJournalData}
              sx={{
                ':hover': {
                  color: (t) => t.palette.primary.main,
                },
              }}
            >
              <LocalPrintshopTwoToneIcon />
            </IconButton>
          </Stack>
          {editJournalData && openPrint && (
            <PrintComponent
              text={'Journal Entry Print'}
              onPrintOpen={() => {
                setOpenPrint(false);
              }}
              child={<ApprovedPrint invoice={editJournalData} userName={userData?.name} />}
            />
          )}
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
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <FormControlLabel
                name="isAdmin"
                label="Edit date and time?"
                disabled={!isClone && editJournalData && editJournalData?.entry_status === 'Approved'}
                control={<Checkbox size="sm" checked={formik.values.hasDateAccess} />}
                onChange={() => {
                  formik.setFieldValue('hasDateAccess', !formik.values.hasDateAccess);
                  setIsDraft(true);
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <CustomDatePicker
                label={t('date')}
                isClearable={false}
                disabled={
                  !formik.values.hasDateAccess ||
                  (!isClone && editJournalData && editJournalData?.entry_status === 'Approved')
                }
                name="create_date"
                selected={formik.values.create_date}
                onChange={(newValue) => {
                  formik.setFieldValue('create_date', newValue);
                  setIsDraft(true);
                }}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <TextField
                focused
                label="Time"
                type="time"
                disabled={
                  !formik.values.hasDateAccess ||
                  (!isClone && editJournalData && editJournalData?.entry_status === 'Approved')
                }
                variant="outlined"
                fullWidth
                size="small"
                InputLabelProps={{ shrink: true }}
                name="create_time"
                value={formik.values.create_time}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <TextField
                focused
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
                onChange={(e) => {
                  formik.handleChange(e);
                  setIsDraft(true);
                }}
                error={formik.touched.journal_number && Boolean(formik.errors.journal_number)}
              />
            </Grid>
            <Grid item xs={12} md={6} lg={3}>
              <TextField
                focused
                label="Reference Number"
                variant="outlined"
                required
                InputLabelProps={{
                  shrink: true,
                }}
                size={'small'}
                disabled={!isClone && editJournalData && editJournalData?.entry_status === 'Approved'}
                fullWidth
                value={formik.values.reference_number}
                id="reference_number"
                name="reference_number"
                onChange={(e) => {
                  formik.handleChange(e);
                  setIsDraft(true);
                }}
                error={formik.touched.reference_number && Boolean(formik.errors.reference_number)}
              />
            </Grid>

            <Grid item xs={12} md={6} lg={3}>
              <Autocomplete
                disabled={!isClone && editJournalData && editJournalData?.entry_status === 'Approved'}
                id="business_unit_id"
                name="business_unit_id"
                size={'small'}
                disableClearable={true}
                options={logedinBusinessunitList}
                getOptionLabel={(option) => option.name}
                value={formik.values.business_unit_id}
                onChange={(_, newValue) => {
                  formik.setFieldValue('business_unit_id', newValue);
                  setIsDraft(true);
                }}
                renderInput={(params) => (
                  <TextField
                    focused
                    {...params}
                    disabled={!isClone && editJournalData && editJournalData?.entry_status === 'Approved'}
                    label="Business Unit"
                    variant="outlined"
                    InputLabelProps={{
                      shrink: true,
                    }}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                focused
                label={'Remark'}
                variant="outlined"
                multiline
                rows={3}
                type="textarea"
                value={formik.values.remark}
                disabled={!isClone && editJournalData && editJournalData?.entry_status === 'Approved'}
                InputLabelProps={{
                  shrink: true,
                }}
                size={'small'}
                fullWidth
                id="remark"
                name="remark"
                onChange={(e) => {
                  formik.handleChange(e);
                  setIsDraft(true);
                }}
              />
            </Grid>
          </Grid>
        </form>
        {isClone ? (
          editJournalData ? (
            <EntryTable
              isAdd={isAdd}
              formikMain={formik}
              isDraft={isDraft}
              codeGenerate={codeGenerate}
              setIsDraft={setIsDraft}
              editJournalData={editJournalData}
            />
          ) : (
            <Box sx={{ display: 'flex', height: '200px' }}>
              <CircularProgress sx={{ m: 'auto' }} />
            </Box>
          )
        ) : formik.values.business_unit_id ? (
          <EntryTable
            isAdd={isAdd}
            formikMain={formik}
            isDraft={isDraft}
            codeGenerate={codeGenerate}
            setIsDraft={setIsDraft}
            editJournalData={editJournalData}
          />
        ) : (
          <Box sx={{ display: 'flex', height: '200px' }}>
            <CircularProgress sx={{ m: 'auto' }} />
          </Box>
        )}
      </Box>
    </Box>
  );
}
