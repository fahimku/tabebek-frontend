import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import GoBack from 'src/components/ui/GoBack';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import LogsComponent from './LogsComponent';

import TargetTable from './TargetTable';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const AddUpdateSalesPartner = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      partner_type: '',
      territory: '',
      name: '',
      commission_rate: '',
      referral_code: '',
      route: '',
      introduction: '',
      description: '',
    },
  });

  const formik = useFormik({
    initialValues: {
      rows: [
        {
          itemGroup: null,
          fiscalYear: null,
          targetQuantity: '',
          targetAmount: '',
          targetDistribution: '',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          itemGroup: Yup.object().required('field is required'),
          fiscalYear: Yup.object().required('field is required'),
          targetQuantity: Yup.string().required('field is required'),
          targetDistribution: Yup.string().required('field is required'),
          targetAmount: Yup.string().required('field is required'),
        })
      ),
    }),
    onSubmit: (values) => {},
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
          <GoBack to={'/sales/sales-partner'} />
          <HeadTitle>
            {id ? t('Update Sales Partner') : t('Add Sales Partner')}
            <Box sx={{ ml: 1 }}>{handleStatus('New')}</Box>
          </HeadTitle>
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
            <MuiTextField
              name="name"
              label={t('Sales Partner Name')}
              isRequired={true}
              control={control}
              changehandler={() => setIsDraft(true)}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiTextField
              name="commission_rate"
              label={t('Commission Rate')}
              isRequired={true}
              control={control}
              changehandler={() => setIsDraft(true)}
              rules={{
                required: true,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="partner_type"
              label={t('Partner Type')}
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
              name="territory"
              label={t('Territory')}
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
            <HeadTitle sx={{ fontSize: '.9rem' }}>{t('Sales Partner Target')}</HeadTitle>
            <TargetTable formik={formik} setIsDraft={setIsDraft} />
          </Grid>

          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>Website</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiCheckBox
              name="show_in_website"
              label={t('Show In Website')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              name="referral_code"
              label={t('Referral Code')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              name="route"
              label={t('Route')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} sm={6}>
            <MuiTextField
              name="partner_website"
              label={t('Partner website')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="introduction"
              label={t('Introduction')}
              multiline
              rows={4}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="description"
              label={t('Description')}
              multiline
              rows={4}
              control={control}
              rules={{
                required: false,
              }}
            />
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

export default AddUpdateSalesPartner;
