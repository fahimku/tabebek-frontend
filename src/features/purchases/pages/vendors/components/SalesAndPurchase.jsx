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
import { handleVendorActivityLogs } from '../config/VendorSlice';
import { useSelector } from 'react-redux';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const SalesAndPurchase = ({ control, setValue, watch }) => {
  const dispatch = useDispatch();
  const { userData } = useSelector((state) => state.AuthSlice);
  const { singleVendor } = useSelector((state) => state.VendorSlice);
  const [customersInsurance, setCustomersInsurance] = useState([]);
  const [paymentTermsList, setPaymentTermsList] = useState([]);
  const { id } = useParams();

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
                name="sale_person"
                label={t('sales_person')}
                list={customersInsurance || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) =>
                  `${option?.customer_code ? option?.customer_code + ' - ' : ''}${option?.name || ''}` || ''
                }
                value={watch('sale_person') || ''}
                control={control}
                changehandler={(newValue) => {
                  setValue('sale_person', newValue);
                  if (id)
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Sales Person`,
                        newLog: newValue?.name || '',
                        updatedBy: userData?.name,
                        prevValue: singleVendor?.sale_person_information
                          ? singleVendor?.sale_person_information.name
                          : '',
                      })
                    );
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="sale_payment_term"
                label={t('payment_terms')}
                list={paymentTermsList || []}
                changehandler={(newValue) => {
                  setValue('sale_payment_term', newValue);
                  if (id)
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Sales Payment Term`,
                        newLog: newValue?.payment_term || '',
                        updatedBy: userData?.name,
                        prevValue: singleVendor?.sale_person_information
                          ? singleVendor?.sale_person_information.payment_term
                          : '',
                      })
                    );
                }}
                getOptionLabel={(option) => option?.payment_term || ''}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('sale_payment_term') || ''}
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
                changehandler={(newValue) => {
                  setValue('buyer_person', newValue);
                  if (id)
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Buyer Person`,
                        newLog: newValue?.name || '',
                        updatedBy: userData?.name,
                        prevValue: singleVendor?.buyer_person_information
                          ? singleVendor?.buyer_person_information.name
                          : '',
                      })
                    );
                }}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                getOptionLabel={(option) => option.name || ''}
                value={watch('buyer_person') || ''}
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
                name="recipt_reminber"
                label={t('receipt_reminber')}
                control={control}
                changehandler={(e) => {
                  if (id)
                    dispatch(
                      handleVendorActivityLogs({
                        check: 'addUpdate',
                        id: `Receipt remember`,
                        newLog: e.target.checked ? 'Yes' : 'No',
                        updatedBy: userData?.name,
                        prevValue: singleVendor?.recipt_reminber ? 'Yes' : 'No',
                      })
                    );
                }}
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
