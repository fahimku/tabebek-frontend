import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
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
  FormControlLabel,
  Checkbox,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  categoriesList,
  addProduct,
  updateInventoryCategory,
  unitTypesList,
  businessUnitTaxList,
  viewProduct,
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

const AddEditProduct = ({ show, mode }) => {
  const { id: productID } = useParams();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [parentCatList, setParentCatList] = useState([]);
  const [barCodeValue, setBarCodeValue] = useState(null);
  const [isRedirect, setIsRedirect] = useState(false);

  const {
    inventoryCategories,
    inventoryUnitTypes,
    inventoryBusinessUnitTax,
    editSingleCategory: singleCategory,
  } = useSelector((s) => s.InventoryProductsSlice);
  const navigate = useNavigate();

  console.log(singleCategory)

  const initialValues = {
    product_sku: '',
    product_name: '',
    product_other_name: '',
    generic_name: '',
    sfda_code: '',
    product_category: null,
    unit_type: null,
    valuation_method: '',
    tax: null,
    description: '',
    product_logos: [],
    buying_price: '',
    is_buying_product: false,
    selling_price: '',
    selling_account: null,
    cogs_account: null,
    buying_account: null,
    is_selling_product: false,
    selling_price_include_VAT: false,
    buying_price_include_VAT: false,
    POS_product: false,
    inventory_item: false,
    mininum_item_level: '',
    mininum_order_level: '',
    product_type: 'Product',
  };

  const validationSchema = Yup.object({
    product_sku: Yup.string().required('Product SKU is required'),
    product_name: Yup.string().required('Product Name is required'),
    product_other_name: Yup.string().required('Product Other Name Name is required'),
    generic_name: Yup.string().required('Generic Name is required'),
    sfda_code: Yup.string().required('SFDA Code is required'),
    product_category: Yup.object().required('Product Category is required'),
    unit_type: Yup.object().required('Unit Type is required'),
    valuation_method: Yup.string().required('Valuation Method is required'),
    tax: Yup.object().nullable().required('Tax is required'),
    selling_account: Yup.object().nullable(),
    cogs_account: Yup.object().nullable(),
    buying_account: Yup.object().nullable(),
    buying_price: Yup.string().test({
      test: function (value) {
        // 'this' refers to the Yup context
        const isBuyingProduct = this.parent.is_buying_product;

        // If is_buying_product is true, buying_price must be provided
        return isBuyingProduct ? !!value : true;
      },
      message: 'Buying Price is required when buying product',
    }),
    product_logos: Yup.array().of(Yup.mixed()),
    is_buying_product: Yup.boolean(),
    is_selling_product: Yup.boolean(),
    selling_price: Yup.string().test({
      test: function (value) {
        // 'this' refers to the Yup context
        const isSellingProduct = this.parent.is_selling_product;

        // If is_selling_product is true, selling_price must be provided
        return isSellingProduct ? !!value : true;
      },
      message: 'Selling Price is required when selling product',
    }),
    selling_price_include_VAT: Yup.boolean(),
    buying_price_include_VAT: Yup.boolean(),
    POS_product: Yup.boolean(),
    inventory_item: Yup.boolean(),
    product_type: Yup.string(),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      if (formikTable.isValid) {
        const convertFilesToBase64 = async (filesWithUrl) => {
          try {
            const base64Promises = filesWithUrl.map(async (fileObject) => {
              const base64String = await new Promise((resolve) => {
                const reader = new FileReader();
                reader.onloadend = () => resolve(reader.result.split(',')[1]);
                reader.readAsDataURL(fileObject.file);
              });
              return base64String;
            });

            return await Promise.all(base64Promises);

            // If you need to do something with the base64Strings array, you can do it here
          } catch (error) {
            console.error('Error converting files to base64:', error);
          }
        };

        let barcodeBase64 = '';
        let svg = document.getElementById('barcodeId')?.children[0].outerHTML;
        convertSvgToBase64(svg, (base64String) => {
          console.log('heolo', base64String);
        });

        const obj = {
          barcode: barCodeValue,
          product_sku: values?.product_sku,
          product_name: values?.product_name,
          other_name: values?.product_other_name,
          generic_name: values?.generic_name,
          sfda_code: values?.sfda_code,
          category_id: values?.product_category?.id,
          unit_type_id: values?.unit_type?.id,
          valuation_method: values?.valuation_method,
          tax_id: values?.tax?.id,
          mininum_item_level: values?.mininum_item_level,
          mininum_order_level: values?.mininum_order_level,
          inventory_item: values?.inventory_item,
          selling_product: values?.is_selling_product,
          selling_price: values?.selling_price,
          seles_account: values?.selling_account?.value || '',
          purchase_account: values?.inventory_item
            ? !values?.buying_account
              ? ''
              : values?.buying_account?.value?.value
            : '',
          // cogs_account: !values.inventory_item ? values?.cogs_account.value?.value : '',
          cogs_account: '',
          buying_product: values?.is_buying_product,
          buying_price: values?.buying_price,
          buying_include_vat: values?.buying_price_include_VAT,
          selling_include_vat: values?.selling_price_include_VAT,
          product_type: values?.product_type, //'Product', 'Consumable', 'Finish Product'
          description: values?.description,
          pos_product: values?.POS_product,
          status: productID ? 'Draft' : 'Draft',
          // product_image: await convertFilesToBase64(values.product_logos),
          product_image: '',
          barcode_image: barcodeBase64,
          product_variation: formikTable.values.rows.map(
            ({
              unit_purchase_price,
              number,
              unit_selling_price,
              of_unit,
              unit_of,
              barcode,
              purchase_price_includes_vat,
              selling_price_includes_vat,
              id,
            }) => {
              return {
                id: id || '',
                unit_of_id: of_unit?.id || '',
                number,
                of_unit_id: values?.unit_type?.id,
                unit_purchase_price,
                purchase_price_include_vat: purchase_price_includes_vat,
                unit_selling_price,
                selling_price_include_vat: selling_price_includes_vat,
                barcode,
              };
            }
          ),
          product_recipe: [],
        };

        console.log('obj --', obj);

        dispatch(!productID ? addProduct(obj) : updateInventoryCategory({ id: singleCategory?.id, ...values }))
          .unwrap()
          .then(({ data: { success } }) => {
            if (success) {
              if (isRedirect) {
                return navigate('/services/products');
              }
              formik.resetForm();
              formikTable.resetForm();
              setBarCodeValue(randomFixedInteger(16));
            }
          });
      }
    },
  });

  const fileToBase64 = (file) => {
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(reader.result.split(',')[1]);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };
  const validationSchemaTable = Yup.object({
    rows: Yup.array().of(
      Yup.object().shape({
        unit_of: Yup.object().required('field is required'),
        of_unit: Yup.object().nullable(),
        barcode: Yup.string().required('field is required'),
        unit_purchase_price: Yup.string().required('field is required'),
        unit_selling_price: Yup.string().required('field is required'),
        selling_price_includes_vat: Yup.string().required('field is required'),
        number: Yup.number()
          .typeError('number must be a number')
          .positive('number must be positive')
          .required('field is required'),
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
      ],
    },
    validationSchema: validationSchemaTable,
    onSubmit: (values) => {},
  });

  const onDrop = useCallback(
    (acceptedFiles) => {
      // Handle the dropped files
      const files = acceptedFiles.map((file) => ({
        file,
        preview: URL.createObjectURL(file),
      }));

      formik.setFieldValue('product_logos', [...formik.values.product_logos, ...files]);
    },
    [formik]
  );
  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: 'image/*',
  });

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
    if (productID) {
      dispatch(viewProduct(productID));
    }
  }, []);

  useEffect(() => {
    if (productID) {
      formik.setFieldValue('parent_id', singleCategory?.parent_category_information || null);
      formik.setFieldValue('code', singleCategory?.code || '0');
      formik.setFieldValue('name', singleCategory?.name || '');
      formik.setFieldValue('other_name', singleCategory?.other_name || '');
      formik.setFieldValue('description', singleCategory?.description || '');
      formik.setFieldValue('other_description', singleCategory?.other_description || '');
    }
  }, [singleCategory]);

  const removeImage = (indexToRemove) => {
    const updatedImages = formik.values.product_logos.filter((_, index) => index !== indexToRemove);
    formik.setFieldValue('product_logos', updatedImages);
  };

  const removeAllImages = () => {
    formik.setFieldValue('product_logos', []);
  };

  console.log('formik -->', formik, formikTable);

  function convertSvgToBase64(svgString, callback) {
    // Create a Blob from the SVG string
    const blob = new Blob([svgString], { type: 'image/svg+xml' });

    // Read the Blob as Data URL
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof callback === 'function') {
        callback(reader.result);
      }
    };
    reader.readAsDataURL(blob);
  }

  return (
    <>
      <Box sx={boxWrapper}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item md={8} xs={12} spacing={2}>
              <Grid item xs={12} pb={2}>
                <TitleWrapper>
                  <HeadTitle>
                    <GoBack to="/services/products" />
                    {productID ? 'update product' : 'add product'}
                  </HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                  <FormControl fullWidth variant="outlined">
                    <InputLabel htmlFor="product_type">Product Type</InputLabel>
                    <Select
                      InputLabelProps={{ shrink: true }}
                      id="product_type"
                      name="product_type"
                      size="small"
                      label="Product Type"
                      value={formik.values.product_type}
                      onChange={formik.handleChange}
                      onBlur={formik.handleBlur}
                      error={formik.touched.product_type && Boolean(formik.errors.product_type)}
                    >
                      <MenuItem value="Product">Product</MenuItem>
                      <MenuItem value="Consumable">Consumable</MenuItem>
                      <MenuItem value="Finish Product">Finish Product</MenuItem>
                    </Select>
                  </FormControl>
                </Grid>
                <Grid item xs={12} md={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="product_sku"
                    name="product_sku"
                    label="Product SKU"
                    value={formik.values.product_sku}
                    onChange={formik.handleChange}
                    error={formik.touched.product_sku && Boolean(formik.errors.product_sku)}
                    InputProps={{
                      endAdornment: (
                        <RefreshIcon
                          onClick={() => {
                            formik.setFieldValue('product_sku', randomFixedInteger(12));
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
                        placeholder="chose"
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
                    onChange={(event, newValue) => {
                      formik.setFieldValue('unit_type', newValue);
                      formikTable.setFieldValue(
                        'rows',
                        formikTable.values.rows &&
                          formikTable.values.rows?.length > 0 &&
                          formikTable.values.rows.map((row) => {
                            row.of_unit = newValue;
                            row.unit_of = null;
                            return row;
                          })
                      );
                    }}
                    value={formik.values.unit_type}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="chose"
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
                  <Autocomplete
                    id="tax"
                    name="tax"
                    options={['FIFO', 'Average', 'LIFO']}
                    getOptionLabel={(option) => option}
                    onChange={(event, newValue) => formik.setFieldValue('valuation_method', newValue)}
                    value={formik.values.valuation_method}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="chose"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Valuation Method"
                        error={formik.touched.valuation_method && Boolean(formik.errors.valuation_method)}
                      />
                    )}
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
                        placeholder="chose"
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
                <Grid item xs={12} sm={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="mininum_item_level"
                    name="mininum_item_level"
                    label="Minimum Item Level"
                    value={formik.values.mininum_item_level.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                      formik.setFieldValue(`mininum_item_level`, e.target.value);
                    }}
                    error={formik.touched.mininum_item_level && Boolean(formik.errors.mininum_item_level)}
                  />
                </Grid>
                <Grid item xs={12} sm={4}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="mininum_order_level"
                    name="mininum_order_level"
                    label="Minimum Order Level"
                    value={formik.values.mininum_order_level.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                      formik.setFieldValue(`mininum_order_level`, e.target.value);
                    }}
                    error={formik.touched.mininum_order_level && Boolean(formik.errors.mininum_order_level)}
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
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    name={'is_selling_product'}
                    color="primary"
                    checked={formik.values.inventory_item || false}
                    onChange={(e) => {
                      formik.setFieldValue(`inventory_item`, e.target.checked);

                      if (e.target.checked) {
                        formik.setFieldValue(`is_buying_product`, e.target.checked);
                        formik.setFieldValue(`is_selling_product`, e.target.checked);
                      }
                    }}
                  />
                }
                label={`Inventory Item`}
              />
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
                      <HeadTitle>{t('Attachment')}</HeadTitle>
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
                      {formik?.values?.product_logos.length > 0 &&
                        formik?.values?.product_logos?.map((logo, index) => (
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
                    {formik?.values?.product_logos.length > 0 && (
                      <Button variant="outlined" color="secondary" sx={{ mt: 2 }} onClick={removeAllImages}>
                        Remove All
                      </Button>
                    )}
                  </Box>
                </AccordionDetails>
              </Accordion>
            </Grid>

            <Grid item xs={12} pt={2} display={'flex'} justifyContent={'end'}>
              <Button
                sx={{ textTransform: 'none' }}
                variant="outlined"
                color="primary"
                onClick={() => {
                  navigate('/services/products');
                }}
              >
                Cancel
              </Button>
              <Button
                sx={{ textTransform: 'none', ml: 1 }}
                type="submit"
                variant="contained"
                color="primary"
                onClick={() => {
                  setIsRedirect(true);
                  formikTable.handleSubmit();
                }}
              >
                {productID ? 'Save' : 'Save And Close'}
              </Button>
              {!productID && (
                <Button
                  sx={{ textTransform: 'none', ml: 1 }}
                  type="submit"
                  variant="contained"
                  color="primary"
                  onClick={() => {
                    formikTable.handleSubmit();
                  }}
                >
                  Save
                </Button>
              )}  
            </Grid>
          </Grid>
        </form>
      </Box>
    </>
  );
};

export default AddEditProduct;
