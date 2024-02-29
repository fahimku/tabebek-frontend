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
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DragableTable from './DragableTable';
import DragableTaxesAndChargeTable from './DragableTaxesAndChargeTable';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogsComponent from './LogsComponent';
import AdvancesTable from './AdvancesTable';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const Payments = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      write_off_cost_center: '',
      write_off_account: '',
      write_off_amount: '',
      set_advances_and_allocate: true,
      only_include_allocated_payments: true,
    },
  });

  const formikAdvances = useFormik({
    initialValues: {
      rows: [
        {
          referenceName: '',
          remarks: '',
          advancedAmount: '0',
          allocatedAmount: '0',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          remarks: Yup.string().required('field is required'),
          referenceName: Yup.string().required('field is required'),
          allocatedAmount: Yup.string().required('field is required'),
          allocatedAmount: Yup.string().required('field is required'),
        })
      ),
    }),
    onSubmit: (values) => {},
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
    if (!formikAdvances.isValid) {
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
        {/*  */}

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Advance Payments </HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <MuiCheckBox
                    name="set_advances_and_allocate"
                    label={t('Set Advances and Allocate (FIFO)')}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <MuiCheckBox
                    name="only_include_allocated_payments"
                    label={t('Only Include Allocated Payments')}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                  <Box>
                    <Typography variant="caption">
                      Advance payments allocated against orders will only be fetched
                    </Typography>
                  </Box>
                </Grid>
                <Grid item xs={12}>
                  <TitleWrapper>
                    <HeadTitle>{t('Advances')}</HeadTitle>
                  </TitleWrapper>
                  <AdvancesTable formik={formikAdvances} setIsDraft={setIsDraft} />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Write Off </HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="write_off_amount"
                    label={t('Write Off Amount (SR)')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="write_off_account"
                    label={t('Write Off Account')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('write_off_account') || ''}
                    changehandler={(newValue) => setValue('write_off_account', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="write_off_cost_center"
                    label={t('Write Off Cost Center')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('write_off_cost_center') || ''}
                    changehandler={(newValue) => setValue('write_off_cost_center', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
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
              formikAdvances.handleSubmit();
              formikAdvances.handleSubmit();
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

export default Payments;
