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
import PaymentScheduleTable from '../components/PaymentScheduleTable';

const Terms = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const formikTable = useFormik({
    initialValues: {
      rows: [
        {
          paymentTerm: null,
          dueDate: '',
          description: '',
          invoicePortion: '0.00',
          paymentAmount: '0.00',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          paymentTerm: Yup.object().required('field is required'),
          dueDate: Yup.string().required('field is required'),
          description: Yup.string(),
          invoicePortion: Yup.string().required('field is required'),
          paymentAmount: Yup.string().required('field is required'),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      terms_template_id: '',
      terms_and_conditions: '',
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
    if (!formikTable.isValid) {
      return;
    }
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
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Payment Terms')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="payment_terms_template"
            label={t('Payment Terms Template')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('payment_terms_template') || ''}
            changehandler={(newValue) => setValue('payment_terms_template', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle sx={{ fontSize: '.9rem' }}>{t('Payment Schedule')}</HeadTitle>
          </TitleWrapper>
          <PaymentScheduleTable formik={formikTable} setIsDraft={setIsDraft} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Terms & Conditions')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="  "
            label={t('Terms Template')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('terms_template_id') || ''}
            changehandler={(newValue) => setValue('terms_template_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <MuiTextField
            name="terms_and_conditions"
            label={t('Terms And Conditions')}
            multiline
            rows={4}
            isRequired={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            onClick={() => {
              formikTable.handleSubmit();
            }}
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default Terms;
