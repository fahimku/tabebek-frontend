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
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import DragableTable from './DragableTable';
import DragableTaxesAndChargeTable from './DragableTaxesAndChargeTable';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogsComponent from './LogsComponent';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const PurchaseInvoiceDetails = () => {
  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const formikTable = useFormik({
    initialValues: {
      rows: [
        {
          code: null,
          acceptedQuantity: '',
          rate: '',
          amount: '',
        },
      ],
      total_quantity: '0',
      total: '0',
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          code: Yup.object().required('field is required'),
          rate: Yup.string().required('field is required'),
          amount: Yup.string().required('field is required'),
          acceptedQuantity: Yup.number()
            .typeError('number must be a number')
            .positive('number must be positive')
            .required('field is required'),
        })
      ),
      total_quantity: Yup.string(),
      total: Yup.string(),
    }),
    onSubmit: (values) => {},
  });
  const formikTaxAndChangesTable = useFormik({
    initialValues: {
      rows: [
        {
          type: null,
          account: null,
          rate: '0',
          amount: '0',
          total: '0',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          type: Yup.object().required('field is required'),
          account: Yup.object().required('field is required'),
          rate: Yup.string().required('field is required'),
          amount: Yup.string().required('field is required'),
          total: Yup.string().required('field is required'),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      code: 'code',
      date: '',
      due_date: '',
      vendor_id: '',
      business_unit_id: '',
      posting_time: '',
      test_field: '',
      tax_withholding_category: '',
      is_apply_tax_withholding_amount: false,
      is_edit_posting_date_and_time: false,
      is_paid: false,
      is_return_debit_note: false,
      use_transaction_date_exchange_rate: false,
      supplier_invoice_no: '',
      supplier_invoice_date: '',

      apply_tax_withholding_amount: false,
      is_subcontracted: false,
      currency: '',
      price_list_id: '',
      is_ignore_pricing_rule: true,
      exchange_rate: true,
      total_advance: '0.00',
      purchase_taxes_and_charges_template_id: '',
      tax_category_id: '',
      incoterm_id: '',
      shipping_rule_id: '',
      apply_additional_discount_on: '',
      additional_discount_percentage: '',
      additional_discount_amount: '',
      total_taxes_and_charges: '0.00',
      taxes_and_charges_deducted: '0.00',
      taxes_and_charges_added: '0.00',
      rounded_total: '0.00',
      grand_total: '0.00',
      rounding_adjustment: '0.00',
      use_company_default_round_off_cost_center: false,
      comment: '',
    },
  });

  //   useEffect(() => {
  //     if (id) {
  //       dispatch(GetSingleVendor(id))
  //         .unwrap()
  //         .then(({ data: { data } }) => {
  //           setValue('vendor_code', data?.vendor_code);
  //           setValue('vendor_name', data?.vendor_name);
  //           setValue('primary_contact_number', data?.primary_contact_number);
  //           setValue('secondary_contact_number', data?.secondary_contact_number);
  //           setValue('primary_email_id', data?.primary_email_id);
  //           setValue('secondary_email_id', data?.secondary_email_id);
  //           setValue('organization_name', data?.organization_name);
  //           setValue('website', data?.website);
  //           setValue('tax_number', data?.tax_number);
  //           setValue('status', data?.status);
  //           setValue('account_title', data?.account_title);
  //           setValue('account_number', data?.account_number);
  //           setValue('account_iban', data?.account_iban);
  //           setValue('account_swift_code', data?.account_swift_code);
  //           setValue('account_format', data?.account_format);
  //         });
  //     } else {
  //       if (cleanUp.current) {
  //         cleanUp.current = false;
  //         dispatch(RandomGeneratedCode('purchase_vendor'))
  //           .unwrap()
  //           .then(({ data: { data } }) => {
  //             setValue('vendor_code', data?.code);
  //           });
  //       }
  //     }
  //   }, []);

  const handleAddUpdate = () => {
    if (!formikTable.isValid) {
      return;
    }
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
    //     if (id) {
    //       dispatch(UpdateVendors(obj))
    //         .unwrap()
    //         .then(({ data }) => {
    //           if (data?.success) {
    //             navigate('/vendors');
    //           }
    //         });
    //     } else {
    //       dispatch(AddVendors(obj?.body))
    //         .unwrap()
    //         .then(({ data }) => {
    //           console.log(data);
    //           if (data?.success) {
    //             navigate('/vendors');
    //           }
    //         });
    //     }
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
            name="code"
            label={t('Series')}
            isRequired={true}
            disabled={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="vendor_id"
            label={t('Vendors')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('vendor_id') || ''}
            changehandler={(newValue) => setValue('vendor_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Business Unit')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('business_unit_id') || ''}
            changehandler={(newValue) => setValue('business_unit_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiDatePicker
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            isRequired={true}
            disabled={!watch('is_edit_posting_date_and_time')}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="posting_time"
            label={t('Posting Time')}
            isRequired={true}
            disabled={!watch('is_edit_posting_date_and_time')}
            type="time"
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiDatePicker
            name="due_date"
            label={t('Due Date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="test_field"
            label={t('Test Field')}
            isRequired={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="apply_tax_withholding_amount"
            label={t('Ignore Pricing Rule')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="is_return_debit_note"
            label={t('Is Return (Debit Note)')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="is_paid"
            label={t('Is Paid')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="is_apply_tax_withholding_amount"
            label={t('Apply Tax Withholding Amount')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        {watch('is_apply_tax_withholding_amount') && (
          <Grid item xs={6} md={3}>
            <MuiAutoComplete
              name="tax_withholding_category"
              label={t('Tax Withholding Category')}
              list={[]}
              //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.name || ''}
              value={watch('tax_withholding_category') || ''}
              changehandler={(newValue) => setValue('tax_withholding_category', newValue)}
              control={control}
              isRequired={false}
              rules={{
                required: false,
              }}
            />
          </Grid>
        )}

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Supplier Invoice</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiTextField
                    name="supplier_invoice_no"
                    label={t('Supplier Invoice No')}
                    isRequired={true}
                    control={control}
                    changehandler={() => setIsDraft(true)}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiDatePicker
                    name="supplier_invoice_date"
                    label={t('Supplier Invoice Date')}
                    inputFormat="dd-MM-yyyy"
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Accounting Dimensions</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="cost_center_id"
                    label={t('Cost Center')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('cost_center_id') || ''}
                    changehandler={(newValue) => setValue('cost_center_id', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="project"
                    label={t('Project')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('project') || ''}
                    changehandler={(newValue) => setValue('project', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Currency and Price List</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="currency"
                    label={t('Currency')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('currency') || ''}
                    changehandler={(newValue) => setValue('currency', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="price_list"
                    label={t('Price List')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('price_list') || ''}
                    changehandler={(newValue) => setValue('price_list', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiCheckBox
                    name="Use Transaction Date Exchange Rate"
                    label={t('Ignore Pricing Rule')}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <MuiCheckBox
                    name="use_transaction_date_exchange_rate"
                    label={t('Use Transaction Date Exchange Rate')}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <DragableTable formik={formikTable} setIsDraft={setIsDraft} />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Taxes and Charges')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="tax_category_id"
            label={t('Tax Category')}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            value={watch('tax_category_id') || ''}
            changehandler={(newValue) => setValue('tax_category_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="shipping_rule_id"
            label={t('Shipping Rule')}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            value={watch('shipping_rule_id') || ''}
            changehandler={(newValue) => setValue('shipping_rule_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="incoterm_id"
            label={t('Incoterm')}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            value={watch('incoterm_id') || ''}
            changehandler={(newValue) => setValue('incoterm_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={4}>
          <MuiAutoComplete
            name="purchase_taxes_and_charges_template_id"
            label={t('Purchase Taxes and Charges Template')}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            value={watch('purchase_taxes_and_charges_template_id') || ''}
            changehandler={(newValue) => setValue('purchase_taxes_and_charges_template_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} mt={2}>
          <HeadTitle>{t('Purchase Taxes and Charges')}</HeadTitle>
          <DragableTaxesAndChargeTable formik={formikTaxAndChangesTable} setIsDraft={setIsDraft} />
        </Grid>

        <Grid item xs={12} md={6}></Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="taxes_and_charges_added"
            label={t('Taxes and Charges Added (SR)')}
            isRequired={true}
            control={control}
            disabled={true}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={6}></Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="taxes_and_charges_deducted"
            label={t('Taxes and Charges Deducted (SR)')}
            isRequired={true}
            disabled={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12} md={6}></Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="total_taxes_and_charges"
            disabled={true}
            label={t('Total Taxes and Charges (SR)')}
            isRequired={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} mt={3}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <TitleWrapper>
                <HeadTitle>{t('Totals')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="grand_total"
                label={t('Grand Total (SR)')}
                isRequired={true}
                control={control}
                disabled={true}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}></Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="rounding_adjustment"
                label={t('Rounding Adjustment (SR)')}
                isRequired={true}
                disabled={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}></Grid>
            <Grid item xs={12} md={6}>
              <MuiCheckBox
                name="use_company_default_round_off_cost_center"
                label={t('Use Company Default Round Off Cost Center')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}></Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="rounded_total"
                disabled={true}
                label={t('Rounded Total (SR)')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>

            <Grid item xs={12} md={6}></Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="total_advance"
                disabled={true}
                label={t('Total Advance')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Additional Discount</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <MuiAutoComplete
                    name="apply_additional_discount_on"
                    label={t('Apply Additional Discount On')}
                    list={['Grand Total', 'Net Amount']}
                    getOptionLabel={(option) => option || ''}
                    value={watch('apply_additional_discount_on') || ''}
                    changehandler={(newValue) => setValue('apply_additional_discount_on', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <MuiTextField
                    name="additional_discount_amount"
                    label={t('Additional Discount Amount')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <MuiTextField
                    name="additional_discount_percentage"
                    label={t('Additional Discount Percentage')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
              </Grid>
            </AccordionDetails>
          </AccordionStyle>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            onClick={() => {
              formikTable.handleSubmit();
              formikTaxAndChangesTable.handleSubmit();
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
    </>
  );
};

export default PurchaseInvoiceDetails;
