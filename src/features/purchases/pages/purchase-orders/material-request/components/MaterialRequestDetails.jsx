import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Button, Grid } from '@mui/material';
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
import LogsComponent from 'src/features/accounts/pages/journal-entry/pages/LogsComponent';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const MaterialRequestDetails = () => {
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
          uom: null,
          target_warehouse: null,
          required_by: '',
          quantity: '',
          rate: '',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          code: Yup.object().required('field is required'),
          target_warehouse: Yup.object().required('field is required'),
          uom: Yup.object().required('field is required'),
          required_by: Yup.string().required('field is required'),
          rate: Yup.string().required('field is required'),
          quantity: Yup.number()
            .typeError('number must be a number')
            .positive('number must be positive')
            .required('field is required'),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  const { handleSubmit, control, setValue, watch } = useForm({
    defaultValues: {
      code: 'code',
      transaction_date: '',
      purpose: '',
      required_by: '',
      business_unit_id: '',
      scan_barcode: '',
      set_target_warehouse: '',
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
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Material Request Details')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="code"
            label={t('code')}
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
            name="transaction_date"
            label={t('Transaction Date')}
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
            name="purpose"
            label={t('Purpose')}
            list={['purchase', 'Material Transfer', 'Material Issue', 'Manufacture', 'Customer Provided']}
            //   isOptionEqualToValue={(option, value) => option?.id === value?.id}
            getOptionLabel={(option) => option || ''}
            value={watch('purpose') || ''}
            changehandler={(newValue) => setValue('purpose', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiDatePicker
            name="required_by"
            label={t('Required By')}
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

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>

        <Grid item xs={6} md={3}>
          <MuiTextField
            name="scan_barcode"
            label={t('Scan Barcode')}
            isRequired={true}
            control={control}
            changehandler={() => setIsDraft(true)}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={6} md={3}>
          <MuiTextField
            name="set_target_warehouse"
            label={t('Set Target Warehouse')}
            isRequired={true}
            changehandler={() => setIsDraft(true)}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <DragableTable formik={formikTable} setIsDraft={setIsDraft} />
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
                // disabled={viewOnly}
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

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            onClick={() => {
              formikTable.handleSubmit();
            }}
            sx={{ textTransform: 'capitalize' }}
            variant="contained"
          >
            {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default MaterialRequestDetails;
