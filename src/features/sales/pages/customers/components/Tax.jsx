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
import { StoreCustomerTax, CustomerTax } from '../config/CustomerApi';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const Tax = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      customer_id: id,
      tax_number: '',
      cr_number: '',
      naphis_id: '',
      cchi_id: '',
      tax_category_id: '',
      tax_withholding_id: '',
    },
  });

  useEffect(() => {
    if (id) {
      dispatch(CustomerTax(id))
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success && data) {
            setValue('customer_id', data?.customer_id || '');
            setValue('tax_number', data?.tax_number || '');
            setValue('cr_number', data?.cr_number || '');
            setValue('naphis_id', data?.naphis_id || '');
            setValue('cchi_id', data?.cchi_id || '');
            setValue('tax_category_id', data?.tax_category_id || '');
            setValue('tax_withholding_id', data?.tax_withholding_id || '');
          }
        });
    }
  }, []);

  const handleAddUpdate = (data) => {
    const obj = {
      customer_id: data?.customer_id,
      tax_number: data?.tax_number,
      cr_number: data?.cr_number,
      naphis_id: data?.naphis_id,
      cchi_id: data?.cchi_id,
      tax_category_id: data?.tax_category_id || '',
      tax_withholding_id: data?.tax_withholding_id || '',
    };
    if (id) {
      dispatch(StoreCustomerTax(obj))
        .unwrap()
        .then(({ data }) => {
          // if (data?.success) {
          //   navigate('/vendors');
          // }
        });
    }
  };

  return (
    <>
      <Grid container spacing={2} marginBottom component={'form'} noValidate onSubmit={handleSubmit(handleAddUpdate)}>
        {/* 
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="tax_id"
            label={t('Tax Id')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('tax_id') || ''}
            changehandler={(newValue) => setValue('tax_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid> */}

        <Grid item xs={12} md={6}>
          <MuiTextField
            name="tax_number"
            label={t('Tax Number')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="cr_number"
            label={t('CR Number')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="naphis_id"
            label={t('Naphis Id')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="cchi_id"
            label={t('CCHI Id')}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        {/* <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="tax_category_id"
            label={t('Tax Category')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('tax_category_id') || ''}
            changehandler={(newValue) => setValue('tax_category_id', newValue)}
            control={control}
            // isRequired={true}
            // rules={{
            //   required: true,
            // }}
          />
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="tax_withholding_id"
            label={t('Tax Withholding')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('tax_withholding_id') || ''}
            changehandler={(newValue) => setValue('tax_withholding_id', newValue)}
            control={control}
            // isRequired={true}
            // rules={{
            //   required: true,
            // }}
          />
        </Grid> */}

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

export default Tax;
