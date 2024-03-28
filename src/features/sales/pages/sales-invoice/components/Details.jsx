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
import TimeSheets from './TimeSheets';
import JournalEntryTable from './JournalEntryTable';
import { codeGenerate } from 'src/features/accounts/pages/journal-entry/config/JournalApi';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const Details = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [editJournalData, setEditJournalData] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();

  const formikTable = useFormik({
    initialValues: {
      rows: [
        {
          item: null,
          quantity: '',
          discountAmount: '',
          rate: '',
          amount: '',
          itemTaxTemplate: null,
        },
      ],
      total_quantity: '0',
      total: '0',
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          item: Yup.object().required('field is required'),
          itemTaxTemplate: Yup.object().required('field is required'),
          rate: Yup.string().required('field is required'),
          quantity: Yup.string().required('field is required'),
          amount: Yup.string().required('field is required'),
          discountAmount: Yup.string().required('field is required'),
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
  const formikTimeSheetTable = useFormik({
    initialValues: {
      rows: [
        {
          billingAmount: '',
          billingHours: '',
          description: '',
          activityType: null,
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          activityType: Yup.object().required('field is required'),
          billingAmount: Yup.string().required('field is required'),
          billingHours: Yup.string().required('field is required'),
          description: Yup.string().required('field is required'),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  const validationSchema = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        account: Yup.object().required('Account is required'),
        credit: Yup.number()
          .typeError('Credit must be a number')
          .positive('Credit must be positive')
          .test('eitherRequired', 'Either Debit or Credit is required', function (value) {
            const debit = this.parent.debit;

            if (debit === undefined || debit === '') {
              return value !== undefined && value !== '';
            }

            return true;
          }),
        debit: Yup.number()
          .typeError('Debit must be a number')
          .positive('Debit must be positive')
          .test('eitherRequired', 'Either Debit or Credit is required', function (value) {
            const credit = this.parent.credit;

            if (credit === undefined || credit === '') {
              return value !== undefined && value !== '';
            }

            return true;
          }),
        description: Yup.string(),
        partyType: Yup.string(),
        party: Yup.object()
          .nullable()
          .test('partyRequired', 'Party is required when Party Type is selected', function (value) {
            const partyType = this.parent.partyType;

            if (partyType !== 'none' && !value) {
              return false; // Fail validation if partyType is selected and party is not provided
            }

            return true;
          }),
        costCenter: Yup.object().nullable(),
        comment: Yup.string(),
        dimensionType: Yup.string(),
        dimensions: Yup.object()
          .nullable()
          .test('dimensionsRequired', 'dimensions is required when dimension Type is selected', function (value) {
            const dimensionType = this.parent.dimensionType;

            if (dimensionType !== 'none' && !value) {
              return false; // Fail validation if dimensionType is selected and dimensions is not provided
            }

            return true;
          }),
      })
    ),
    totalCredit: Yup.number(),
    totalDebit: Yup.number(),
    comment: Yup.string(),
  });

  const formik = useFormik({
    initialValues: {
      rows: id
        ? [
            {
              account: null,
              credit: '',
              debit: '',
              description: '',
              partyType: 'none',
              party: null,
              costCenter: null,
              dimensionType: 'none',
              dimensions: null,
            },
            {
              account: null,
              credit: '',
              debit: '',
              description: '',
              partyType: 'none',
              party: null,
              costCenter: null,
              dimensionType: 'none',
              dimensions: null,
            },
          ]
        : [],
      totalCredit: 0,
      totalDebit: 0,
      comment: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      if (Number(values.totalCredit) !== Number(values.totalDebit)) {
        return toast.warning("Credit and Debit aren't equal!");
      }
      if (formikMain.isValid) {
        const obj = {
          ...(!id && { id }),
          business_unit_id: formikMain.values.business_unit_id.id || '',
          posting_date: formikMain.values.create_date || '',
          posting_time: formikMain.values.create_time || '',
          reference_number: formikMain.values.reference_number || '',
          remark: formikMain.values.remark || '',
          debit: values.totalDebit || 0,
          credit: values.totalDebit || 0,
          difference: 0,
          comment: values.comment || '',
          activity_log: '',
          items: values.rows.map((itm) => {
            return {
              account_id: itm?.account.id || '',
              debit: itm?.debit || 0,
              credit: itm?.credit || 0,
              description: itm?.description || '',
              party_type: !itm?.partyType || itm?.partyType === 'none' ? '' : itm?.partyType,
              party_id: itm?.party?.id || '',
              cost_center_id: itm?.costCenter?.id || '',
              dimension_type: !itm?.dimensionType || itm?.dimensionType === 'none' ? '' : itm?.dimensionType,
              dimension_id: itm?.dimensions?.id || '',
            };
          }),
        };

        dispatch(
          id
            ? addJournal(obj)
            : isDraft
            ? updateJournal(obj)
            : approveJournal({
                journal_entry_id: [id],
              })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (isClosePage) {
                navigate('/accounts/journal-entry/');
              }
              formik.resetForm();
              formikMain.resetForm();
              dispatch(codeGenerate()).then((data) => {
                if (data.payload.data.success) {
                  formikMain.setFieldValue('journal_number', data.payload.data.data.code);
                }

                formikMain.setFieldValue(
                  'business_unit_id',
                  (logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]) || null
                );
              });
            }
          });
      }
    },
  });

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      series: '',
      date: '',
      customer_id: '',
      company_tax_id: '',
      referring_practitioner: '',
      customer: '',
      posting_time: '',
      edit_posting_date_and_time: '',
      payment_due_date: '',
      patient: '',
      include_payment: '',
      is_return: '',
      is_rate_adjustment_entry: '',

      business_unit_id: '',
      delivery_date: '',
      customers_purchase_order: '',
      order_type: '',
      currency: '',
      price_list_id: '',
      scan_barcode: '',
      cost_center: '',
      project: '',
      set_source_warehouse: '',
      update_stock: false,

      total_taxes_and_charges: '0.00',
      is_ignore_pricing_rule: true,
      sales_taxes_and_charges_template_id: '',
      tax_category_id: '',
      incoterm_id: '',

      shipping_rule_id: '',
      apply_additional_discount_on: '',
      additional_discount_percentage: '',
      additional_discount_amount: '',

      rounded_total: '0.00',
      grand_total: '0.00',
      rounding_adjustment: '0.00',
      outstanding_amount: '0.00',
      total_advance: '0.00',
      is_cost_center_for_round_off: false,
      discount_account: '',
      is_cash_or_non_trade_discount: false,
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
            name="series"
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
          <MuiDatePicker
            name="date"
            label={t('Date')}
            inputFormat="dd-MM-yyyy"
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="patient"
            label={t('patient')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('patient') || ''}
            changehandler={(newValue) => setValue('patient', newValue)}
            control={control}
            isRequired={true}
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
            type="time"
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="customer_id"
            label={t('Vendor')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('customer_id') || ''}
            changehandler={(newValue) => setValue('customer_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiAutoComplete
            name="referring_Practitioner"
            label={t('Referring Practitioner')}
            list={[]}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option.name || ''}
            value={watch('referring_Practitioner') || ''}
            changehandler={(newValue) => setValue('referring_Practitioner', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiDatePicker
            name="payment_due_date"
            label={t('Payment Due Date')}
            inputFormat="dd-MM-yyyy"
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
          <MuiTextField
            name="company_tax_id"
            label={t('Company Tax IDs')}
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
            name="edit_posting_date_and_time"
            label={t('Edit Posting Date and Time')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="include_payment"
            label={t('Include Payment (POS)')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="is_return"
            label={t('Is Return (Credit Note)')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiCheckBox
            name="is_rate_adjustment_entry"
            label={t('Is Rate Adjustment Entry (Debit Note)')}
            control={control}
            rules={{
              required: false,
            }}
          />
          <Box>
            <Typography variant="caption">Issue a debit note with 0 qty against an existing Sales Invoice</Typography>
          </Box>
        </Grid>

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Accounting Dimensions </HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <MuiAutoComplete
                    name="cost_center"
                    label={t('Cost Center')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('cost_center') || ''}
                    changehandler={(newValue) => setValue('cost_center', newValue)}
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
              <HeadTitle sx={{ fontSize: '.9rem' }}>Currency and Price List </HeadTitle>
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
                    name="price_list_id"
                    label={t('Price List')}
                    list={[]}
                    //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
                    getOptionLabel={(option) => option.name || ''}
                    value={watch('price_list_id') || ''}
                    changehandler={(newValue) => setValue('price_list_id', newValue)}
                    control={control}
                    isRequired={true}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <MuiCheckBox
                    name="is_ignore_pricing_rule"
                    label={t('Ignore Pricing Rule')}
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
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="scan_barcode"
            label={t('Scan Barcode')}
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
            name="set_source_warehouse"
            label={t('Were House')}
            list={[]}
            getOptionLabel={(option) => option || ''}
            value={watch('set_source_warehouse') || ''}
            changehandler={(newValue) => setValue('set_source_warehouse', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <MuiCheckBox
            name="update_stock"
            label={t('Update Stock')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          <DragableTable formik={formikTable} setIsDraft={setIsDraft} />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Journal Entry')}</HeadTitle>
          </TitleWrapper>
          <JournalEntryTable
            isAdd={IdleDeadline}
            formik={formik}
            isDraft={isDraft}
            codeGenerate={codeGenerate}
            setIsDraft={setIsDraft}
            editJournalData={editJournalData}
          />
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
            name="sales_taxes_and_charges_template_id"
            label={t('Sales Taxes and Charges Template')}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            value={watch('sales_taxes_and_charges_template_id') || ''}
            changehandler={(newValue) => setValue('sales_taxes_and_charges_template_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Sales Taxes and Charges')}</HeadTitle>
          </TitleWrapper>
          <DragableTaxesAndChargeTable formik={formikTaxAndChangesTable} setIsDraft={setIsDraft} />
        </Grid>
        <Grid item xs={12} md={6}></Grid>
        <Grid item xs={12} md={6}>
          <MuiTextField
            name="total_taxes_and_charges"
            label={t('Total Taxes and Charges (SAR)')}
            isRequired={true}
            control={control}
            disabled={true}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Totals')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} pt={2}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}></Grid>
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
                name="is_cost_center_for_round_off"
                label={t('Use Company default Cost Center for Round off')}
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
            <Grid item xs={12} md={6}></Grid>

            <Grid item xs={12} md={6}>
              <MuiTextField
                name="outstanding_amount"
                disabled={true}
                label={t('Outstanding Amount (SAR)')}
                isRequired={true}
                control={control}
                changehandler={() => setIsDraft(true)}
                rules={{
                  required: true,
                }}
              />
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

                    <Grid item xs={12} sm={6}>
                      <MuiAutoComplete
                        name="discount_account"
                        label={t('Discount Account')}
                        list={['']}
                        getOptionLabel={(option) => option || ''}
                        value={watch('discount_account') || ''}
                        changehandler={(newValue) => setValue('discount_account', newValue)}
                        control={control}
                        isRequired={true}
                        rules={{
                          required: true,
                        }}
                      />
                    </Grid>
                    <Grid item xs={12} sm={6}>
                      <MuiCheckBox
                        name="is_cash_or_non_trade_discount"
                        label={t('Is Cash or Non Trade Discount')}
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
              <AccordionStyle>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                  <HeadTitle sx={{ fontSize: '.9rem' }}>Time Sheets</HeadTitle>
                </AccordionSummary>
                <AccordionDetails>
                  <TimeSheets formik={formikTimeSheetTable} setIsDraft={setIsDraft} />
                </AccordionDetails>
              </AccordionStyle>
            </Grid>
          </Grid>
        </Grid>

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            onClick={() => {
              formikTable.handleSubmit();
              formikTaxAndChangesTable.handleSubmit();
              formikTimeSheetTable.handleSubmit();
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

export default Details;
