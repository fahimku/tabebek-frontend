import React, { useEffect, useRef, useState } from 'react';
import { Box, Button, Grid } from '@mui/material';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import GoBack from 'src/components/ui/GoBack';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';

const AddUpdateTermsAndConditions = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      title: '',
      terms_and_conditions: '',
      disabled: true,
      HR: true,
      buying: true,
      selling: true,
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
          <GoBack to={'/buying/terms-and-conditions'} />
          <HeadTitle>
            {id ? t('Update Terms and Conditions') : t('Add Terms and Conditions')}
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
          <Grid item xs={12} md={6}>
            <MuiTextField
              name="title"
              label={t('Title')}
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
              name="disabled"
              label={t('disabled')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Applicable Modules')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="selling"
              label={t('Selling')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="buying"
              label={t('Buying')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="HR"
              label={t('HR')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <TextSelectionQuillEditor
              value={quillEmailContent}
              onChange={handleEmailContent}
              customString={contentString}
            />
          </Grid>

          <Grid item xs={12} textAlign="right">
            <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
              {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
            </Button>
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateTermsAndConditions;
