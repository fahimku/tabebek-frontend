import React from 'react';
import { t } from 'i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useSelector } from 'react-redux';
import { Grid, TextField, Box, Button, Accordion, Typography, Autocomplete } from '@mui/material';

// other imports
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';

// custom components
import GoBack from 'src/components/ui/GoBack';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
// import SummarySection from './SummarySection';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { moveForwardStyle } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { getDateFormate, getToday } from 'src/constants/helper';
import EntryTable from './pages/EntryTable';

export default function AddEditJournal() {
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const validationSchema = Yup.object({
    create_date: Yup.date().required('Date is required'),
    business_unit_id: Yup.object().required('Business Unit is required'),
    reference_number: Yup.string().required('Reference Number is required'),
    journal_number: Yup.string().required('Journal Number is required'),
    remark: Yup.string(),
    receiptComment: Yup.string(),
  });
  const formik = useFormik({
    initialValues: {
      create_date: null,
      business_unit_id: null,
      reference_number: '',
      journal_number: '',
      remark: '',
      receiptComment: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      // Handle your form submission here
      console.log(values);
    },
  });
  return (
    <Box>
      <Box marginBottom={4}>
        <TitleWrapper>
          <GoBack to="accounts/journal-entry" />
          <HeadTitle>{t('Journal Entry')}</HeadTitle>
        </TitleWrapper>
      </Box>

      <Box sx={boxWrapper}>
        <form onSubmit={formik.handleSubmit}>
          <Grid noValidate container marginTop spacing={2} component="form">
            <Grid item xs={12} md={4}>
              {/* <LocalizationProvider dateAdapter={AdapterDateFns}>
                <DesktopDatePicker
                  label={t('Date')}
                  name={formik.values.create_date}
                  inputFormat={'dd-MM-yyyy'}
                  views={['year', 'month', 'day']}
                  value={formik.values.create_date}
                  onChange={(newValue) => {
                    
                  }}
                  sx={{
                    '& .css-7w1q46-MuiSvgIcon-root': {
                      transform: 'scaleX(-1) !important',
                    },
                  }}
                  renderInput={(params) => (
                    <TextField
                      fullWidth
                      size="small"
                      onKeyDown={(e) => e.preventDefault()}
                      
                    />
                  )}
                />
              </LocalizationProvider> */}
              <MuiDatePicker
                name="create_date"
                label={t('Date')}
                inputFormat="dd-MM-yyyy"
                // control={formik.control}
                rules={{
                  required: false,
                }}
                changehandler={(newValue) => {
                  console.log('helo israil ', newValue);
                  formik.setFieldValue('create_date', newValue);
                }}
                // {...formik.getFieldProps('create_date')}
              />
            </Grid>
            <Grid item xs={12} md={4}>
              {/* <MuiAutoComplete
                name="business_unit_id"
                placeholder="Business Unit"
                control={formik.control}
                value={formik.values.business_unit_id}
                list={logedinBusinessunitList}
                getOptionLabel={(option) => option.name || ''}
                changehandler={(newValue) => formik.setFieldValue('business_unit_id', newValue)}
                rules={{
                  required: true,
                }}
              /> */}
              <Autocomplete
                id="business_unit_id"
                name="business_unit_id"
                size={'small'}
                options={logedinBusinessunitList}
                getOptionLabel={(option) => option.name}
                value={formik.values.business_unit_id}
                onChange={(_, newValue) => formik.setFieldValue('business_unit_id', newValue)}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Business Unit"
                    // placeholder="Business Unit"
                    variant="outlined"
                    InputLabelProps={{
                      shrink: true,
                    }}
                    error={formik.touched.business_unit_id}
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
                error={formik.touched.reference_number}
              />
              {/* <MuiTextField
                name="reference_number"
                label="Reference Number"
                isRequired={true}
                // control={formik.control}
                changehandler={(newValue) => {
                  formik.setFieldValue('reference_number', newValue);
                }}
                rules={{
                  required: true,
                }}
              /> */}
            </Grid>
            <Grid item xs={12} md={4}>
              <TextField
                label={t('Journal Number *')}
                variant="outlined"
                value={formik.values.journal_number}
                InputLabelProps={{
                  shrink: true,
                }}
                size={'small'}
                fullWidth
                id="journal_number"
                name="journal_number"
                onChange={formik.handleChange}
                error={formik.touched.journal_number}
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
                error={formik.touched.remark}
              />
            </Grid>
            {/* <Grid item xs={12} md={4}>
            <MuiTextField
              name="remark"
              label={t('Remark')}
              isRequired={false}
              control={control}
              changehandler={() => {
                dispatch(handleStatus(true));
              }}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={12}>
            <JournalEntryTable />
          </Grid>
          <SummarySection /> */}

            {/* <Grid item xs={12} align="right">
            {!changeStatus ? (
              <Button
                variant="contained"
                type="button"
                id="move_forward"
                size="medium"
                sx={moveForwardStyle}
                onClick={() => {
                  handleApprove();
                }}
              >
                save as Approve
              </Button>
            ) : (
              changeStatus && (
                <Button
                  variant="contained"
                  type="submit"
                  id="move_forward"
                  size="medium"
                  sx={moveForwardStyle}
                  onClick={() => {
                    // handleInvoiceUpdate();
                    // handleUpdate();
                  }}
                >
                  save as Draft
                </Button>
              )
            )}
          </Grid>
          <Grid item xs={12}>
            <Accordion>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <Typography>Comments & Logs</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="receiptComment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  changehandler={(newValue) => {
                    // handleChangeToDraftStatus();
                    // setValue('comments', newValue);
                    dispatch(handleStatus(true));
                    setComments(newValue);
                  }}
                />
                <JournalEntryActivityLogs />
              </AccordionDetails>
            </Accordion>
          </Grid> */}
          </Grid>
        </form>

        <EntryTable />
      </Box>
    </Box>
  );
}
