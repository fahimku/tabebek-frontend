import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { AccordionDetails, AccordionSummary, Box, Button, Grid, Typography } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from './config/VendorApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import GoBack from 'src/components/ui/GoBack';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import LogsComponent from './LogsComponent';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const PaymentReconciliationMain = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit: '',
      party: '',
      party_type: '',
      receivable_payable_account: '',
      from_invoice_date: '',
      to_invoice_date: '',
      invoice_limit: '',
      from_payment_date: '',
      to_payment_date: '',
      payment_limit: '',
      min_invoice_amount: '',
      max_invoice_amount: '',
      min_payment_amount: '',
      max_payment_amount: '',
      bank_cash_account: '',
      comment: '',
    },
  });

  useEffect(() => {
    if (id) {
      dispatch(GetSingleVendor(id))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('vendor_code', data?.vendor_code);
          setValue('vendor_name', data?.vendor_name);
          setValue('primary_contact_number', data?.primary_contact_number);
          setValue('secondary_contact_number', data?.secondary_contact_number);
          setValue('primary_email_id', data?.primary_email_id);
          setValue('secondary_email_id', data?.secondary_email_id);
          setValue('organization_name', data?.organization_name);
          setValue('website', data?.website);
          setValue('tax_number', data?.tax_number);
          setValue('status', data?.status);
          setValue('account_title', data?.account_title);
          setValue('account_number', data?.account_number);
          setValue('account_iban', data?.account_iban);
          setValue('account_swift_code', data?.account_swift_code);
          setValue('account_format', data?.account_format);
        });
    } else {
      if (cleanUp.current) {
        cleanUp.current = false;
        dispatch(RandomGeneratedCode('purchase_vendor'))
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('vendor_code', data?.code);
          });
      }
    }
  }, []);

  const handleAddUpdate = () => {
    const obj = {
      id,
      body: {
        vendor_code: watch('vendor_code'),
        vendor_name: watch('vendor_name'),
        primary_contact_number: watch('primary_contact_number'),
        secondary_contact_number: watch('secondary_contact_number'),
        primary_email_id: watch('primary_email_id'),
        secondary_email_id: watch('secondary_email_id'),
        organization_name: watch('organization_name'),
        website: watch('website'),
        tax_number: watch('tax_number'),
        status: watch('status'),
        account_title: watch('account_title'),
        account_number: watch('account_number'),
        account_iban: watch('account_iban'),
        account_swift_code: watch('account_swift_code'),
        account_format: watch('account_format'),
      },
    };
    if (id) {
      dispatch(UpdateVendors(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            navigate('/vendors');
          }
        });
    } else {
      dispatch(AddVendors(obj?.body))
        .unwrap()
        .then(({ data }) => {
          console.log(data);
          if (data?.success) {
            navigate('/vendors');
          }
        });
    }
  };

  const handleEmailContent = (html) => {
    setQuillEmailContent(html);
  };

  return (
    <>
      <Box>
        <TitleWrapper>
          <GoBack to={'/accounts'} />
          <HeadTitle>{t('Payment Reconciliation')}</HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          marginBottom
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdate())}
          p={1}
        >
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="business_unit"
              label={t('Business Unit')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="party"
              label={t('Party')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="party_type"
              label={t('Party Type')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="receivable_payable_account"
              label={t('Receivable / Payable Account')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Filters</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <MuiDatePicker
                      name="from_invoice_date"
                      label={t('From Invoice Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiDatePicker
                      name="to_invoice_date"
                      label={t('To Invoice Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="invoice_limit"
                      label={t('Invoice Limit')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                    <Box>
                      <Typography variant="caption">
                        System will fetch all the entries if limit value is zero.
                      </Typography>
                    </Box>
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiDatePicker
                      name="from_payment_date"
                      label={t('From Payment Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiDatePicker
                      name="to_payment_date"
                      label={t('To Payment Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="payment_limit"
                      label={t('Payment Limit')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                    <Box>
                      <Typography variant="caption">
                        System will fetch all the entries if limit value is zero.
                      </Typography>
                    </Box>
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="min_invoice_amount"
                      label={t('Minimum Invoice Amount')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="max_invoice_amount"
                      label={t('Maximum Invoice Amount')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="min_payment_amount"
                      label={t('Minimum Payment Amount')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiTextField
                      name="max_payment_amount"
                      label={t('Maximum Payment Amount')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <MuiAutoComplete
                      name="bank_cash_account"
                      label={t('Bank / Cash Account')}
                      list={[]}
                      changehandler={() => setIsDraft(true)}
                      getOptionLabel={(option) => option.label || ''}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                    <Box>
                      <Typography variant="caption">This filter will be applied to Journal Entry.</Typography>
                    </Box>
                  </Grid>
                </Grid>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Accounting Dimensions Filter</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={4}>
                    <MuiAutoComplete
                      name="cost_center"
                      label={t('Cost Center')}
                      list={[]}
                      changehandler={() => setIsDraft(true)}
                      getOptionLabel={(option) => option.label || ''}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                </Grid>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>

          <Grid item xs={12} textAlign="right">
            <Button
              type="submit"
              onClick={() => {
                formik.handleSubmit();
              }}
              sx={{ textTransform: 'capitalize' }}
              variant="contained"
            >
              {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
            </Button>
          </Grid>
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Comments & Logs</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
                <LogsComponent />
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default PaymentReconciliationMain;
