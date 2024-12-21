import React, { useEffect, useRef, useState } from 'react';
import { Autocomplete, Box, Grid, Chip, TextField } from '@mui/material';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import { MuiPhoneNoFieldPP } from 'src/components/form/MuiPhoneNoFieldForPP';
import { customValueStyle } from 'src/features/business-unit/business-unit-profile/components/utils/add-update-calendar/AddUpdateCalendar';
import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';
import MobileNoInput from 'src/components/form/MuiPhoneNoFieldForPP/MobileNoInput';
import { SearchPurchaseVendorGroup } from '../config/VendorApi';
import { handleVendorActivityLogs } from '../config/VendorSlice';
import { useSelector } from 'react-redux';

const VendorDetails = ({ control, setValue, watch }) => {
  const [vendorGroups, setVendorGroups] = useState([]);
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleVendor } = useSelector((state) => state.VendorSlice);

  const dispatch = useDispatch();
  const { id } = useParams();

  useEffect(() => {
    dispatch(SearchPurchaseVendorGroup())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setVendorGroups(data?.data);
        }
      });
  }, []);

  return (
    <>
      <Grid container spacing={2} marginBottom>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="name"
            label={t('name')}
            isRequired={true}
            control={control}
            changehandler={(newValue) => {
              if (id) {
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Name`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.name,
                  })
                );
              }
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="other_name"
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Other Name`,
                    newLog: newValue,
                    prevValue: singleVendor?.other_name,
                    updatedBy: userData?.name,
                  })
                );
            }}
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
            cha
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Vendor Group`,
                    newLog: newValue?.name,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.vendor_group_information?.name || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Tax`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.tax_id || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Company Number`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.company_number || '',
                  })
                );
            }}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <MobileNoInput
            label={t('phone_number')}
            name="phone"
            value={watch('phone')}
            isRequired={true}
            control={control}
            onChange={(_, { inputValue }) => {
              setValue('phone', inputValue);
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Phone`,
                    newLog: inputValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.mobile || '',
                  })
                );
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MobileNoInput
            label={t('mobile_number')}
            name="mobile"
            value={watch('mobile')}
            isRequired={true}
            control={control}
            onChange={(_, { inputValue }) => {
              setValue('mobile', inputValue);
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Mobile`,
                    newLog: inputValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.mobile || '',
                  })
                );
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="email"
            type="email"
            label={t('email')}
            isRequired={false}
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `email`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.email || '',
                  })
                );
            }}
            control={control}
            rules={{
              required: false,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Regular expression for email validation
              },
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="other_email"
            type="email"
            label={t('other_email')}
            control={control}
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Other Email`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.other_email || '',
                  })
                );
            }}
            isRequired={false}
            rules={{
              required: false,
              pattern: {
                value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, // Regular expression for email validation
              },
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="website"
            label={t('website')}
            required={false}
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Website`,
                    newLog: newValue,
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.website || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Language`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.language || '',
                  })
                );
            }}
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
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Tags`,
                    newLog: newValue.toString() || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.tag || '',
                  })
                );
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Street`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.street || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `City`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.city || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Zip`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.zip || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `State`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.state || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `country`,
                    newLog: newValue.name || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.country_information?.name || '',
                  })
                );
            }}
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
            name="C"
            label={t('building_number')}
            required={false}
            control={control}
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Building Number`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.buliding_number || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Plot Identification`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.plot_identification || '',
                  })
                );
            }}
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
            changehandler={(newValue) => {
              if (id)
                dispatch(
                  handleVendorActivityLogs({
                    check: 'addUpdate',
                    id: `Neighborhood`,
                    newLog: newValue || '',
                    updatedBy: userData?.name,
                    prevValue: singleVendor?.neighborhood || '',
                  })
                );
            }}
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
