import React, { useEffect, useState, useCallback } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { useFormik, FieldArray,FormikProvider  } from 'formik';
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
  Table, TableBody, TableCell, TableRow, TableContainer, Paper, Slider,TableHead
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
// import {
//   categoriesList,
//   addProduct,
//   updateInventoryCategory,
//   unitTypesList,
//   businessUnitTaxList,
//   viewProduct,
// } from './configs/ProductCategoryApi';
// import { editSingleCategory } from './configs/ProductCategorySlice';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
// import { logoDiv } from 'src/features/comapny-profile/profile.style';
// import BarCode from '../products/components/utils/BarCode';
import DragableTable from './Components/DragableTable';
// import SellAndBuyProductComponent from './Components/SellAndBuyProductComponent';
import { randomFixedInteger } from 'src/constants/helper';
import i18n from 'src/i18n/i18n';
import { GetInvestigationSearchList } from '../config/LaboratorySettingApi';

const AddEditInvestigation = ({ show, mode }) => {
  const { id: productID } = useParams();
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [parentCatList, setParentCatList] = useState([]);
  const [barCodeValue, setBarCodeValue] = useState(null);
  const [isRedirect, setIsRedirect] = useState(false);
  const [labTestListOptions, setLabTestListOptions] = useState([]);
  const [unitTestListOptions, setUnitTestListOptions] = useState([]);


  const {
    editSingleCategory: singleCategory,
  } = useSelector((s) => s.InventoryProductsSlice);

  const { investigationSearchList } = useSelector((state) => state.LaboratorySettingSliceSlice);

  console.log(investigationSearchList,"investigationSearchList");
  
  const navigate = useNavigate();

  const initialValues = {
    title: '',
    sub_title: '',
    unit_type: null,
    lab_test: null,
    price: '',
    status: true,
    variation: [
      {
        gender: '',
        age_start_range: 0,
        age_end_range: 100,
        value_start_range: 0,
        value_end_range: 100
      }
    ]
  };

  const validationSchema = Yup.object({
    title: Yup.string().required('Name is required'),
    sub_title: Yup.string(),
    unit_type: Yup.object().required('Unit Type is required'),
    lab_test: Yup.object().required('Lab Test is required'),
    price: Yup.string().required('Price is required'),
    status: Yup.boolean(),
    variation: Yup.array().of(
      Yup.object().shape({
        gender: Yup.string().required('Gender is required'),
        age_start_range: Yup.number().min(0).max(100).required('Age start is required'),
        age_end_range: Yup.number()
          .min(0)
          .max(100)
          .required('Age end is required')
          .test('age-end-greater', 'Age end must be greater than start', function (value) {
            const { age_start_range } = this.parent;
            return value > age_start_range;
          }),
        value_start_range: Yup.number().min(0).max(200).required('Value start is required'),
        value_end_range: Yup.number()
          .min(0)
          .max(200)
          .required('Value end is required')
          .test('value-end-greater', 'Value end must be greater than start', function (value) {
            const { value_start_range } = this.parent;
            return value > value_start_range;
          }),
      })
    ).required('At least one variation is required'),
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
        // dispatch(!productID ? addProduct(obj) : updateInventoryCategory({ id: singleCategory?.id, ...values }))
        //   .unwrap()
        //   .then(({ data: { success } }) => {
        //     if (success) {
        //       if (isRedirect) {
        //         return navigate('/services/products');
        //       }
        //       formik.resetForm();
        //       formikTable.resetForm();
        //       setBarCodeValue(randomFixedInteger(16));
        //     }
        //   });
      }
    },
  });

  // const validationSchemaTable = Yup.object({
  //   rows: Yup.array().of(
  //     Yup.object().shape({
  //       unit_of: Yup.object().required('field is required'),
  //       of_unit: Yup.object().nullable(),
  //       barcode: Yup.string().required('field is required'),
  //       unit_purchase_price: Yup.string().required('field is required'),
  //       unit_selling_price: Yup.string().required('field is required'),
  //       selling_price_includes_vat: Yup.string().required('field is required'),
  //       number: Yup.number()
  //         .typeError('number must be a number')
  //         .positive('number must be positive')
  //         .required('field is required'),
  //       purchase_price_includes_vat: Yup.boolean(),
  //       selling_price_includes_vat: Yup.boolean(),
  //     })
  //   ),
  // });

  const formikTable = useFormik({
    initialValues: {
      rows: [
        {
          title: '',
          sub_title: '',
          unit_type: null,
          lab_test: null,
          price: '',
          status: true,
          variation: [
            {
              gender: '',
              age_start_range: 0,
              age_end_range: 100,
              value_start_range: 0,
              value_end_range: 100
            }
          ]
        },
      ],
    },
    // validationSchema: validationSchemaTable,
    onSubmit: (values) => {},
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
    dispatch(GetInvestigationSearchList("Lab Test"))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setLabTestListOptions(data)
        }
      });
      dispatch(GetInvestigationSearchList("Unit Type"))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setUnitTestListOptions(data)
        }
      });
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

  console.log(formik,"formik");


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
      <FormikProvider value={formik}>
        <form onSubmit={formik.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item md={12} xs={12} spacing={2}>
              <Grid item xs={12} pb={2}>
                <TitleWrapper>
                  <HeadTitle>
                    <GoBack to="/laboratory/investigation" />
                    {productID ? 'update investigation' : 'add investigation'}
                  </HeadTitle>
                </TitleWrapper>
              </Grid>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="title"
                    name="title"
                    label="Name"
                    value={formik.values.title}
                    onChange={formik.handleChange}
                    error={formik.touched.title && Boolean(formik.errors.title)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="sub_title"
                    name="sub_title"
                    label="Other Name"
                    value={formik.values.product_other_name}
                    onChange={formik.handleChange}
                    error={formik.touched.product_other_name && Boolean(formik.errors.product_other_name)}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="lab_test"
                    name="lab_test"
                    options={labTestListOptions?.data}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.title : option.lab_test_arabic}`}
                    onChange={(event, newValue) => {
                      formik.setFieldValue('lab_test', newValue);
                      // formikTable.setFieldValue(
                      //   'rows',
                      //   formikTable.values.rows &&
                      //     formikTable.values.rows?.length > 0 &&
                      //     formikTable.values.rows.map((row) => {
                      //       row.of_unit = newValue;
                      //       row.unit_of = null;
                      //       return row;
                      //     })
                      // );
                    }}
                    value={formik.values.lab_test}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Lab Test"
                        error={formik.touched.lab_test && Boolean(formik.errors.lab_test)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="unit_type"
                    name="unit_type"
                    options={unitTestListOptions?.data}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option.title : option.unit_type_arabic}`}
                    onChange={(event, newValue) => {
                      formik.setFieldValue('unit_type', newValue);
                      // formikTable.setFieldValue(
                      //   'rows',
                      //   formikTable.values.rows &&
                      //     formikTable.values.rows?.length > 0 &&
                      //     formikTable.values.rows.map((row) => {
                      //       row.of_unit = newValue;
                      //       row.unit_of = null;
                      //       return row;
                      //     })
                      // );
                    }}
                    value={formik.values.unit_type}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select"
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
                <Grid item xs={12} sm={6}>
                  <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="price"
                    name="price"
                    label="Price"
                    // value={formik.values?.price?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                    value={formik.values?.price}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                      formik.setFieldValue(`price`, e.target.value);
                    }}
                    error={formik.touched.price && Boolean(formik.errors.price)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="status"
                    name="status"
                    options={[true, false]}          
                    getOptionLabel={(option) => option ? "Active" : "In-Active"}
                    onChange={(event, newValue) => formik.setFieldValue('status', newValue)}
                    value={formik.values.status}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Status"
                        error={formik.touched.status && Boolean(formik.errors.status)}
                      />
                    )}
                  />
                </Grid>
                
              </Grid>
            </Grid>

            <Grid item xs={12} md={12}>
              <FieldArray name="variation">
              {({ push, remove }) => (
                <TableContainer component={Paper} sx={{ maxHeight: 440, py: 1 }} size="small">
                  <Table>
                  <TableHead>
                  <TableRow>
                  <TableCell>No</TableCell>
                  <TableCell style={{ width: '31.25rem', padding: '0' }}>Gender</TableCell>
                  <TableCell style={{ width: '6.25rem', padding: '0' }}>Age</TableCell>
                  <TableCell style={{ width: '6.25rem', padding: '0' }}>Value</TableCell>
                </TableRow>
              </TableHead>
                    <TableBody>
                      {formik.values.variation.map((_, index) => (
                        <TableRow key={index}>
                          <TableCell>
                            <Select
                              fullWidth
                              value={formik.values.variation[index].gender}
                              onChange={formik.handleChange}
                              name={`variation[${index}].gender`}
                            >
                              <MenuItem value="Male">Male</MenuItem>
                              <MenuItem value="Female">Female</MenuItem>
                              <MenuItem value="Other">Other</MenuItem>
                            </Select>
                          </TableCell>
                          <TableCell>
                            <Slider
                              value={[formik.values.variation[index].age_start_range, formik.values.variation[index].age_end_range]}
                              onChange={(e, newValue) =>
                                formik.setFieldValue(`variation[${index}].age_start_range`, newValue[0]) &&
                                formik.setFieldValue(`variation[${index}].age_end_range`, newValue[1])
                              }
                              valueLabelDisplay="auto"
                              min={0}
                              max={100}
                            />
                            <TextField
                              label="Age Range"
                              fullWidth
                              value={`${formik.values.variation[index].age_start_range} - ${formik.values.variation[index].age_end_range}`}
                              disabled
                            />
                          </TableCell>
                          <TableCell>
                            <Slider
                              value={[formik.values.variation[index].value_start_range, formik.values.variation[index].value_end_range]}
                              onChange={(e, newValue) =>
                                formik.setFieldValue(`variation[${index}].value_start_range`, newValue[0]) &&
                                formik.setFieldValue(`variation[${index}].value_end_range`, newValue[1])
                              }
                              valueLabelDisplay="auto"
                              min={0}
                              max={200}
                            />
                            <TextField
                              label="Value Range"
                              fullWidth
                              value={`${formik.values.variation[index].value_start_range} - ${formik.values.variation[index].value_end_range}`}
                              disabled
                            />
                          </TableCell>
                          <TableCell>
                            <Button
                              variant="outlined"
                              color="secondary"
                              onClick={() => remove(index)}
                              disabled={formik.values.variation.length === 1} // Disable remove button if there's only one row
                            >
                              Remove
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <Grid item xs={12} mt={2}>
                    <Button
                      variant="contained"
                      onClick={() =>
                        push({
                          gender: '',
                          age_start_range: 0,
                          age_end_range: 100,
                          value_start_range: 0,
                          value_end_range: 100,
                        })
                      }
                    >
                      Add More
                    </Button>
                  </Grid>
                </TableContainer>
              )}
            </FieldArray>
            </Grid>

          <Grid item xs={12}>
            <Button type="submit" variant="contained" color="primary">
              Submit
            </Button>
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
        </FormikProvider>
      </Box>
    </>
  );
};

export default AddEditInvestigation;
