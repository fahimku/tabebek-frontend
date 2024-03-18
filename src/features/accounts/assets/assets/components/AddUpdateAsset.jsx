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
import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import GoBack from 'src/components/ui/GoBack';
import TextSelectionQuillEditor from 'src/components/ui/TextSelectionQuillEditor';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import LogsComponent from './LogsComponent';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import MuiDatePicker from 'src/components/form/MuiDatePicker';

const AddUpdateAsset = () => {
  const [isDraft, setIsDraft] = useState(false);
  const [quillEmailContent, setQuillEmailContent] = useState('');
  const [contentString, setContentString] = useState('');

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);
  const { id } = useParams();
  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      business_unit: '',
      naming_serries: '',
      item_code: '',
      location: '',
      asset_owner: '',
      custodian: '',
      department: '',
      is_existing_asset: false,
      is_composite_asset: false,
      cost_center: '',
      purchase_receipt: '',
      purchase_invoice: '',
      purchase_date: '',
      available_for_use_date: '',
      asset_quantity: '',
      gross_purchase_amount: '',
      calculate_depreciation: false,
      opening_accumulated_depreciation: '',
      number_of_depreciations_booked: '',
      is_fully_depreciated: false,
      policy_number: '',
      insurance_start_date: '',
      insurance_end_date: '',
      insurer: '',
      insured_value: '',
      comprehensive_insurance: '',
      maintenance_required: '',
      status: '',
      booked_fixed_asset: false,
    },
  });

  const formik = useFormik({
    initialValues: {
      rows: [
        {
          branch: null,
          account: null,
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          branch: Yup.object().required('field is required'),
          account: Yup.object(),
        })
      ),
    }),
    onSubmit: (values) => {},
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
          <GoBack to={'/assets'} />
          <HeadTitle>
            {id ? t('Update Asset') : t('Add Asset')}
            <Box sx={{ ml: 1 }}>{handleStatus('New')}</Box>
          </HeadTitle>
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
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="business_unit"
              label={t('Business Unit')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="naming_serries"
              label={t('Naming Serries')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="item_code"
              label={t('Item Code')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="location"
              label={t('Location')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="asset_owner"
              label={t('Asset Owner')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="custodian"
              label={t('Custodian')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiAutoComplete
              name="department"
              label={t('Department')}
              list={[]}
              changehandler={() => setIsDraft(true)}
              getOptionLabel={(option) => option.label || ''}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12} md={6}>
            <MuiCheckBox
              name="is_existing_asset"
              label={t('Is Existing Asset')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={6}>
            <MuiCheckBox
              name="is_composite_asset"
              label={t('Is Composite Asset')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>

          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>Accounting Dimensions</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <MuiAutoComplete
                      name="cost_center"
                      label={t('Cost Center')}
                      list={[]}
                      changehandler={() => setIsDraft(true)}
                      getOptionLabel={(option) => option.label || ''}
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
                <HeadTitle sx={{ fontSize: '.9rem' }}> Purchase Details </HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiAutoComplete
                      name="purchase_details"
                      label={t('Purchase Details ')}
                      list={[]}
                      changehandler={() => setIsDraft(true)}
                      getOptionLabel={(option) => option.label || ''}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiAutoComplete
                      name="purchase_invoice"
                      label={t('Purchase Invoice ')}
                      list={[]}
                      changehandler={() => setIsDraft(true)}
                      getOptionLabel={(option) => option.label || ''}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiDatePicker
                      name="purchase_date"
                      label={t('Purchase Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiDatePicker
                      name="available_for_use_date"
                      label={t('Available-for-use Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="gross_purchase_amount"
                      label={t('Gross Purchase Amount')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="asset_quantity"
                      label={t('Asset Quantity')}
                      control={control}
                      disabled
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
                <HeadTitle sx={{ fontSize: '.9rem' }}> Depreciation </HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="opening_accumulated_depreciation"
                      label={t('Opening Accumulated Depreciation')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="number_of_depreciations_booked"
                      label={t('Number of Depreciations Booked')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <MuiCheckBox
                      name="is_fully_depreciated"
                      label={t('Is Fully Depreciated')}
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
                <HeadTitle sx={{ fontSize: '.9rem' }}> Insurance details </HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="policy_number"
                      label={t('Policy number')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="insurer"
                      label={t('Insurer')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="insured_value"
                      label={t('Insured value')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiDatePicker
                      name="insurance_start_date"
                      label={t('Insurance Start Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiDatePicker
                      name="insurance_end_date"
                      label={t('Insurance End Date')}
                      inputFormat="dd-MM-yyyy"
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="comprehensive_insurance"
                      label={t('Comprehensive Insurance')}
                      control={control}
                      disabled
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
                <HeadTitle sx={{ fontSize: '.9rem' }}> Maintenance </HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} md={6}>
                    <MuiCheckBox
                      name="is_existing_asset"
                      label={t('Is Existing Asset')}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    />
                    <Box>
                      <Typography variant="caption">
                        Check if Asset requires Preventive Maintenance or Calibration
                      </Typography>
                    </Box>
                  </Grid>
                </Grid>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle sx={{ fontSize: '.9rem' }}> Other Details </HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <Grid container spacing={2}>
                  <Grid item xs={12} sm={6}>
                    <MuiTextField
                      name="status"
                      label={t('Status')}
                      control={control}
                      disabled
                      rules={{
                        required: false,
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} md={6}>
                    <MuiCheckBox
                      name="booked_fixed_asset"
                      label={t('Booked Fixed Asset')}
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

          <Grid item xs={12} textAlign="right">
            <Button
              type="submit"
              onClick={() => formik.handleSubmit()}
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

export default AddUpdateAsset;
