import React, { useEffect, useState, useCallback } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import { useDropzone } from 'react-dropzone';
import { toast } from 'react-toastify';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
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
  InputAdornment,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import {
  categoriesList,
  addProduct,
  unitTypesList,
  businessUnitTaxList,
  viewProduct,
  updateProduct,
} from '../configs/ProductCategoryApi';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import BarCode from '../../products/components/utils/BarCode';
import DragableTable from '../Components/DragableTable';
import SellAndBuyProductComponent from '../Components/SellAndBuyProductComponent';
import i18n from 'src/i18n/i18n';
import FinishProductTable from '../Components/FinishProductTable';
import { randomFixedInteger } from 'src/constants/helper';
import AddIcon from '@mui/icons-material/Add';
import AddEditUniteType from '../../unite-type/AddEditUniteType';
import AddEditCategory from '../../categories/AddEditCategory';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';
import MuiTextField from 'src/components/form/MuiTextField';
import ServiceOrderActivityLogs from 'src/features/billing-new/service-orders/components/ServiceOrderActivityLogs';
import { handleServiceOrderStatus } from 'src/features/sales/pages/sales-order/config/SalesOrderSlice';
import { handleProductActivityLogs } from '../configs/ProductCategorySlice';
import LogsComponent from '../Components/LogsComponent';
import { id } from 'date-fns/locale';

const AddEditProduct = () => {
  const { id: productID } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [barCodeValue, setBarCodeValue] = useState(null);
  const [isRedirect, setIsRedirect] = useState(false);
  const [show, setShow] = useState(false);
  const [showCat, setShowCat] = useState(false);
  const [isDraft, setIsDraft] = useState(false);

  const { userData } = useSelector((state) => state.AuthSlice);
  const {
    activityLogs,
    inventoryCategories,
    inventoryUnitTypes,
    accountsList,
    inventoryBusinessUnitTax,
    singleProduct,
  } = useSelector((s) => s.InventoryProductsSlice);
  const navigate = useNavigate();

  // main formik start here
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
    status: 'Draft',
    comment: '',
  };
  const validationSchema = Yup.object({
    product_sku: Yup.string().required('Item SKU is required'),
    product_name: Yup.string().required('Item Name is required'),
    product_other_name: Yup.string(),
    generic_name: Yup.string(),
    sfda_code: Yup.string(),
    product_category: Yup.object().required('Item Category is required'),
    unit_type: Yup.object().required('Unit Type is required'),
    valuation_method: Yup.string().required('Valuation method is required'),
    tax: Yup.object().nullable().required('Tax is required'),
    selling_account: Yup.object().nullable(),
    cogs_account: Yup.object().nullable(),
    comment: Yup.string(),
    buying_account: Yup.object().nullable(),
    buying_price: Yup.string().test({
      test: function (value) {
        const isBuyingProduct = this.parent.is_buying_product;

        return isBuyingProduct && this.parent.product_type === 'Product' ? !!value : true;
      },
      message: 'Buying Price is required when buying item',
    }),
    product_logos: Yup.array().of(Yup.mixed()),
    is_buying_product: Yup.boolean(),
    is_selling_product: Yup.boolean(),
    selling_price: Yup.string().test({
      test: function (value) {
        const isSellingProduct = this.parent.is_selling_product;
        return isSellingProduct ? !!value : true;
      },
      message: 'Selling Price is required when selling item',
    }),
    selling_price_include_VAT: Yup.boolean(),
    buying_price_include_VAT: Yup.boolean(),
    POS_product: Yup.boolean(),
    inventory_item: Yup.boolean(),
    product_type: Yup.string(),
    status: Yup.string(),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    enableReinitialize: true,

    onSubmit: async (values) => {
      if (formikTable.isValid && formikFinishTable.isValid) {
        const convertFilesToBase64 = async (filesWithUrl) => {
          try {
            const base64Promises =
              filesWithUrl.length > 0 &&
              filesWithUrl.map(async (fileObject) => {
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
        try {
          const svg = document.getElementById('barcodeId')?.children[0].outerHTML;
          barcodeBase64 = await convertSvgToBase64(svg);
        } catch (error) {
          console.error('Error converting SVG to base64:', error);
        }
        if (barcodeBase64 === '') {
          return;
        }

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
          seles_account: values?.selling_account?.id || '',
          purchase_account: values?.buying_account?.id || '',
          cogs_account: values?.cogs_account?.id || '',
          buying_product: values?.is_buying_product,
          buying_price: values?.buying_price,
          buying_include_vat: values?.buying_price_include_VAT,
          selling_include_vat: values?.selling_price_include_VAT,
          product_type: values?.product_type, //'Product', 'Consumable', 'Finish Product'
          description: values?.description,
          pos_product: values?.POS_product,
          comment: values?.comment || '',
          activity_log: productID ? activityLogs : '',
          // status:values?.status,
          status: productID && !isDraft ? 'Approved' : 'Draft',
          product_image: await convertFilesToBase64(values.product_logos),
          barcode_image: barcodeBase64,
          product_variation: formikTable?.values?.rows?.map(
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
                unit_of_id: unit_of?.id || '',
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
          product_recipe:
            formik.values.product_type !== 'Finish Product'
              ? []
              : formikFinishTable.values.rows.map(({ id, product_id, unit_id, qty }) => {
                  return {
                    id: id || '',
                    product_id: product_id?.id || '',
                    unit_id: unit_id?.id || '',
                    qty,
                  };
                }),
        };

        dispatch(!productID ? addProduct(obj) : updateProduct({ id: productID, ...obj }))
          .unwrap()
          .then(({ data: { success } }) => {
            if (success) {
              if (productID) {
                viewApiCall();
                if (!isDraft) {
                  navigate('/services/products');
                }
                setIsDraft(false);
              } else {
                navigate('/services/products');
              }
              // if (isRedirect) {
              //   return navigate('/services/products');
              // }
              // if (!productID) {
              //   formik.resetForm();
              //   formikTable.resetForm();
              //   setBarCodeValue(randomFixedInteger(16));
              // }
            }
          });
      }
    },
  });
  // main formik end here

  // formikTable of all type product table start here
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
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          unit_of: Yup.object().required('field is required'),
          of_unit: Yup.object().nullable(),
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
    }),
    onSubmit: (values) => {},
  });
  // formikTable of all type product table end here
  console.log('formik', formik.errors);
  // formikFinishTable start here
  const formikFinishTable = useFormik({
    initialValues: {
      rows: [
        {
          id: '',
          product_id: null,
          unit_id: null,
          qty: '',
        },
      ],
    },
    validationSchema: Yup.object({
      rows: Yup.array().of(
        Yup.object().shape({
          id: Yup.string(),
          product_id:
            formik.values.product_type === 'Finish Product'
              ? Yup.object().nullable().required('field is required')
              : Yup.object().nullable(),
          unit_id:
            formik.values.product_type === 'Finish Product'
              ? Yup.object().nullable().required('field is required')
              : Yup.object().nullable(),
          qty:
            formik.values.product_type === 'Finish Product' ? Yup.string().required('field is required') : Yup.string(),
        })
      ),
    }),
    onSubmit: (values) => {},
  });
  // formikFinishTable end here

  // file uploads start
  const onDrop = useCallback(
    (acceptedFiles, rejectedFiles) => {
      // Handle the dropped files
      const files = [];
      acceptedFiles.forEach((file) => {
        if (file.size && file.size <= 1024 * 1024) {
          files.push({
            file,
            preview: URL.createObjectURL(file),
          });
        } else {
          toast.warn(`File size exceeds 1MB limit: ${file.name}`);
        }
      });

      formik.setFieldValue('product_logos', [...formik.values.product_logos, ...files]);
      if (productID) {
        dispatch(
          handleProductActivityLogs({
            check: 'addUpdate',
            id: `New amage(s) added `,
            newLog: '',
            updatedBy: userData?.name,
            prevValue: '',
          })
        );
      }
    },
    [formik]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: ['image/*', '.pdf'],
  });

  // Rest of your code...

  // file uploads end

  // other functions are following
  const removeImage = (indexToRemove) => {
    const updatedImages = formik.values.product_logos.filter((_, index) => index !== indexToRemove);
    formik.setFieldValue('product_logos', updatedImages);
    if (productID) {
      dispatch(
        handleProductActivityLogs({
          check: 'addUpdate',
          id: `Remove image attached`,
          newLog: '',
          updatedBy: userData?.name,
          prevValue: '',
        })
      );
    }
    setIsDraft(true);
  };

  const removeAllImages = () => {
    formik.setFieldValue('product_logos', []);
    if (productID) {
      dispatch(
        handleProductActivityLogs({
          check: 'addUpdate',
          id: `Remove all images`,
          newLog: '',
          updatedBy: userData?.name,
          prevValue: '',
        })
      );
    }
    setIsDraft(true);
  };

  const convertSvgToBase64 = (svgString) => {
    return new Promise((resolve, reject) => {
      try {
        // Create a Blob from the SVG string
        const blob = new Blob([svgString], { type: 'image/svg+xml' });

        // Read the Blob as Data URL
        const reader = new FileReader();
        reader.onloadend = () => {
          resolve(reader.result);
        };
        reader.readAsDataURL(blob);
      } catch (error) {
        reject(error);
      }
    });
  };

  // life cycles are here

  useEffect(() => {
    dispatch(categoriesList())
      .unwrap()
      .then(({ data }) => {
        if (data.data) {
          dispatch(unitTypesList())
            .unwrap()
            .then(() => {
              dispatch(businessUnitTaxList())
                .unwrap()
                .then(({ data }) => {
                  if (data.success) {
                    if (productID) {
                      viewApiCall();
                    }
                  }
                });
            });
        }
      });
  }, []);

  const viewApiCall = () => {
    dispatch(viewProduct(productID))
      .unwrap()
      .then(({ data }) => {
        const singlePrt = data?.data;
        if (data.success && singlePrt) {
          const formattedValues = {
            product_sku: singlePrt?.product_sku || '',
            product_name: singlePrt?.product_name || '',
            product_other_name: singlePrt?.other_name || '',
            generic_name: singlePrt?.generic_name || '',
            sfda_code: singlePrt?.sfda_code || '',
            valuation_method: singlePrt?.valuation_method || '',
            description: singlePrt?.description || '',
            buying_price: singlePrt?.buying_price?.toString() || '',
            selling_price: singlePrt?.selling_price?.toString() || '',
            is_buying_product: singlePrt?.buying_product || false,
            selling_account: singlePrt?.sale_account_information || null,
            cogs_account: singlePrt?.cogs_account_information || null,
            buying_account: singlePrt?.purchase_account_information || null,
            is_selling_product: singlePrt?.selling_product || false,
            selling_price_include_VAT: singlePrt?.selling_include_vat || false,
            buying_price_include_VAT: singlePrt?.buying_include_vat || false,
            POS_product: singlePrt?.pos_product || false,
            inventory_item: singlePrt?.inventory_item || false,
            mininum_item_level: singlePrt?.mininum_item_level || '',
            mininum_order_level: singlePrt?.mininum_order_level || '',
            product_type: singlePrt?.product_type || 'Product',
            product_category: singlePrt?.category_information || null,
            unit_type: singlePrt?.unit_type_information || null,
            tax: singlePrt?.tax_information || null,
            product_logos:
              singlePrt?.product_image?.length > 0
                ? singlePrt?.product_image.map((file) => ({ file, preview: file }))
                : [],
          };

          formik.setValues(formattedValues, false);

          // Set values for formikTable
          formikTable.setValues(
            {
              rows:
                singlePrt?.product_variation?.length > 0
                  ? singlePrt.product_variation.map(
                      ({
                        barcode,
                        number,
                        id,
                        unit_selling_price,
                        unit_purchase_price,
                        unit_of_information,
                        of_unit_information,
                        selling_price_include_vat,
                        purchase_price_include_vat,
                      }) => ({
                        id,
                        unit_purchase_price: unit_purchase_price?.toString() || '',
                        number: number?.toString() || '',
                        unit_selling_price: unit_selling_price?.toString() || '',
                        of_unit: of_unit_information || null,
                        barcode,
                        unit_of: unit_of_information || null,
                        purchase_price_includes_vat: purchase_price_include_vat || false,
                        selling_price_includes_vat: selling_price_include_vat || false,
                      })
                    )
                  : [],
            },
            false
          );

          // Set values for formikFinishTable
          formikFinishTable.setValues(
            {
              rows:
                singlePrt?.product_recipe?.length > 0
                  ? singlePrt.product_recipe.map(({ id, product_information, unit_id, qty, unit_information }) => ({
                      id,
                      product_id: product_information || null,
                      unit_id: unit_information || null,
                      qty: qty || '',
                    }))
                  : [],
            },
            false
          );

          // Manually trigger validation for all forms
          formik.validateForm();
          formikTable.validateForm();
          formikFinishTable.validateForm();
        }
      });
  };

  useEffect(() => {
    if (formik.values.product_type !== 'Product') {
      formik.setFieldValue('buying_price', formik.initialValues.buying_price);
      formik.setFieldValue('is_buying_product', formik.initialValues.is_buying_product);
      formik.setFieldValue('cogs_account', formik.initialValues.cogs_account);
      formik.setFieldValue('buying_account', formik.initialValues.buying_account);
      formik.setFieldValue('buying_price_include_VAT', formik.initialValues.buying_price_include_VAT);
    }
    if (formik.values.product_type !== 'Finish Product') {
      formikFinishTable.setFieldValue('rows', [
        {
          id: '',
          product_id: null,
          unit_id: null,
          qty: '',
        },
      ]);
    }
  }, [formik.values.product_type]);

  console.log('product type', formik);

  // useEffect(() => {

  // }, [singleProduct]);

  return (
    <form onSubmit={formik.handleSubmit}>
      <Grid container spacing={2} pt={1.5}>
        <Grid item md={8} xs={12} spacing={2}>
          <Grid container spacing={2}>
            <Grid item xs={12} sm={6} md={4}>
              <Autocomplete
                id="product_type"
                disableClearable
                options={['Product', 'Consumable', 'Finish Product']}
                value={formik.values.product_type}
                onChange={(event, newValue) => {
                  formik.setFieldValue('product_type', newValue);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Product Type`,
                        newLog: newValue,
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.product_type,
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                onBlur={formik.handleBlur}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    label="Item Type"
                    variant="outlined"
                    placeholder="Choose"
                    size="small"
                    fullWidth
                    focused
                    error={formik.touched.product_type && Boolean(formik.errors.product_type)}
                    helperText={formik.touched.product_type && formik.errors.product_type}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="product_sku"
                name="product_sku"
                label="Item SKU *"
                placeholder="123456"
                value={formik.values.product_sku}
                onChange={(e) => {
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Product SKU`,
                        newLog: e.target.value,
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.product_sku || '',
                      })
                    );
                  }

                  formik.handleChange(e);
                  setIsDraft(true);
                }}
                error={formik.touched.product_sku && Boolean(formik.errors.product_sku)}
                InputProps={{
                  endAdornment: (
                    <IconButton
                      onClick={() => {
                        const value = randomFixedInteger(12);
                        formik.setFieldValue('product_sku', value);
                        if (productID) {
                          dispatch(
                            handleProductActivityLogs({
                              check: 'addUpdate',
                              id: `Product SKU`,
                              newLog: value,
                              updatedBy: userData?.name,
                              prevValue: singleProduct?.product_sku || '',
                            })
                          );
                        }
                        setIsDraft(true);
                      }}
                    >
                      <RefreshIcon />
                    </IconButton>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="product_name"
                name="product_name"
                label="Item Name *"
                placeholder="Name..."
                value={formik.values.product_name}
                onChange={(e) => {
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Product name`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.product_name || '',
                      })
                    );
                  }
                  formik.handleChange(e);
                  setIsDraft(true);
                }}
                error={formik.touched.product_name && Boolean(formik.errors.product_name)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="product_other_name"
                name="product_other_name"
                label="Item Other Name"
                placeholder="Other Name..."
                value={formik.values.product_other_name}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Product Other Name`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.product_other_name || '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                error={formik.touched.product_other_name && Boolean(formik.errors.product_other_name)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="generic_name"
                name="generic_name"
                label="Generic Name"
                placeholder="Generic Name..."
                value={formik.values.generic_name}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Generic Name`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.generic_name || '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                error={formik.touched.generic_name && Boolean(formik.errors.generic_name)}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="sfda_code"
                name="sfda_code"
                label="SFDA Code"
                placeholder="123456"
                value={formik.values.sfda_code}
                onChange={(e) => {
                  formik.handleChange(e);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `SFDA Code`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.sfda_code || '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                error={formik.touched.sfda_code && Boolean(formik.errors.sfda_code)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      <ShowInfoIcon title="" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
              <Autocomplete
                id="product_category"
                name="product_category"
                sx={{
                  width: '100%',
                }}
                options={inventoryCategories}
                getOptionLabel={(option) =>
                  `${option.code} - ${i18n.dir() === 'ltr' ? option.name : option.other_name}`
                }
                onChange={(event, newValue) => {
                  formik.setFieldValue('product_category', newValue);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Product Category`,
                        newLog: newValue.name || 'N/A',
                        updatedBy: userData?.name,
                        prevValue:
                          (singleProduct?.category_information && singleProduct?.category_information?.name) || 'N/A',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                value={formik.values.product_category}
                size="small"
                renderInput={(params) => {
                  params.InputProps.endAdornment = (
                    <>
                      <InputAdornment position="end">
                        {
                          <IconButton
                            color="primary"
                            sx={{
                              backgroundColor: (t) => t.palette.grey[300],
                              color: (t) => t.palette.secondary.main,
                              padding: '3px',
                              ':hover': {
                                '.MuiSvgIcon-root': {
                                  fill: '#fff !important',
                                },
                                backgroundColor: (t) => t.palette.secondary.main,
                              },
                            }}
                            aria-label="toggle password visibility"
                            onClick={() => setShowCat(true)}
                          >
                            <AddIcon />
                          </IconButton>
                        }
                      </InputAdornment>
                      {params.InputProps.endAdornment}
                    </>
                  );
                  return (
                    <TextField
                      focused
                      placeholder="Choose"
                      size="small"
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      label="Item Category *"
                      error={formik.touched.product_category && Boolean(formik.errors.product_category)}
                    />
                  );
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4} sx={{ display: 'flex' }}>
              <Autocomplete
                id="unit_type"
                name="unit_type"
                sx={{ width: '100%' }}
                options={inventoryUnitTypes}
                getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.unit_type : option.unit_type_arabic}`}
                onChange={(event, newValue) => {
                  formik.setFieldValue('unit_type', newValue);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Unit Type`,
                        newLog: newValue.unit_type || 'N/A',
                        updatedBy: userData?.name,
                        prevValue:
                          (singleProduct?.unit_type_information && singleProduct?.unit_type_information?.unit_type) ||
                          'N/A',
                      })
                    );
                  }
                  setIsDraft(true);
                  formikTable.setFieldValue(
                    'rows',
                    formikTable?.values?.rows &&
                      formikTable?.values?.rows?.length > 0 &&
                      formikTable?.values?.rows?.map((row) => {
                        row.of_unit = newValue;
                        row.unit_of = null;
                        return row;
                      })
                  );
                }}
                value={formik.values.unit_type}
                size="small"
                renderInput={(params) => {
                  params.InputProps.endAdornment = (
                    <>
                      <InputAdornment position="end">
                        {
                          <IconButton
                            sx={{
                              backgroundColor: (t) => t.palette.grey[300],
                              color: (t) => t.palette.secondary.main,
                              padding: '3px',
                              ':hover': {
                                '.MuiSvgIcon-root': {
                                  fill: '#fff !important',
                                },
                                backgroundColor: (t) => t.palette.secondary.main,
                              },
                            }}
                            color="primary"
                            aria-label="toggle password visibility"
                            onClick={() => setShow(true)}
                          >
                            <AddIcon />
                          </IconButton>
                        }
                      </InputAdornment>
                      {params.InputProps.endAdornment}
                    </>
                  );
                  return (
                    <TextField
                      focused
                      placeholder="Choose"
                      size="small"
                      {...params}
                      InputLabelProps={{ shrink: true }}
                      fullWidth
                      label="Unit Type "
                      error={formik.touched.unit_type && Boolean(formik.errors.unit_type)}
                    />
                  );
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Autocomplete
                id="tax"
                name="tax"
                // disabled={productID || viewOnly}
                options={['FIFO', 'Average', 'LIFO']}
                getOptionLabel={(option) => option}
                onChange={(event, newValue) => {
                  formik.setFieldValue('valuation_method', newValue);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Valuation Method`,
                        newLog: newValue || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.valuation_method || '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                value={formik.values.valuation_method}
                size="small"
                renderInput={(params) => (
                  <TextField
                    focused
                    placeholder="Choose"
                    size="small"
                    {...params}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    label="Valuation Method *"
                    error={formik.touched.valuation_method && Boolean(formik.errors.valuation_method)}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <Autocomplete
                id="tax"
                name="tax"
                options={inventoryBusinessUnitTax}
                getOptionLabel={(option) => `${option.precentage} - ${option.description}`}
                onChange={(event, newValue) => {
                  formik.setFieldValue('tax', newValue);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Tax`,
                        newLog: `${newValue.precentage || ''} - ${newValue.description || ''}` || '',
                        updatedBy: userData?.name,
                        prevValue:
                          `${singleProduct?.tax_information.precentage || ''} - ${singleProduct?.tax_information.description || ''}` ||
                          '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                value={formik.values.tax}
                size="small"
                renderInput={(params) => (
                  <TextField
                    focused
                    placeholder="Choose"
                    size="small"
                    {...params}
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    label="Taxes *"
                    error={formik.touched.tax && Boolean(formik.errors.tax)}
                  />
                )}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="mininum_item_level"
                name="mininum_item_level"
                label="Minimum Item Level"
                placeholder="123456"
                value={formik.values.mininum_item_level}
                onChange={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                  formik.setFieldValue(`mininum_item_level`, e.target.value);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Mininum Item Level`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.mininum_item_level || '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                error={formik.touched.mininum_item_level && Boolean(formik.errors.mininum_item_level)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      {/* <ShowInfoIcon title="Maximum 100% discount can be used on this service, which shall be added as per the user's permission." /> */}
                      <ShowInfoIcon title="" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6} md={4}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                id="mininum_order_level"
                name="mininum_order_level"
                label="Minimum Order Level"
                placeholder="123456"
                value={formik.values.mininum_order_level}
                onChange={(e) => {
                  e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                  formik.setFieldValue(`mininum_order_level`, e.target.value);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Mininum Order Level`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.mininum_order_level || '',
                      })
                    );
                  }
                  setIsDraft(true);
                }}
                error={formik.touched.mininum_order_level && Boolean(formik.errors.mininum_order_level)}
                InputProps={{
                  endAdornment: (
                    <InputAdornment position="end">
                      {/* <ShowInfoIcon title="Maximum 100% discount can be used on this service, which shall be added as per the user's permission." /> */}
                      <ShowInfoIcon title="" />
                    </InputAdornment>
                  ),
                }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                focused
                size="small"
                InputLabelProps={{ shrink: true }}
                fullWidth
                multiline
                rows={3}
                id="description"
                name="description"
                label="Description"
                value={formik.values.description}
                placeholder="Description..."
                onChange={(e) => {
                  formik.handleChange(e);
                  setIsDraft(true);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Description`,
                        newLog: e.target.value || '',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.description || '',
                      })
                    );
                  }
                }}
                error={formik.touched.description && Boolean(formik.errors.description)}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item md={4} xs={12} spacing={2}>
          <Grid item xs={12} pb={0}>
            <BarCode
              barCodeValue={barCodeValue}
              setBarCodeValue={setBarCodeValue}
              barcodeChanged={() => {
                if (productID) {
                  dispatch(
                    handleProductActivityLogs({
                      check: 'addUpdate',
                      id: `Barcode changed`,
                      newLog: '',
                      updatedBy: userData?.name,
                      newLog: '',
                    })
                  );
                }
              }}
            />
          </Grid>
        </Grid>

        <Grid item xs={12}>
          <DragableTable formik={formikTable} unitType={formik.values.unit_type} setIsDraft={setIsDraft} />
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
                  setIsDraft(true);
                  if (productID) {
                    dispatch(
                      handleProductActivityLogs({
                        check: 'addUpdate',
                        id: `Selling Product`,
                        newLog: e.target.checked ? 'Yes' : 'No',
                        updatedBy: userData?.name,
                        prevValue: singleProduct?.is_selling_product ? 'Yes' : 'No',
                      })
                    );
                  }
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
          <SellAndBuyProductComponent {...{ formik, setIsDraft }} />
        </Grid>
        {formik.values.product_type === 'Finish Product' && (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Finish product Table')}</HeadTitle>
              </TitleWrapper>
            </Grid>
            <Grid item xs={12}>
              <FinishProductTable setIsDraft={setIsDraft} formik={formikFinishTable} />
            </Grid>
          </>
        )}

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>{t('files_and_attachments')}</HeadTitle>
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
                        {typeof logo.file === 'String' ? (
                          <Avatar
                            src={logo.preview}
                            sx={{
                              m: 'auto',
                              borderRadius: '0',
                              width: '100%',
                              height: 'auto',
                            }}
                          />
                        ) : (
                          <>
                            {logo?.file?.type?.startsWith('image/') ? (
                              // Display image if the file is an image
                              <Avatar
                                src={logo.preview}
                                sx={{
                                  m: 'auto',
                                  borderRadius: '0',
                                  width: '100%',
                                  height: 'auto',
                                }}
                              />
                            ) : (
                              // Display PDF icon/text if the file is a PDF
                              <Box
                                sx={{
                                  m: 'auto',
                                  width: '100%',
                                  height: '100%',
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-evenly',
                                  flexDirection: 'column',
                                }}
                              >
                                <InsertDriveFileIcon fontSize="large" />
                                <Typography
                                  variant="caption"
                                  component={'p'}
                                  sx={{
                                    px: 1,
                                    width: '100%',
                                    display: '-webkit-box',
                                    WebkitBoxOrient: 'vertical',
                                    WebkitLineClamp: '1',
                                    overflow: 'hidden',
                                  }}
                                >
                                  {logo.file.name}
                                </Typography>
                              </Box>
                            )}
                          </>
                        )}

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
          </AccordionStyle>
        </Grid>

        {/* <Grid item xs={12} pt={2} display={'flex'} justifyContent={'end'}>
            <Button
              sx={{ textTransform: 'none', mr: 1 }}
              variant="outlined"
              color="primary"
              onClick={() => {
                navigate('/services/products');
              }}
            >
              Cancel
            </Button>
            <FormControl variant="outlined">
              <InputLabel htmlFor="status">Status</InputLabel>
              <Select
                InputLabelProps={{ shrink: true }}
                id="status"
                name="status"
                size="small"
                label="Status"
                value={formik.values.status}
                onChange={formik.handleChange}
                onBlur={formik.handleBlur}
                error={formik.touched.status && Boolean(formik.errors.status)}
              >
                <MenuItem value="Draft">Draft</MenuItem>
                <MenuItem value="Approved">Approved</MenuItem>
              </Select>
            </FormControl>

            <Button
              sx={{ textTransform: 'none', ml: 1 }}
              type="submit"
              variant="contained"
              color="primary"
              onClick={() => {
                setIsRedirect(true);
                formikTable.handleSubmit();
                formikFinishTable.handleSubmit();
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
                  formikFinishTable.handleSubmit();
                }}
              >
                Save
              </Button>
            )}
          </Grid> */}
        <Grid item xs={12} pt={2} display={'flex'} justifyContent={'end'}>
          <Button
            sx={{ textTransform: 'none', ml: 1 }}
            type="submit"
            variant="contained"
            color="primary"
            onClick={() => {
              formikTable.handleSubmit();
              formikFinishTable.handleSubmit();
            }}
          >
            {productID && !isDraft ? 'Save as Approved' : 'Save as Draft'}
          </Button>
        </Grid>
        {productID && (
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>{t('comments_and_logs')}</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                {!viewOnly && (
                  <TextField
                    focused
                    fullWidth
                    name="comment"
                    label={t('Comment')}
                    rows={3}
                    multiline={true}
                    value={formik.values.comment}
                    onChange={(e) => {
                      formik.handleChange(e);
                      if (productID) {
                        dispatch(
                          handleProductActivityLogs({
                            check: 'addUpdate',
                            id: `Comment`,
                            newLog: e.target.value,
                            updatedBy: userData?.name,
                            prevValue: '',
                          })
                        );
                      }
                    }}
                  />
                )}
                <Box mt={1.5}>
                  <LogsComponent logsData={singleProduct?.log} />
                </Box>
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        )}
      </Grid>
      {show && (
        <AddEditUniteType
          {...{ setShow, show }}
          mode="Add"
          fetchList={() => dispatch(unitTypesList())}
          setMode={setShow}
        />
      )}
      {showCat && (
        <AddEditCategory
          {...{ setShow: setShowCat, show: showCat }}
          mode="Add"
          fetchList={() => dispatch(categoriesList())}
          setMode={setShowCat}
        />
      )}
    </form>
  );
};

export default AddEditProduct;
