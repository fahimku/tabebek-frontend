import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { AccordionDetails, AccordionSummary, Box, Button, Grid, Typography } from '@mui/material';
import { AccordionStyle, HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useForm } from 'react-hook-form';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import { AddVendors, GetSingleVendor, UpdateVendors } from './config/VendorApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import GoBack from 'src/components/ui/GoBack';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import LogsComponent from './LogsComponent';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const SellingSettingsMain = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      customer_naming_by: '',
      default_customer_group: '',
      default_territry: '',
      default_price_list: '',
      action_if_same_rate: '',
      role_allowed: '',
      is_sales_order_required: '',
      is_delivery_note_required: '',
      sales_update: '',
      maintain_same_rate: false,
      blanket_order_allowance: '',
      allow_user_to_edit: false,
      allow_negative_rates: false,
      validate_selling_price: false,
      calculate_product: false,

      allow_item_to_be_added_multiple_times: false,
      allow_multiple_sales_orders: false,
      allow_sales_orders_creation: false,
      hide_customers_tax_id: false,
      enable_discount_accounting: false,
      comment: '',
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
          <GoBack to={'/sales'} />
          <HeadTitle>{t('Selling Settings')}</HeadTitle>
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
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Customer Defaults')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="customer_naming_by"
              label={t('Customer Naming By')}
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
              name="default_territory"
              label={t('Default Territory')}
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
              name="default_customer_group"
              label={t('Default Customer Group')}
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
            <TitleWrapper>
              <HeadTitle>{t('Item Price Settings')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="default_price_list"
              label={t('Default Price Lists')}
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
              name="action_if_same_rate"
              label={t('Action if Same Rate is Not Maintained Throughout Sales Cycle')}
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
              name="role_allowed"
              label={t('Role Allowed to Override Stop Action')}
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
              name="maintain_same_rate"
              label={t('Maintain Same Rate Throughout Sales Cycle')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="allow_user_to_edit_price"
              label={t('Allow User to Edit Price List Rate in Transactions')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="validate_selling_price"
              label={t('Validate Selling Price for Item Against Purchase Rate or Valuation Rate')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="calculate_product_bundle"
              label={t("Calculate Product Bundle Price based on Child Items' Rates")}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="allow_negative_rates"
              label={t('Allow Negative rates for Items')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Transaction Settings')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiAutoComplete
              name="role_allowed"
              label={t('Is Sales Order Required for Sales Invoice & Delivery Note Creation?')}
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
              name="role_allowed"
              label={t('Is Delivery Note Required for Sales Invoice Creation?')}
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
              name="role_allowed"
              label={t('Sales Update Frequency in Company and Project')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
            <Box>
              <Typography variant="caption">
                How often should Project and Company be updated based on Sales Transactions?
              </Typography>
            </Box>
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiTextField
              name="comment"
              label={t('Blanket Order Allowance (%)')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <Box>
              <Typography variant="caption">
                Percentage you are allowed to sell beyond the Blanket Order quantity.
              </Typography>
            </Box>
          </Grid>

          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="allow_item_to_be_added_multiple_times"
              label={t('Allow Item to be Added Multiple Times in a Transaction')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="allow_multiple_sales_orders"
              label={t("Allow Multiple Sales Orders Against a Customer's Purchase Order")}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="allow_sales_orders_creation"
              label={t('Allow Sales Order Creation For Expired Quotation')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="hide_customers_tax_id"
              label={t("Hide Customer's Tax ID from Sales Transactions")}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <MuiCheckBox
              name="enable_discount_accounting"
              label={t('Enable Discount Accounting for Selling')}
              control={control}
              rules={{
                required: false,
              }}
            />
            <Box>
              <Typography variant="caption">
                If enabled, additional ledger entries will be made for discounts in a separate Discount Account
              </Typography>
            </Box>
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

export default SellingSettingsMain;
