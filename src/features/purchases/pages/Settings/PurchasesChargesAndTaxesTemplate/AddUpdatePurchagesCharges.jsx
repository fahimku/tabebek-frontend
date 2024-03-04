import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AccordionStyle, HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import GoBack from 'src/components/ui/GoBack';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import DragableTaxesAndChargeTable from './DragableTaxesAndChargeTable';
import LogsComponent from './LogsComponent';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const AddUpdatePurchaseCharges = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      branch: '',
      title: '',
      tax_category: '',
      comment: '',
      default: true,
      disabled: true,
    },
  });

  const formikTaxAndChangesTable = useFormik({
    initialValues: {
      rows: [
        {
          type: null,
          account: null,
          rate: '0',
          amount: '0',
          total: '0',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          type: Yup.object().required('field is required'),
          account: Yup.object().required('field is required'),
          rate: Yup.string().required('field is required'),
          amount: Yup.string().required('field is required'),
          total: Yup.string().required('field is required'),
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
    <Box>
      <Box>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/buying/purchase-taxes-and-charges-template" />
            {!id ? t('Add Purchase Taxes and Charges Template') : t('Update Purchase Taxes and Charges Template')}
            <Box sx={{ ml: 1 }}>{handleStatus('New')}</Box>
          </HeadTitle>
        </TitleWrapper>
      </Box>
      <Box sx={boxWrapper}>
        <Grid
          p={1}
          container
          spacing={2}
          component={'form'}
          noValidate
          onSubmit={handleSubmit((data) => handleAddUpdate())}
        >
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="title"
              label={t('Title')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="branch"
              label={t('Branch')}
              list={[]}
              //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.name || ''}
              value={watch('branch') || ''}
              changehandler={(newValue) => setValue('branch', newValue)}
              control={control}
              isRequired={true}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiCheckBox
              name="disabled"
              label={t('Disabled')}
              control={control}
              rules={{
                required: false,
              }}
            />

            <MuiCheckBox
              name="default"
              label={t('Default')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="tax_category"
              label={t('Tax Category')}
              list={[]}
              //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.name || ''}
              value={watch('tax_category') || ''}
              changehandler={(newValue) => setValue('tax_category', newValue)}
              control={control}
              isRequired={true}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} mt={2}>
            <HeadTitle>{t('Purchase Taxes and Charges')}</HeadTitle>
            <DragableTaxesAndChargeTable formik={formikTaxAndChangesTable} setIsDraft={setIsDraft} />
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
      </Box>
    </Box>
  );
};

export default AddUpdatePurchaseCharges;
