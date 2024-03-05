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
import EmailIdTable from './EmailIdTable';
import ContactNumbers from './ContactNumbers';
import LinksTable from './LinksTable';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const AddUpdateContact = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      first_name: '',
      middle_name: '',
      last_name: '',
      salutation: '',
      status: '',
      designation: '',
      user_id: '',
      gender: '',
      address: '',
      business_unit_id: '',
      department: '',
      sync_with_google_contacts: false,
      unsubscribed: false,
      is_primary_contact: false,
      is_billing_contact: false,
    },
  });

  const formikLinks = useFormik({
    initialValues: {
      rows: [
        {
          linkDocumentType: null,
          linkName: '',
          linkTitle: '',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          number: Yup.string().required('field is required'),
          isPrimaryPhone: Yup.boolean(),
          isPrimaryMobile: Yup.boolean(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });
  const formikContactNumbers = useFormik({
    initialValues: {
      rows: [
        {
          number: '',
          isPrimaryPhone: false,
          isPrimaryMobile: false,
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          number: Yup.string().required('field is required'),
          isPrimaryPhone: Yup.boolean(),
          isPrimaryMobile: Yup.boolean(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });
  const formik = useFormik({
    initialValues: {
      rows: [
        {
          email: '',
          isPrimary: false,
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          email: Yup.string().email().required('field is required'),
          isPrimary: Yup.boolean(),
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
          <GoBack to={'/contacts'} />
          <HeadTitle>
            {id ? t('Update Contact') : t('Add Contact')}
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
              name="first_name"
              label={t('First Name')}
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
              name="status"
              label={t('Status')}
              list={['Passive', 'Open', 'Replied']}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="middle_name"
              label={t('Middle Name')}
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
              name="salutation"
              label={t('Salutation')}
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
            <MuiTextField
              name="last_name"
              label={t('Last Name')}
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
              name="designation"
              label={t('Designation')}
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
              name="user_id"
              label={t('User Id')}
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
              name="gender"
              label={t('Gender')}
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
              name="address"
              label={t('Address')}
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
              name="business_unit_id"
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
            <MuiCheckBox
              name="sync_with_google_contacts"
              label={t('Sync with Google Contacts')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Contact Details')}</HeadTitle>
            </TitleWrapper>
          </Grid>

          <Grid item xs={12}>
            <HeadTitle sx={{ fontSize: '.9rem' }}>{t('Email IDs')}</HeadTitle>
            <EmailIdTable formik={formik} setIsDraft={setIsDraft} />
          </Grid>
          <Grid item xs={12}>
            <HeadTitle sx={{ fontSize: '.9rem' }}>{t('Contact Numbers')}</HeadTitle>
            <ContactNumbers formik={formikContactNumbers} setIsDraft={setIsDraft} />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Reference')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12}>
            <HeadTitle sx={{ fontSize: '.9rem' }}>{t('Links')}</HeadTitle>
            <LinksTable formik={formikLinks} setIsDraft={setIsDraft} />
          </Grid>
          <Grid item xs={6}>
            <MuiCheckBox
              name="is_primary_contact"
              label="Is Primary Contact"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={6}>
            <MuiCheckBox
              name="is_billing_contact"
              label="Is Billing Contact"
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('More Information')}</HeadTitle>
            </TitleWrapper>
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiTextField
              name="department"
              label={t('Department')}
              isRequired={true}
              control={control}
              changehandler={() => setIsDraft(true)}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiCheckBox
              name="unsubscribed"
              label={t('Unsubscribed')}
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
                formikContactNumbers.handleSubmit();
                formikLinks.handleSubmit();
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

export default AddUpdateContact;
