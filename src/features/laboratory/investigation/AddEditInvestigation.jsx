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
import { AddInvestigation, GetInvestigationSearchList, UpdateInvestigation, ViewInvestigation } from '../config/LaboratorySettingApi';
import { accountTableStyle } from 'src/features/accounts/styles';

const AddEditInvestigation = ({ show, mode }) => {
  const { id: investigationID } = useParams();

  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [parentCatList, setParentCatList] = useState([]);
  const [barCodeValue, setBarCodeValue] = useState(null);
  const [isRedirect, setIsRedirect] = useState(false);
  const [labTestListOptions, setLabTestListOptions] = useState([]);
  const [unitTestListOptions, setUnitTestListOptions] = useState([]);

  const { 
    investigationSearchList,
    investigationSingleObj : singleInvestigation
  } = useSelector((state) => state.LaboratorySettingSliceSlice);

  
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
        value_start_range: Yup.number().min(0).max(100).required('Value start is required'),
        value_end_range: Yup.number()
          .min(0)
          .max(100)
          .required('Value end is required')
          .test('value-end-greater', 'Value end must be greater than start', function (value) {
            const { value_start_range } = this.parent;
            return value > value_start_range;
          }),
      })
    ),
  });
  const formik = useFormik({
    initialValues,
    validationSchema,
    onSubmit: async (values) => {
      console.log(values,"values");
      
      if (formikTable.isValid) {
      
        const obj = {
          title: values?.title,
          sub_title: values?.sub_title,
          lab_test_id: values?.lab_test?.id,
          unit_type_id: values?.unit_type?.id,
          price: values.price,
          status: values?.status,
          variation: values?.variation,

        
          // product_variation: formikTable.values.rows.map(
          //   ({
          //     unit_purchase_price,
          //     number,
          //     unit_selling_price,
          //     of_unit,
          //     unit_of,
          //     barcode,
          //     purchase_price_includes_vat,
          //     selling_price_includes_vat,
          //     id,
          //   }) => {
          //     return {
          //       id: id || '',
          //       unit_of_id: of_unit?.id || '',
          //       number,
          //       of_unit_id: values?.unit_type?.id,
          //       unit_purchase_price,
          //       purchase_price_include_vat: purchase_price_includes_vat,
          //       unit_selling_price,
          //       selling_price_include_vat: selling_price_includes_vat,
          //       barcode,
          //     };
          //   }
          // ),
          
        };
        console.log(obj,"obj");
        
        dispatch(!investigationID ? AddInvestigation(obj) : UpdateInvestigation({ id: singleInvestigation?.id, data: obj }))
          .unwrap()
          .then(({ data: { success } }) => {
            if (success) {
              // if (isRedirect) {
                return navigate('/laboratory/investigation');
              // }
              formik.resetForm();
              formikTable.resetForm();
            }
          });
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
 

  // useEffect(() => {
  //   if (mode === 'Add') {
  //     dispatch(inventoryGenerateCode())
  //       .unwrap()
  //       .then(({ data }) => {
  //         if (data.success) {
  //           formik.setFieldValue('code', data.data.code || '0');
  //         }
  //       });
  //   }

  //   if (show) {
  //     dispatch(getInventoryParentCategories())
  //       .unwrap()
  //       .then(({ data: { data, success } }) => {
  //         if (success) {
  //           setParentCatList(data);
  //         }
  //       });
  //   }
  // }, [show]);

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
      if (investigationID) {
        dispatch(ViewInvestigation(investigationID));
      }
  }, []);  

  useEffect(() => {
    if (investigationID) {        
      formik.setFieldValue('title', singleInvestigation?.title || '');
      formik.setFieldValue('sub_title', singleInvestigation?.sub_title || '');
      formik.setFieldValue('unit_type', singleInvestigation?.unit_type_information || null);
      formik.setFieldValue('lab_test', singleInvestigation?.lab_test_information || null);
      formik.setFieldValue('price', singleInvestigation?.price || '');
      formik.setFieldValue('status', singleInvestigation?.status);
      formik.setFieldValue('variation', singleInvestigation?.variation || [
        {
          gender: '',
          age_start_range: 0,
          age_end_range: 100,
          value_start_range: 0,
          value_end_range: 100
        }
      ]);
    }
  }, [singleInvestigation]);

  const handleAddRow = () => {
    formik.validateForm().then((errors) => {
      if (!errors.variation || Object.keys(errors?.variation)?.length === 0) {
        // Add new row only if there are no validation errors
        formik.setFieldValue('variation', [
          ...formik.values.variation,
          {
            gender: '',
            age_start_range: 0,
            age_end_range: 100,
            value_start_range: 0,
            value_end_range: 100,
          },
        ]);
      } else {
        // Touch all fields if validation fails before adding row
        formik.setTouched({
          ...formik.touched,
          variation: formik.values?.variation?.map((_, index) => ({
            gender: true,
            age_start_range: true,
            age_end_range: true,
            value_start_range: true,
            value_end_range: true,
          })),
        });
      }
    });
  };

  return (
    <>
      <Box sx={boxWrapper}>
      <FormikProvider value={formik}>
        <form onSubmit={formik?.handleSubmit}>
          <Grid container spacing={2}>
            <Grid item md={12} xs={12} spacing={2}>
              <Grid item xs={12} pb={2}>
                <TitleWrapper>
                  <HeadTitle>
                    <GoBack to="/laboratory/investigation" />
                    {investigationID ? 'update investigation' : 'add investigation'}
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
                    value={formik?.values?.title}
                    onChange={formik?.handleChange}
                    error={formik?.touched?.title && Boolean(formik?.errors?.title)}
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
                    value={formik?.values?.sub_title}
                    onChange={formik?.handleChange}
                    error={formik?.touched?.sub_title && Boolean(formik?.errors?.sub_title)}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="lab_test"
                    name="lab_test"
                    options={labTestListOptions?.data || []}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option?.title : option?.lab_test_arabic}`}
                    onChange={(event, newValue) => {
                      formik.setFieldValue('lab_test', newValue);
                    }}
                    value={formik?.values?.lab_test}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Lab Test"
                        error={formik?.touched?.lab_test && Boolean(formik?.errors?.lab_test)}
                      />
                    )}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="unit_type"
                    name="unit_type"
                    options={unitTestListOptions?.data || []}
                    getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option?.title : option?.unit_type_arabic}`}
                    onChange={(event, newValue) => {
                      formik.setFieldValue('unit_type', newValue);
                    }}
                    value={formik?.values?.unit_type}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Unit Type"
                        error={formik?.touched?.unit_type && Boolean(formik?.errors?.unit_type)}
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
                    value={formik?.values?.price}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                      formik.setFieldValue(`price`, e.target.value);
                    }}
                    error={formik?.touched.price && Boolean(formik?.errors.price)}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  <Autocomplete
                    id="status"
                    name="status"
                    options={[true, false]}          
                    getOptionLabel={(option) => option ? "Active" : "In-Active"}
                    onChange={(event, newValue) => formik.setFieldValue('status', newValue)}
                    value={formik?.values?.status}
                    size="small"
                    renderInput={(params) => (
                      <TextField
                        placeholder="Select"
                        size="small"
                        {...params}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        label="Status"
                        error={formik?.touched?.status && Boolean(formik.errors.status)}
                      />
                    )}
                  />
                </Grid>
                
              </Grid>
            </Grid>

            <Grid item xs={12} md={12}>
            <FieldArray name="variation">
              {({ remove }) => (
                <TableContainer component={Paper} sx={accountTableStyle}>
                  <Table stickyHeader>
                    <TableHead>
                      <TableRow>
                        <TableCell style={{ width: '1rem' }}>No</TableCell>
                        <TableCell>Gender</TableCell>
                        <TableCell>Age</TableCell>
                        <TableCell>Value</TableCell>
                        <TableCell>Actions</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {formik.values?.variation?.map((_, index) => (
                        <TableRow key={index}>
                          <TableCell
                            style={{
                              width: '1rem',
                              borderRight: '0px',
                              border: '0.0625rem solid rgb(231, 231, 231)',
                              padding: '6 10px',
                            }}
                            align="center"
                          >
                            {index + 1}
                          </TableCell>
                          <TableCell
                            style={{
                              borderRight: '0px',
                              border: '0.0625rem solid rgb(231, 231, 231)',
                              padding: '6 10px',
                            }}
                            align="center"
                          >
                            <Autocomplete
                                id="lab_test"
                                name={`variation[${index}].gender`}
                                options={["Male", "Female", "Other"]}
                                getOptionLabel={(option) => option}
                                value={formik.values.variation[index].gender}
                                onChange={(e,newValue) => {
                                  formik.setFieldValue(`variation[${index}].gender`, newValue);
                                  formik.handleChange(e);
                                  formik.setFieldTouched(`variation[${index}].gender`, true);
                                }}
                                size="small"
                                renderInput={(params) => (
                                  <TextField
                                    placeholder="Select Gender"
                                    size="small"
                                    {...params}
                                    InputLabelProps={{ shrink: true }}
                                    fullWidth
                                    label="Gender"
                                    error={formik.touched.variation?.[index]?.gender && Boolean(formik.errors.variation?.[index]?.gender)}
                                  />
                                )}
                              />
                            {/* {formik.touched.variation?.[index]?.gender &&
                              formik.errors.variation?.[index]?.gender && (
                                <div style={{ color: 'red', display: 'inline-block' }}>
                                  {formik.errors.variation?.[index]?.gender}
                                </div>
                              )} */}
                          </TableCell>
                          <TableCell
                            style={{
                              borderRight: '0px',
                              border: '0.0625rem solid rgb(231, 231, 231)',
                              padding: '6 10px',
                            }}
                            align="center"
                          >
                            <Slider
                              disableSwap
                              style={{
                                zIndex:'9999',
                                width: '90%',
                              }}
                              size="small"
                              value={[
                                Math.min(formik.values.variation[index].age_start_range, formik.values.variation[index].age_end_range),
                                Math.max(formik.values.variation[index].age_start_range, formik.values.variation[index].age_end_range)
                              ]}
                              step={5}
                              min={0}
                              max={100}
                              onChange={(e, newValue) => {
                                const [start, end] = newValue;
                                if (start <= end) {
                                  formik.setFieldValue(
                                    `variation[${index}].age_start_range`,
                                    start
                                  );
                                  formik.setFieldValue(
                                    `variation[${index}].age_end_range`,
                                    end
                                  );
                                }
                              }}
                              valueLabelDisplay="auto"
                              getOptionLabel={(option) => `${i18n.dir() === 'ltr' ? option?.title : option?.lab_test_arabic}`}
                            />
                            <TextField
                              size="small"
                              label="Age Range"
                              fullWidth
                              value={`${formik.values.variation[index].age_start_range} - ${formik.values.variation[index].age_end_range}`}
                              disabled
                            />
                          </TableCell>
                          <TableCell
                            style={{
                              borderRight: '0px',
                              border: '0.0625rem solid rgb(231, 231, 231)',
                              padding: '6 10px',
                            }}
                            align="center"
                          >
                            <Slider
                              disableSwap
                              style={{
                                zIndex:'9999',
                                width: '90%',
                              }}
                              size="small"
                              value={[
                                Math.min(formik.values.variation[index].value_start_range, formik.values.variation[index].value_end_range),
                                Math.max(formik.values.variation[index].value_start_range, formik.values.variation[index].value_end_range)
                              ]}
                              step={5}
                              min={0}
                              max={100}
                              onChange={(e, newValue) => {
                                const [start, end] = newValue;
                                if (start <= end) {
                                  formik.setFieldValue(
                                    `variation[${index}].value_start_range`,
                                    start
                                  );
                                  formik.setFieldValue(
                                    `variation[${index}].value_end_range`,
                                    end
                                  );
                                }
                              }}
                              valueLabelDisplay="auto"
                            />
                            <TextField
                              size="small"
                              label="Value Range"
                              fullWidth
                              value={`${formik.values.variation[index].value_start_range} - ${formik.values.variation[index].value_end_range}`}
                              disabled
                            />
                          </TableCell>
                          <TableCell
                            style={{
                              border: '0.0625rem solid rgb(231, 231, 231)',
                              padding: '6 10px',
                            }}
                            align="center"
                          >
                            <IconButton 
                              onClick={() => remove(index)}
                              disabled={formik.values?.variation?.length === 1}
                            >
                              <DeleteIcon fontSize="small" />
                            </IconButton>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>

                  <Grid
                    item
                    xs={12}
                    mt={2}
                    sx={{ display: 'flex', justifyContent: 'flex-start' }}
                  >
                    <Button variant="contained" onClick={handleAddRow}>
                      + Add Row
                    </Button>
                  </Grid>
                </TableContainer>
              )}
            </FieldArray>
            </Grid>

            <Grid item xs={12} pt={2} display={'flex'} justifyContent={'end'}>
              <Button
                sx={{ textTransform: 'none' }}
                variant="outlined"
                color="primary"
                onClick={() => {
                  navigate('/laboratory/investigation');
                }}
              >
                Cancel
              </Button>
              {/* <Button
                sx={{ textTransform: 'none', ml: 1 }}
                type="submit"
                variant="contained"
                color="primary"
                onClick={() => {
                  setIsRedirect(true);
                  formikTable.handleSubmit();
                }}
              >
                {investigationID ? 'Save' : 'Save And Close'}
              </Button> */}
              {/* {!investigationID && ( */}
                <Button
                  sx={{ textTransform: 'none', ml: 1 }}
                  type="submit"
                  variant="contained"
                  color="primary"
                  onClick={() => {
                    formikTable?.handleSubmit();
                  }}
                >
                  {!investigationID ? "Save" : "Update"}
                </Button>
              {/* )}   */}
            </Grid>
          </Grid>
        </form>
      </FormikProvider>
      </Box>
    </>
  );
};

export default AddEditInvestigation;
