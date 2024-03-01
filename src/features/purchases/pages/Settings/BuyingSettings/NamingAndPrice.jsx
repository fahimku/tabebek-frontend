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

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const NamingAndPrice = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      vendor_naming_by: '',
      action_same_rate: '',
      default_supplier_group: '',
      role_allowed: '',
      default_price_list: '',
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
          <MuiAutoComplete
            name="vendor_naming_by"
            label={t('Vendor Naming By')}
            list={['Vendor Name', 'Naming Series', 'Auto Name']}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('vendor_naming_by') || ''}
            changehandler={(newValue) => setValue('vendor_naming_by', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="action_same_rate"
            label={t('Action If Same Rate is Not Maintained')}
            list={['Stop', 'Warm']}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('action_same_rate') || ''}
            changehandler={(newValue) => setValue('action_same_rate', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
          <Box>
            <Typography variant="caption">
              Configure the action to stop the transaction or just warn if the same rate is not maintained.
            </Typography>
          </Box>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="default_supplier_group"
            label={t('Default Supplier Group')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('default_supplier_group') || ''}
            changehandler={(newValue) => setValue('default_supplier_group', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="role_allowed"
            label={t('Role Allowed')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('role_allowed') || ''}
            changehandler={(newValue) => setValue('role_allowed', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="default_price_list"
            label={t('Default Buying Price List')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('default_price_list') || ''}
            changehandler={(newValue) => setValue('default_price_list', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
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

export default NamingAndPrice;
