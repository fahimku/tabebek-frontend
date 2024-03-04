import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Checkbox, Grid, Typography } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogsComponent from './LogsComponent';
import MuiCheckBox from 'src/components/form/MuiCheckBox';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const TransactionSettings = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      is_purchase_order: '',
      is_purchase_receipt: '',
      action_same_rate: '',
      blanket_order_allowance: '',
      maintain_same_rate: false,
      allow_item_to_be_added: false,
      bill_for_rejected_quantity: false,
      disable_last_purchase_rate: false,
      show_pay_button: false,
      use_transaction_date: false,
      set_landed_cost: false,

      comment: '',
    },
  });

  //   useEffect(() => {
  //     if (id) {
  //       dispatch(GetSingleVendor(id))
  //         .unwrap()
  //         .then(({ data: { data } }) => {
  //           setValue('vendor_code', data?.vendor_code);
  //           setValue('vendor_name', data?.vendor_name);
  //           setValue('primary_contact_number', data?.primary_contact_number);
  //           setValue('secondary_contact_number', data?.secondary_contact_number);
  //           setValue('primary_email_id', data?.primary_email_id);
  //           setValue('secondary_email_id', data?.secondary_email_id);
  //           setValue('organization_name', data?.organization_name);
  //           setValue('website', data?.website);
  //           setValue('tax_number', data?.tax_number);
  //           setValue('status', data?.status);
  //           setValue('account_title', data?.account_title);
  //           setValue('account_number', data?.account_number);
  //           setValue('account_iban', data?.account_iban);
  //           setValue('account_swift_code', data?.account_swift_code);
  //           setValue('account_format', data?.account_format);
  //         });
  //     } else {
  //       if (cleanUp.current) {
  //         cleanUp.current = false;
  //         dispatch(RandomGeneratedCode('purchase_vendor'))
  //           .unwrap()
  //           .then(({ data: { data } }) => {
  //             setValue('vendor_code', data?.code);
  //           });
  //       }
  //     }
  //   }, []);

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
    //     if (id) {
    //       dispatch(UpdateVendors(obj))
    //         .unwrap()
    //         .then(({ data }) => {
    //           if (data?.success) {
    //             navigate('/vendors');
    //           }
    //         });
    //     } else {
    //       dispatch(AddVendors(obj?.body))
    //         .unwrap()
    //         .then(({ data }) => {
    //           console.log(data);
    //           if (data?.success) {
    //             navigate('/vendors');
    //           }
    //         });
    //     }
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        marginBottom
        component={'form'}
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdate())}
      >
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <MuiAutoComplete
                name="is_purchase_order"
                label={t('Is Purchase Order Required for Purchase Invoice & Receipt Creation?')}
                list={['Yes', 'No']}
                //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option || ''}
                value={watch('is_purchase_order') || ''}
                changehandler={(newValue) => setValue('is_purchase_order', newValue)}
                control={control}
                isRequired={true}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiAutoComplete
                name="is_purchase_receipt"
                label={t('Is Purchase Receipt Required for Purchase Invoice Creation?')}
                list={['Yes', 'No']}
                //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option || ''}
                value={watch('is_purchase_receipt') || ''}
                changehandler={(newValue) => setValue('is_purchase_receipt', newValue)}
                control={control}
                isRequired={true}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiTextField
                name="blanket_order_allowance"
                label={t('Blanket Order Allowance (%)')}
                type="number"
                required={true}
                control={control}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiCheckBox
                name="show_pay_button"
                label={t('Show Pay Button in Purchase Order Portal')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiCheckBox
                name="use_transaction_date"
                label={t('Use Transaction Date Exchange Rate')}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <Box>
                <Typography variant="caption">
                  While making Purchase Invoice from Purchase Order, use Exchange Rate on Invoice's transaction date
                  rather than inheriting it from Purchase Order. Only applies for Purchase Invoice.
                </Typography>
              </Box>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <MuiCheckBox
                name="maintain_same_rate"
                label={t('Maintain Same Rate Throughout the Purchase Cycle')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            {!watch('maintain_same_rate') && (
              <Grid item xs={12}>
                <MuiCheckBox
                  name="set_landed_cost"
                  label={t('Set Landed Cost Based on Purchase Invoice Rate')}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
                <Box>
                  <Typography variant="caption">
                    Users can enable the checkbox If they want to adjust the incoming rate (set using purchase receipt)
                    based on the purchase invoice rate.
                  </Typography>
                </Box>
              </Grid>
            )}
            <Grid item xs={12}>
              <MuiCheckBox
                name="allow_item_to_be_added"
                label={t('Allow Item To Be Added Multiple Times in a Transaction')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <MuiCheckBox
                name="bill_for_rejected_quantity"
                label={t('Bill for Rejected Quantity in Purchase Invoice')}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <Box>
                <Typography variant="caption">
                  If checked, Rejected Quantity will be included while making Purchase Invoice from Purchase Receipt.
                </Typography>
              </Box>
            </Grid>
            <Grid item xs={12}>
              <MuiCheckBox
                name="disable_last_purchase_rate"
                label={t('Disable Last Purchase Rate')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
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
    </>
  );
};

export default TransactionSettings;
