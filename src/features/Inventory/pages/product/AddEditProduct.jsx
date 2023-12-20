import React, { useEffect, useState, useCallback } from 'react';
import { useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDropzone } from 'react-dropzone';
import Autocomplete from '@mui/material/Autocomplete';
import RefreshIcon from '@mui/icons-material/Refresh';
import DeleteIcon from '@mui/icons-material/Delete';

import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  Box,
  Button,
  Grid,
  Typography,
  TextField,
  IconButton,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  categoriesList,
  addInventoryCategory,
  updateInventoryCategory,
  unitTypesList,
  businessUnitTaxList,
} from './configs/ProductCategoryApi';
import { editSingleCategory } from './configs/ProductCategorySlice';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { logoDiv } from 'src/features/comapny-profile/profile.style';
import BarCode from '../products/components/utils/BarCode';
import DragableTable from './Components/DragableTable';
import SellAndBuyProductComponent from './Components/SellAndBuyProductComponent';
import { randomFixedInteger } from 'src/constants/helper';
import i18n from 'src/i18n/i18n';

const AddEditProduct = ({ setShow, show, mode, fetchList, setMode }) => {
  const { id } = useParams();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [parentCatList, setParentCatList] = useState([]);
  const [barCodeValue, setBarCodeValue] = useState(null);
  const {
    inventoryCategories,
    inventoryUnitTypes,
    inventoryBusinessUnitTax,
    editSingleCategory: singleCategory,
  } = useSelector((s) => s.InventoryProductsSlice);

  const initialValues = {
    product_sky: '',
    product_name: '',
    product_other_name: '',
    generic_name: '',
    sfda_code: '',
    product_category: null,
    unit_type: null,
    valuation_method: '',
    tax: null,
    description: '',
    product_logo: [],
    buying_price: '',
    is_buying_product: false,
    selling_price: '',
    selling_account: null,
    buying_account: null,
    is_selling_product: false,
    selling_price_include_VAT: false,
    buying_price_include_VAT: false,
    POS_product: false,
  };

  const validationSchema = Yup.object({
    product_sky: Yup.string().required('Product SKU is required'),
    product_name: Yup.string().required('Product Name is required'),
    product_other_name: Yup.string().required('Product Other Name Name is required'),
    generic_name: Yup.string().required('Generic Name is required'),
    sfda_code: Yup.string().required('SFDA Code is required'),
    product_category: Yup.object().required('Product Category is required'),
    unit_type: Yup.object().required('Unit Type is required'),
    valuation_method: Yup.string().required('Valuation Method is required'),
    tax: Yup.object().nullable().required('Tax is required'),
    selling_account: Yup.object().nullable().required('selling_account is required'),
    buying_account: Yup.object().nullable().required('buying_account is required'),
    buying_price: Yup.string().required('field is required'),
    product_logo: Yup.array().of(Yup.mixed()),
    is_buying_product: Yup.boolean(),
    selling_price: Yup.string().required('field is required'),
    is_selling_product: Yup.boolean(),
    selling_price_include_VAT: Yup.boolean(),
    buying_price_include_VAT: Yup.boolean(),
    POS_product: Yup.boolean(),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: (values) => {
      if (values.parent_id) values.parent_id = values.parent_id.id;
      dispatch(
        mode === 'Add' ? addInventoryCategory(values) : updateInventoryCategory({ id: singleCategory?.id, ...values })
      )
        .unwrap()
        .then(({ data: { success } }) => {
          if (success) {
            mode === 'Add' && fetchList();
            setShow(!show);
            formik.resetForm();
          }
        });
    },
  });

  const validationSchemaTable = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        unit_of: Yup.object().required('Unit Of is required'),
        of_unit: Yup.string(),
        barcode: Yup.string().required('Barcode Of is required'),
        unit_purchase_price: Yup.string().required('unit purchase price is required'),
        selling_price_includes_vat: Yup.string().required('selling purchase price is required'),
        number: Yup.number().typeError('number must be a number').positive('number must be positive'),
        purchase_price_includes_vat: Yup.boolean(),
        selling_price_includes_vat: Yup.boolean(),
      })
    ),
  });

  const formikTable = useFormik({
    initialValues: {
      rows: [
        {
          unit_purchase_price: '',
          number: '',
          unit_selling_price: '',
          of_unit: null,
          unit_of: null,
          barcode: '',
          purchase_price_includes_vat: false,
          selling_price_includes_vat: false,
        },
        {
          unit_purchase_price: '',
          unit_selling_price: '',
          number: '',
          of_unit: null,
          unit_of: null,
          barcode: '',
          purchase_price_includes_vat: false,
          selling_price_includes_vat: false,
        },
      ],
    },
    validationSchema: validationSchemaTable,
    onSubmit: (values) => {
      if (Number(values.totalCredit) !== Number(values.totalDebit)) {
        return toast.warning("Credit and Debit aren't equal!");
      }
      // if (formikMain.isValid) {
      //   const obj = {
      //     ...(!isAdd && { id }),
      //     business_unit_id: formikMain.values.business_unit_id.id || '',
      //     posting_date: formikMain.values.create_date || '',
      //     posting_time: formikMain.values.create_time || '',
      //     reference_number: formikMain.values.reference_number || '',
      //     remark: formikMain.values.remark || '',
      //     debit: values.totalDebit || 0,
      //     credit: values.totalDebit || 0,
      //     difference: 0,
      //     comment: values.comment || '',
      //     activity_log: '',
      //     items: values.rows.map((itm) => {
      //       return {
      //         account_id: itm?.account.id || '',
      //         debit: itm?.debit || 0,
      //         credit: itm?.credit || 0,
      //         description: itm?.description || '',
      //         party_type: !itm?.partyType || itm?.partyType === 'none' ? '' : itm?.partyType,
      //         party_id: itm?.party?.id || '',
      //         cost_center_id: itm?.costCenter?.id || '',
      //         dimension_type: !itm?.dimensionType || itm?.dimensionType === 'none' ? '' : itm?.dimensionType,
      //         dimension_id: itm?.dimensions?.id || '',
      //       };
      //     }),
      //   };

      //   // dispatch(
      //   //   isAdd
      //   //     ? addJournal(obj)
      //   //     : isDraft
      //   //     ? updateJourna(obj)
      //   //     : approveJournal({
      //   //         journal_entry_id: [id],
      //   //       })
      //   // )
      //   //   .unwrap()
      //   //   .then(({ data }) => {
      //   //     if (data?.success) {
      //   //       if (isClosePage) {
      //   //         navigate('/accounts/journal-entry/');
      //   //       }
      //   //       formik.resetForm();
      //   //       formikMain.resetForm();
      //   //       dispatch(codeGenerate()).then((data) => {
      //   //         if (data.payload.data.success) {
      //   //           formikMain.setFieldValue('journal_number', data.payload.data.data.code);
      //   //         }

      //   //         formikMain.setFieldValue(
      //   //           'business_unit_id',
      //   //           (logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]) || null
      //   //         );
      //   //       });
      //   //     }
      //   //   });
      // }
    },
  });

  const onDrop = useCallback(
    (acceptedFiles) => {
      // Handle the dropped files
      const files = acceptedFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

      formik.setFieldValue('product_logo', [...formik.values.product_logo, ...files]);
    },
    [formik]
  );
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: 'image/*',
  });

  const productCategories = [
    { id: 1, name: 'Category 1' },
    { id: 2, name: 'Category 2' },
    // Add more categories as needed
  ];

  const unitTypes = [
    { id: 1, name: 'Unit Type 1' },
    { id: 2, name: 'Unit Type 2' },
    // Add more unit types as needed
  ];

  const taxes = [
    { id: 1, name: 'Tax 1' },
    { id: 2, name: 'Tax 2' },
    // Add more taxes as needed
  ];

  useEffect(() => {
    if (mode === 'Add') {
      dispatch(inventoryGenerateCode())
        .unwrap()
        .then(({ data }) => {
          if (data.success) {
            formik.setFieldValue('code', data.data.code || '0');
          }
        });
    }

    if (show) {
      dispatch(getInventoryParentCategories())
        .unwrap()
        .then(({ data: { data, success } }) => {
          if (success) {
            setParentCatList(data);
          }
        });
    }
  }, [show]);

  useEffect(() => {
    dispatch(categoriesList());
    dispatch(unitTypesList());
    dispatch(businessUnitTaxList());
  }, []);

  useEffect(() => {
    if (mode === 'Edit') {
      formik.setFieldValue('parent_id', singleCategory?.parent_category_information || null);
      formik.setFieldValue('code', singleCategory?.code || '0');
      formik.setFieldValue('name', singleCategory?.name || '');
      formik.setFieldValue('other_name', singleCategory?.other_name || '');
      formik.setFieldValue('description', singleCategory?.description || '');
      formik.setFieldValue('other_description', singleCategory?.other_description || '');
    }
  }, [singleCategory]);

  const removeImage = (indexToRemove) => {
    const updatedImages = formik.values.product_logo.filter((_, index) => index !== indexToRemove);
    formik.setFieldValue('product_logo', updatedImages);
  };

  const removeAllImages = () => {
    formik.setFieldValue('product_logo', []);
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item md={8} xs={12} spacing={2}>
              <Grid item xs={12} pb={2}>
                <TitleWrapper>
                  <HeadTitle>
                    <GoBack to="/products" />
                    {id ? t('update product') : t('add product')}
                  </HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="product_sky"
                    name="product_sky"
                    label="Product SKU"
                    value={formik.values.product_sky}
                    onChange={formik.handleChange}
                    error={formik.touched.product_sky && Boolean(formik.errors.product_sky)}
                    InputProps={{
                      endAdornment: (
                        <RefreshIcon
                          onClick={() => {
                            formik.setFieldValue('product_sky', randomFixedInteger(12));
                          }}
                        />
                      ),
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="product_name"
                    name="product_name"
                    label="Product Name"
                    value={formik.values.product_name}
                    onChange={formik.handleChange}
                    error={formik.touched.product_name && Boolean(formik.errors.product_name)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="product_other_name"
                    name="product_other_name"
                    label="Product Other Name"
                    value={formik.values.product_other_name}
                    onChange={formik.handleChange}
                    error={formik.touched.product_other_name && Boolean(formik.errors.product_other_name)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="generic_name"
                    name="generic_name"
                    label="Generic Name"
                    value={formik.values.generic_name}
                    onChange={formik.handleChange}
                    error={formik.touched.generic_name && Boolean(formik.errors.generic_name)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="sfda_code"
                    name="sfda_code"
                    label="SFDA Code"
                    value={formik.values.sfda_code}
                    onChange={formik.handleChange}
                    error={formik.touched.sfda_code && Boolean(formik.errors.sfda_code)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Autocomplete
                    id="product_category"
                    name="product_category"
                    options={inventoryCategories}
                    getOptionLabel={(option) =>
                      `${option.code} - ${i18n.dir() === 'ltr' ? option.name : option.other_name}`
                    }
                    onChange={(event, newValue) => formik.setFieldValue('product_category', newValue)}
                    value={formik.values.product_category}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Product Category"
                        error={formik.touched.product_category && Boolean(formik.errors.product_category)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Autocomplete
                    id="unit_type"
                    name="unit_type"
                    options={inventoryUnitTypes}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`}
                    onChange={(event, newValue) => formik.setFieldValue('unit_type', newValue)}
                    value={formik.values.unit_type}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Unit Type"
                        error={formik.touched.unit_type && Boolean(formik.errors.unit_type)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="valuation_method"
                    name="valuation_method"
                    label="Valuation Method"
                    value={formik.values.valuation_method}
                    onChange={formik.handleChange}
                    error={formik.touched.valuation_method && Boolean(formik.errors.valuation_method)}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <Autocomplete
                    id="tax"
                    name="tax"
                    options={inventoryBusinessUnitTax}
                    getOptionLabel={(option) => `${option.precentage} - ${option.description}`}
                    onChange={(event, newValue) => formik.setFieldValue('tax', newValue)}
                    value={formik.values.tax}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Taxes"
                        error={formik.touched.tax && Boolean(formik.errors.tax)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    multiline
                    rows={3}
                    id="description"
                    name="description"
                    label="Description"
                    value={formik.values.description}
                    onChange={formik.handleChange}
                    error={formik.touched.description && Boolean(formik.errors.description)}
                  />
                </Grid>
              </Grid>
            </Grid>
            <Grid item md={4} xs={12} spacing={2}>
              <Grid item xs={12} pb={0}>
                <BarCode barCodeValue={barCodeValue} setBarCodeValue={setBarCodeValue} />
              </Grid>
            </Grid>

            <Grid item xs={12}>
              <DragableTable formik={formikTable} unitType={formik.values.unit_type} />
            </Grid>
            <Grid item xs={12}>
              <SellAndBuyProductComponent {...{ formik }} />
            </Grid>
            <Grid item xs={12}>
              <Accordion>
                <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                  <Typography component="p">Files and Attachments</Typography>
                </AccordionSummary>
                <AccordionDetails>
                  <Grid item xs={12} pb={0}>
                    <TitleWrapper>
                      <HeadTitle>{t('Product Image')}</HeadTitle>
                    </TitleWrapper>
                  </Grid>
                  <Box sx={{ borderRadius: '0', width: '100%' }}>
                    <div
                      {...getRootProps()}
                      style={{ height: '100%', cursor: 'pointer', display: 'flex', flexDirection: 'column' }}
                    >
                      <Box
                        width={'100%'}
                        bgcolor={'rgba(79, 182, 187, 0.08)'}
                        borderRadius={'0.5rem'}
                        outline={'0.0625rem dashed'}
                        outlineColor={(theme) => theme.palette.primary.main}
                        p={2}
                      >
                        <Typography textAlign={'center'} fontSize={'1.1rem'}>
                          {' '}
                          Drop or Select file
                        </Typography>
                        <Typography textAlign={'center'} fontSize={'1rem'} pt={1}>
                          {' '}
                          Drop file here or click to{' '}
                          <Typography
                            component={'span'}
                            sx={{ textDecoration: 'underline', color: (theme) => theme.palette.primary.main }}
                          >
                            {' '}
                            browse{' '}
                          </Typography>{' '}
                          throw your machine
                        </Typography>
                        <input {...getInputProps()} />
                      </Box>
                    </div>
                    <Box mt={2} display={'flex'} flexWrap={'nowrap'}>
                      {formik?.values?.product_logo.length > 0 &&
                        formik?.values?.product_logo?.map((logo, index) => (
                          <Box
                            key={index}
                            sx={{
                              width: '7rem',
                              height: '7rem',
                              borderRadius: '.5rem',
                              overflow: 'hidden',
                              display: 'flex',
                              bgcolor: 'rgba(79, 182, 187, 0.08)',
                              border: '0.0625rem solid',
                              position: 'relative',
                              borderColor: (theme) => theme.palette.primary.main,
                              marginRight: '1rem', // Add margin between logos
                            }}
                          >
                            <Avatar
                              src={logo.preview}
                              sx={{
                                m: 'auto',
                                borderRadius: '0',
                                width: '100%',
                                height: 'auto',
                              }}
                            />
                            <IconButton
                              sx={{
                                position: 'absolute',
                                top: '0.2rem',
                                right: '0.2rem',
                                color: 'red',
                              }}
                              onClick={() => removeImage(index)}
                            >
                              <DeleteIcon />
                            </IconButton>
                          </Box>
                        ))}
                    </Box>
                    {formik?.values?.product_logo.length > 0 && (
                      <Button variant="outlined" color="secondary" sx={{ mt: 2 }} onClick={removeAllImages}>
                        Remove All
                      </Button>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>
            </Grid>

            <Grid item xs={12} pt={2}>
              <Button type="submit" variant="contained" color="primary">
                Submit
              </Button>
            </Grid>
          </Grid>
        </form>
      </Box>
    </>
  );
};

export default AddEditProduct;
