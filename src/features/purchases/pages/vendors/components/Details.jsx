import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Box, Grid, Chip, MenuItem, TextField } from '@mui/material';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';

import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, SearchPurchaseVendorGroup, UpdateVendors } from '../config/VendorApi';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { MuiPhoneNoFieldPP } from 'src/components/form/MuiPhoneNoFieldForPP';
import { customValueStyle } from 'src/features/business-unit/business-unit-profile/components/utils/add-update-calendar/AddUpdateCalendar';
import { customInput } from 'src/features/comapny-profile/profile.style';
import MuiSelect from 'src/components/form/MuiSelect';
import i18n from 'src/i18n/i18n';
import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';

const VendorDetails = ({ handleSubmit, control, setValue, watch }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const [vendorGroups, setVendorGroups] = useState([]);

  // useEffect(() => {
  //   dispatch(SearchPurchaseVendorGroup())
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.data) {
  //         setVendorGroups(data?.data);
  //       }
  //     });

  //   if (id) {
  //     dispatch(GetSingleVendor(id))
  //       .unwrap()
  //       .then(({ data: { data } }) => {
  //         setValue('vendor_code', data?.vendor_code);
  //         setValue('vendor_name', data?.vendor_name);
  //         setValue('primary_contact_number', data?.primary_contact_number);
  //         setValue('secondary_contact_number', data?.secondary_contact_number);
  //         setValue('primary_email_id', data?.primary_email_id);
  //         setValue('secondary_email_id', data?.secondary_email_id);
  //         setValue('organization_name', data?.organization_name);
  //         setValue('website', data?.website);
  //         setValue('tax_number', data?.tax_number);
  //         setValue('status', data?.status);
  //         setValue('account_title', data?.account_title);
  //         setValue('account_number', data?.account_number);
  //         setValue('account_iban', data?.account_iban);
  //         setValue('account_swift_code', data?.account_swift_code);
  //         setValue('account_format', data?.account_format);
  //       });
  //   } else {
  //     if (cleanUp.current) {
  //       cleanUp.current = false;
  //       dispatch(RandomGeneratedCode('purchase_vendor'))
  //         .unwrap()
  //         .then(({ data: { data } }) => {
  //           setValue('vendor_code', data?.code);
  //         });
  //     }
  //   }
  // }, []);

  return (
    <>
      <Grid container spacing={2} marginBottom>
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
            isOptionEqualToValue={(option, value) => option.name === value.name || ''}
            value={watch('vendor_group_id') || ''}
            list={vendorGroups || []}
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
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiPhoneNoFieldPP
            label={t('phone_number')}
            name="phone"
            value={watch('phone')}
            isRequired={false}
            rules={{
              required: false,
            }}
            control={control}
            onChange={(_, { inputValue }) => setValue('phone', inputValue)}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiPhoneNoFieldPP
            label={t('mobile_number')}
            name="mobile"
            value={watch('mobile')}
            control={control}
            isRequired={false}
            rules={{
              required: false,
            }}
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
            control={control}
            isRequired={false}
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
          <MuiAutoComplete
            label={t('language')}
            name="language"
            placeholder="choose"
            isRequired={false}
            isOptionEqualToValue={(option, value) => option === value || ''}
            value={watch('language') || ''}
            list={['English', 'Arabic']}
            getOptionLabel={(option) => option || ''}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <Autocomplete
            fullWidth
            limitTags={3}
            multiple
            freeSolo
            disableClearable
            sx={customValueStyle}
            name="tag"
            id="tag"
            focused
            size="small"
            options={watch('tag') || []} // Define pre-existing options here if needed
            value={watch('tag') || []}
            onChange={(event, newValue) => {
              if (newValue) {
                // Update the value using react-hook-form's `setValue`
                setValue('tag', newValue, { shouldValidate: true });
              }
            }}
            onInputChange={(event, inputValue) => {
              if (event?.key === 'Enter' && inputValue?.trim()) {
                const currentTags = watch('tag') || [];
                // Avoid duplicate tags
                if (!currentTags.includes(inputValue)) {
                  setValue('tag', [...currentTags, inputValue], { shouldValidate: true });
                }
              }
            }}
            renderTags={(tagValue, getTagProps) =>
              tagValue && tagValue?.map((option, index) => <Chip {...getTagProps({ index })} label={option} />)
            }
            renderInput={(params) => (
              <TextField
                label={t('tags')}
                {...params}
                // sx={customInput}
                focused
                variant="outlined"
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
            name="zip"
            label={t('Zip')}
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
          <MuiAutoComplete
            name="country"
            label={t('country')}
            isRequired={true}
            defaultValue={country_list[0]}
            list={country_list}
            isOptionEqualToValue={(option, value) => option?.value === value?.value}
            getOptionLabel={(option) => option?.label || ''}
            renderOption={(props, option) => {
              return (
                <li {...props}>
                  <Box component="span" mr={2}>
                    <ReactCountryFlag countryCode={option?.code} svg />
                  </Box>
                  {option?.label}
                </li>
              );
            }}
            endIcon={<ReactCountryFlag countryCode={watch('country_id')?.code || ''} svg />}
            control={control}
            rules={{
              required: true,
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
