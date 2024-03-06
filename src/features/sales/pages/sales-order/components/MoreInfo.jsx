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
import SalesTeam from './SalesTeam';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const MoreInfo = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const formikSalesTeamTable = useFormik({
    initialValues: {
      rows: [
        {
          salesPerson: null,
          contribution: '',
          contributionToNetTotal: '',
          commissionRate: '',
          incentives: '',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          salesPerson: Yup.object().required('field is required'),
          contribution: Yup.string(),
          contributionToNetTotal: Yup.string(),
          commissionRate: Yup.string(),
          incentives: Yup.string(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      status: 'Draft',
      sales_partner: '',
      commission_rate: '',
      amount_eligible: '',
      total_commission: '',
      from_date: '',
      auto_repeat: '',
      to_date: '',

      letter_head: '',
      printing_head: '',
      group_same_items: false,
      print_language: 'en',
      is_subcontracted: false,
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
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Status </HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <MuiTextField
                  name="status"
                  disabled={true}
                  label={t('Status')}
                  // isRequired={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Auto Repeat</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiDatePicker
                    name="from_date"
                    label={t('From Date')}
                    inputFormat="dd-MM-yyyy"
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="auto_repeat"
                    label={t('Auto Repeat')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('auto_repeat') || ''}
                    changehandler={(newValue) => setValue('auto_repeat', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiDatePicker
                    name="to_date"
                    label={t('To Date')}
                    inputFormat="dd-MM-yyyy"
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
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Additional Info</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiCheckBox
                    name="is_internal_customer"
                    label={t('Is Internal Customer')}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="source"
                    label={t('Source')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('source') || ''}
                    changehandler={(newValue) => setValue('source', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="campaign"
                    label={t('Campaign')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('campaign') || ''}
                    changehandler={(newValue) => setValue('campaign', newValue)}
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
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Commission</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="sales_partner"
                    label={t('Sales Partner')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('sales_partner') || ''}
                    changehandler={(newValue) => setValue('sales_partner', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="amount_eligible"
                    disabled={true}
                    label={t('Amount Eligible for Commission')}
                    // isRequired={true}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="commission_rate"
                    label={t('Commission Rate')}
                    // isRequired={true}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="total_commission"
                    label={t('Total Commission')}
                    // isRequired={true}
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
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Sales Team</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12}>
                  <SalesTeam formik={formikSalesTeamTable} setIsDraft={setIsDraft} />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Printing Settings </HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="letter_head"
                    label={t('Letter Head')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('letter_head') || ''}
                    changehandler={(newValue) => setValue('letter_head', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="printing_head"
                    label={t('Printing Head')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('printing_head') || ''}
                    changehandler={(newValue) => setValue('printing_head', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>

                <Grid item xs={12} md={6}>
                  <MuiCheckBox
                    name="group_same_items"
                    label={t('Group Same Items')}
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

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Additional Discount</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="status"
                    disabled={true}
                    label={t('tatus')}
                    // isRequired={true}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="camping"
                    label={t('Camping')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('camping') || ''}
                    changehandler={(newValue) => setValue('camping', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="vendor_quotation"
                    label={t('Vendor Quotation')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('vendor_quotation') || ''}
                    changehandler={(newValue) => setValue('vendor_quotation', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="territory"
                    label={t('Territory')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('territory') || ''}
                    changehandler={(newValue) => setValue('territory', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="source"
                    label={t('Source')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('source') || ''}
                    changehandler={(newValue) => setValue('source', newValue)}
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
              formikTable.handleSubmit();
              formikTaxAndChangesTable.handleSubmit();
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

export default MoreInfo;
