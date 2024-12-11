import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Button, Grid, MenuItem, TextField } from '@mui/material';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import GeneralDocuments from '../../../../../components/ui/GeneralDocuments';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { MuiPhoneNoFieldPP } from 'src/components/form/MuiPhoneNoFieldForPP';
import { set } from 'date-fns';
import { customValueStyle } from 'src/features/business-unit/business-unit-profile/components/utils/add-update-calendar/AddUpdateCalendar';
import { customInput } from 'src/features/comapny-profile/profile.style';
import MuiSelect from 'src/components/form/MuiSelect';

const VendorDetails = ({ handleSubmit, control, setValue, watch }) => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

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
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="name"
            label={t('name')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="other_name"
            label={t('other_name')}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            label={t('vendor_group')}
            name="vendor_group_id"
            placeholder="choose"
            isRequired={true}
            disableClearable={true}
            isOptionEqualToValue={(option, value) => option.name === value.name}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="tax_id"
            label={t('tax')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="company_number"
            label={t('company_id')}
            isRequired={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiPhoneNoFieldPP
            label={t('phone')}
            value={watch('phone')}
            control={control}
            onChange={(_, { inputValue }) => setValue('phone', inputValue)}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiPhoneNoFieldPP
            label={t('mobile')}
            value={watch('mobile')}
            control={control}
            onChange={(_, { inputValue }) => setValue('mobile', inputValue)}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="email"
            type="email"
            label={t('email')}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="other_email"
            type="email"
            label={t('other_email')}
            isRequired={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="website"
            label={t('website')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiSelect
            name="language"
            label={t('language')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          >
            {['English', 'Arabic']?.map((item) => (
              <MenuItem key={item} value={item}>
                {item}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>

        <Grid item xs={6} md={3}>
          <Autocomplete
            fullWidth
            multiple
            height="auto"
            disableClearable
            sx={customValueStyle}
            name="tag"
            id="tag"
            size="sm"
            focused
            // defaultValue={[]}
            options={[]}
            value={watch('tag') || []}
            onChange={(event, newValue) => {
              setValue('tag', newValue);
              if (event.key === 'Enter') {
                const newArr = newValue?.filter((i) => i % 5 === 0);
                setValue('tag', newArr);
              }
            }}
            freeSolo
            renderTags={(tagValue, getTagProps) =>
              tagValue
                ?.filter((i) => i % 5 === 0)
                ?.map((option, index) => <Chip {...getTagProps({ index })} label={option} />)
            }
            renderInput={(params) => (
              <TextField
                {...params}
                focused
                sx={customInput}
                height
                size="small"
                variant="outlined"
                label={t('tags')}
                placeholder="Create Tags..."
              />
            )}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('address')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="street"
            label={t('street')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="city"
            label={t('city')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="state"
            label={t('state')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="buliding_number"
            label={t('building_number')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="plot_identification"
            label={t('plot_identification')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="neighborhood"
            label={t('neighborhood')}
            required={false}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
      </Grid>
    </>
  );
};

export default VendorDetails;
