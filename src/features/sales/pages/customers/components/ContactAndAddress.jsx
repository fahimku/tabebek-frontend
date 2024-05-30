import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Accordion, Box, Button, Checkbox, Grid, Typography } from '@mui/material';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';

import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogsComponent from './LogsComponent';
import ReactCountryFlag from 'react-country-flag';
import { country_list } from 'src/services/shared/SharedObjects';
import { StoreCustomerContact, customerContact } from '../config/CustomerApi';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const ContactAndAddress = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const { handleSubmit, control, setValue, setError, watch } = useForm({
    defaultValues: {
      customer_id: id,
      mobile_number: '',
      other_mobile_number: '',
      email: '',
      other_email: '',
      person_name: '',
      address_building_no: '',
      address_district: '',
      address_street: '',
      address_city: '',
      address_country: '',
      address_postal_code: '',
      other_address_building_no: '',
      other_address_district: '',
      other_address_street: '',
      other_address_city: '',
      other_address_country: '',
      other_address_postal_code: '',
    },
  });

  useEffect(() => {
    if (id) {
      dispatch(customerContact(id))
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success && data) {
            const address = JSON.parse(data?.address);
            const otherAddress = JSON.parse(data?.other_address);

            console.log('address', otherAddress?.building_no);
            setValue('customer_id', data?.customer_id);
            setValue('mobile_number', data?.mobile_number);
            setValue('other_mobile_number', data?.other_mobile_number);
            setValue('email', data?.email);
            setValue('other_email', data?.other_email);
            setValue('person_name', data?.person_name);
            setValue('address_building_no', address?.building_no);
            setValue('address_district', address?.district);
            setValue('address_street', address?.street);
            setValue('address_city', address?.city);
            setValue('address_country', address?.country);
            setValue('address_postal_code', address?.postal_code);
            setValue('other_address_building_no', otherAddress?.building_no);
            setValue('other_address_district', otherAddress?.district);
            setValue('other_address_street', otherAddress?.street);
            setValue('other_address_city', otherAddress?.city);
            setValue('other_address_country', otherAddress?.country);
            setValue('other_address_postal_code', otherAddress?.postal_code);
            console.log('otherAddress', otherAddress);
          }
        });
    }
  }, []);

  const handleAddUpdate = (data) => {
    const obj = {
      customer_id: data?.customer_id,
      mobile_number: data?.mobile_number,
      other_mobile_number: data?.other_mobile_number,
      email: data?.email,
      other_email: data?.other_email,
      person_name: data?.person_name,
      address: {
        building_no: data?.address_building_no,
        district: data?.address_district,
        street: data?.address_street,
        city: data?.address_city,
        country: data?.address_country,
        postal_code: data?.address_postal_code,
      },
      other_address: {
        building_no: data?.other_address_building_no,
        district: data?.other_address_district,
        street: data?.other_address_street,
        city: data?.other_address_city,
        country: data?.other_address_country,
        postal_code: data?.other_address_postal_code,
      },
    };
    if (id) {
      dispatch(StoreCustomerContact(obj));
      // .unwrap()
      // .then(({ data }) => {
      //   // if (data?.success) {
      //   //   navigate('/vendors');
      //   // }
      // });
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
        onSubmit={handleSubmit((data) => handleAddUpdate(data))}
      >
        {/*  */}

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle HeadTitle>{t('Contact Details')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiTextField
            name="person_name"
            label={t('Person Name')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="mobile_number"
            label={t('Mobile Number')}
            control={control}
            isRequired={true}
            changehandler={(value) => {
              let number = value.toString();
              if (number.length > 10) {
                number = number.slice(0, 10);
              }

              setValue('mobile_number', number);
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_mobile_number"
            label={t('Other Mobile Number')}
            type={'number'}
            control={control}
            isRequired={true}
            changehandler={(value) => {
              let number = value.toString();
              if (number.length > 10) {
                number = number.slice(0, 10);
              }

              setValue('other_mobile_number', number);
            }}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="email"
            label={t('Email')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_email"
            label={t('Other Email')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle HeadTitle>{t('Primary Address')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiTextField
            name="address_building_no"
            label={t('Building No')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="address_street"
            label={t('Street')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="address_city"
            label={t('City')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="address_district"
            label={t('District')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="address_postal_code"
            label={t('Postal Code')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('Country')}
            name="address_country"
            isRequired={!watch('address_country')?.label}
            list={country_list}
            isOptionEqualToValue={(option, value) => option?.value === value?.value}
            getOptionLabel={(option) => option.label || ''}
            renderOption={(props, option) => (
              <li {...props}>
                <Box component="span" mr={2}>
                  <ReactCountryFlag countryCode={option.code} svg />
                </Box>
                {option.label}
              </li>
            )}
            endIcon={
              watch('address_country')?.code && (
                <ReactCountryFlag countryCode={watch('address_country')?.code || ''} svg />
              )
            }
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle HeadTitle>{t('Other Address')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_address_building_no"
            label={t('Building No')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_address_street"
            label={t('Street')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_address_city"
            label={t('City')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_address_district"
            label={t('District')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiTextField
            name="other_address_postal_code"
            label={t('Postal Code')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            label={t('Country')}
            name="other_address_country"
            isRequired={!watch('other_address_country')?.label}
            list={country_list}
            isOptionEqualToValue={(option, value) => option?.value === value?.value}
            getOptionLabel={(option) => option.label || ''}
            renderOption={(props, option) => (
              <li {...props}>
                <Box component="span" mr={2}>
                  <ReactCountryFlag countryCode={option.code} svg />
                </Box>
                {option.label}
              </li>
            )}
            endIcon={
              watch('other_address_country')?.code && (
                <ReactCountryFlag countryCode={watch('other_address_country')?.code || ''} svg />
              )
            }
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>

        {/* <Grid item xs={12}>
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
        </Grid> */}

        <Grid item xs={12} textAlign="right">
          <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default ContactAndAddress;
