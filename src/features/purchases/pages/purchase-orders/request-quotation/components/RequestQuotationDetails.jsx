import React, { useEffect, useRef, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Button, Checkbox, Grid, Stack, Typography } from '@mui/material';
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
import DragableSuppliersTable from './DragableSuppliersTable';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import LogsComponent from './LogsComponent';
import { useSelector } from 'react-redux';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import { Add } from '@mui/icons-material';
import SupliersTable from './SupliersTable';
import AddSupliersItem from './AddSupliersItem';
import AddProductMaterialRequest from './AddProductMaterialRequest';
import ProductMaterialTable from './ProductMaterialTable';
import { getDateFormate } from 'src/constants/helper';
import moment from 'moment';

// import { AddVendors, GetSingleVendor, UpdateVendors } from '../config/VendorApi';

const RequestQuotationDetails = () => {


  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);

  const { suppliersAdded } = useSelector(state => state.RequestQuotationSlice)


  console.log(suppliersAdded);

  const [isDraft, setIsDraft] = useState(false);

  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(true);

  const [openSuppliesModal, setOpenSuppliesModal] = useState(false);
  const [openProductMaterialModal, setOpenProductMaterialModal] = useState(false);

  const { id } = useParams();

  const formikTable = useFormik({
    initialValues: {
      rows: [
        {
          code: null,
          uom: null,
          target_warehouse: null,
          required_by: new Date(),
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
  const formikSuppliersTable = useFormik({
    initialValues: {
      rows: [
        {
          supplier: null,
          contact: null,
          email: null,
          is_send_email: false,
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          supplier: Yup.object().required('field is required'),
          contact: Yup.object().required('field is required'),
          email: Yup.object().required('field is required'),
          is_send_email: Yup.boolean(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });

  const { handleSubmit, control, setValue, watch, register } = useForm({
    defaultValues: {
      code: 'code',
      date: '',
      required_by: '',
      business_unit_id: '',
      set_target_warehouse: '',
      email_template_id: '',
      send_document_print: '',
      is_attached_files: '',
      terms_and_conditions: '',
      printing_head: '',
      latter_head: '',
      terms: '',
      incoterm: '',
      comment: '',
      vendors: [
        {
          vendor_id:""
        }
      ],
      items: [
        {
          id: "",
          product_id: "",
          materail_reques_id: "",
          reference_section: "",
          required_by: "",
          qunatity: "",
          target_warehouse_id: "",
          unit_of_measure_id: "",
          price:""
        }
      ]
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
    // if (!formikTable.isValid) {
    //   return;
    // }
    const obj = {
      id,
      body: {
        id: id || "",
        create_date: getDateFormate(new Date()),
        create_time: getDateFormate(new Date()),
        request_date: watch("date"),
        business_unit_id: watch("business_unit_id")?.id,
        required_by: watch("required_by"),
        vendors: watch("vendors"),   
        items: watch("items").map((item, index) => ({
          id: "",
          product_id: 47,
          materail_request_id: "",
          materail_request_item_id: "",
          reference_section: "Product",
          required_by: moment(watch(`items[${index}].required_by`)).format('DD-MM-YYYY') || '',
          quantity: item.qunatity || "",
          target_warehouse_id: watch(`items[${index}].target_warehouse_id`, item.target_warehouse_id?.id),
          unit_of_measure_id: watch(`items[${index}].unit_of_measure_id`, item.unit_of_measure_id?.id),
          price:item.price || ""
        }))
      },
    };
    console.log(obj.body);
    return;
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
          <MuiAutoComplete
            name="business_unit_id"
            label={t('Branch')}
            list={logedinBusinessunitList}
            isOptionEqualToValue={(option, value) => option?.id === value?.id}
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
          <CustomDatePicker
            name="date"
            label={t('Date')}
            control={control}
            selected={watch("date")}
            onChange={newValue => setValue("date", newValue)}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        
        <Grid item xs={6} md={3}>
          <CustomDatePicker
            name="required_by"
            label={t('Required By')}
            selected={watch("required_by")}
            onChange={newValue => setValue("required_by",newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Suppliers')}</HeadTitle>
          </TitleWrapper>

          <SupliersTable setValue={setValue} tableData={suppliersAdded} />
          {/* <DragableSuppliersTable formik={formikSuppliersTable} setIsDraft={setIsDraft} /> */}
          <Button onClick={()=>setOpenSuppliesModal(true)} size="small" sx={{mt:1}} variant="outlined" startIcon={<Add />} >
            Add Row
          </Button>
        </Grid>

        {/* <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Email Details')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={6}>
          <MuiAutoComplete
            name="email_template_id"
            label={t('Email Template')}
            list={[]}
            getOptionLabel={(option) => option.name || ''}
            value={watch('email_template_id') || ''}
            changehandler={(newValue) => setValue('email_template_id', newValue)}
            control={control}
            isRequired={true}
            rules={{
              required: true,
            }}
          />
        </Grid> */}
        {/* <Grid item xs={12} md={6}>
          <Grid container>
            <Grid item xs={12}>
              <MuiCheckBox
                name="is_attached_files"
                label={t('Send Attached Files')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="caption">
                If enabled, all files attached to this document will be attached to each email
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <MuiCheckBox
                name="send_document_print"
                label={t('Send Document Print')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <Typography variant="caption">
                If enabled, a print of this document will be attached to each email
              </Typography>
            </Grid>
          </Grid>
        </Grid> */}

        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
          {/* <DragableTable formik={formikTable} setIsDraft={setIsDraft} /> */}
          <ProductMaterialTable setValue={setValue} register={register} control={control} watch={watch} />
            
            <Button size="small" variant='outlined' sx={{ mt: 1 }} startIcon={<Add />} onClick={() => {
              setOpenProductMaterialModal(true)
            }}>
              Add New
          </Button>
        </Grid>
          <AddProductMaterialRequest open={openProductMaterialModal} close={() => setOpenProductMaterialModal(false)} title={"Add Items"} />

        {/* <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle sx={{ fontSize: '.9rem' }}>Terms and Conditions </HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <MuiTextField
                    name="incoterm"
                    label={t('Incoterm')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <MuiTextField
                    name="terms"
                    label={t('Terms')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12}>
                  <MuiTextField
                    name="terms_and_conditions"
                    label={t('Terms and Conditions')}
                    multiline
                    rows={3}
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
              <HeadTitle sx={{ fontSize: '.9rem' }}>Printing Settings</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <MuiTextField
                    name="print_heading"
                    label={t('Print Heading')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <MuiTextField
                    name="letter_head"
                    label={t('Letter Head')}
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
        </Grid> */}

        <Grid item xs={12} textAlign="right">
          <Button
            type="submit"
            onClick={() => {
              formikTable.handleSubmit();
              formikSuppliersTable.handleSubmit();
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
      <AddSupliersItem open={openSuppliesModal} close={() => setOpenSuppliesModal(false)} title="Suppliers" />
      
      
    </>
  );
};

export default RequestQuotationDetails;
