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
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import { GetBUPaymentTerms, InsTpaList } from 'src/features/insurance/pages/insurance/config/InsuranceApi';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const SalesAndPurchase = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();

  const [customersInsurance, setCustomersInsurance] = useState([]);
  const [paymentTermsList, setPaymentTermsList] = useState([]);

  useEffect(() => {
    dispatch(InsTpaList())
      .unwrap()
      .then(({ data }) => {
        if (data?.data) {
          setCustomersInsurance(data?.data);
        }
      });
    dispatch(GetBUPaymentTerms())
      .unwrap()
      .then(({ data: { data } }) => {
        setPaymentTermsList(data);
      });
  }, []);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('sales')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="sales_person"
                label={t('sales_person')}
                list={customersInsurance || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) =>
                  `${option?.customer_code ? option?.customer_code + ' - ' : ''}${option?.name || ''}` || ''
                }
                value={watch('sales_person') || ''}
                changehandler={(newValue) => setValue('sales_person', newValue)}
                control={control}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="sale_payment_term"
                label={t('payment_terms')}
                list={paymentTermsList || []}
                getOptionLabel={(option) => option?.payment_term || ''}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('sale_payment_term') || ''}
                changehandler={(newValue) => setValue('sale_payment_term', newValue)}
                control={control}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="sale_price_list"
                label={t('sale_price_list')}
                list={[]}
                //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option.name || ''}
                // value={watch('supplier_primary_address') || ''}
                // changehandler={(newValue) => setValue('supplier_primary_address', newValue)}
                control={control}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={6}>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('purchase')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="buyer_person"
                label={t('buyer')}
                list={customersInsurance || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option.name || ''}
                value={watch('buyer_person') || ''}
                changehandler={(newValue) => setValue('buyer_person', newValue)}
                control={control}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="buyer_payment_term"
                label={t('payment_terms')}
                // list={paymentTermsList || []}
                list={[]}
                getOptionLabel={(option) => option?.payment_term || ''}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('buyer_payment_term') || ''}
                changehandler={(newValue) => setValue('buyer_payment_term', newValue)}
                control={control}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiCheckBox
                name="receipt_reminder"
                label={t('receipt_reminder')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="supplier_currency"
                label={t('supplier_currency')}
                list={[]}
                getOptionLabel={(option) => option.name || ''}
                control={control}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default SalesAndPurchase;
