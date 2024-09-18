import React, { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import DeleteIcon from '@mui/icons-material/Delete';

import {
  Box,
  Button,
  Grid,
  IconButton,
  Table, TableBody, TableCell, TableRow, TableContainer, Paper, Slider,TableHead,
  MenuItem
} from '@mui/material';
import { HeadTitle, InputWithDropDownWrapper, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import { AddInvestigation, GetInvestigationSearchList, UpdateInvestigation, ViewInvestigation } from '../config/LaboratorySettingApi';
import { accountTableStyle } from 'src/features/accounts/styles';
import { useForm } from 'react-hook-form';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiSelect from 'src/components/form/MuiSelect';
import { getFixedAmount } from 'src/constants/helper';
import { toast } from 'react-toastify';

const AddEditInvestigation = ({ show, mode }) => {
  const { id: investigationID } = useParams();
  
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [labTestListOptions, setLabTestListOptions] = useState([]);
  const [unitTestListOptions, setUnitTestListOptions] = useState([]);

  const { 
    investigationSingleObj : singleInvestigation
  } = useSelector((state) => state.LaboratorySettingSliceSlice);
  
  const navigate = useNavigate();

  const { handleSubmit, control, reset, setValue, watch, getValues, trigger } = useForm({
    defaultValues: {
      title: '',
      sub_title: '',
      unit_type: null,
      lab_test: null,
      price: '',
      status: true,
      max_discount_type: '%',
      max_discount: '',
      max_discount_amount: '',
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
  });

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
      setValue('title', singleInvestigation?.title || '');
      setValue('sub_title', singleInvestigation?.sub_title || '');
      setValue('unit_type', singleInvestigation?.unit_type_information || null);
      setValue('lab_test', singleInvestigation?.lab_test_information || null);
      setValue('price', singleInvestigation?.price || '');
      setValue('max_discount_type', singleInvestigation?.max_discount_type || '%');
      setValue('max_discount', singleInvestigation?.max_discount);
      setValue('max_discount_amount', singleInvestigation?.max_discount_amount);
      setValue('status', singleInvestigation?.status);
      setValue('variation', singleInvestigation?.variation || [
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

  const handleAddUpdateInvestigation = (data) => {
    const obj = {
      title: data?.title,
      sub_title: data?.sub_title,
      lab_test_id: data?.lab_test?.id,
      unit_type_id: data?.unit_type?.id,
      price: data.price,
      max_discount: Number(data?.max_discount || 0),
      max_discount_amount: Number(data?.max_discount_amount || 0),
      max_discount_type: data?.max_discount_type || '%',
      status: data?.status,
      variation: data?.variation, 
    };
    
    dispatch(!investigationID ? AddInvestigation(obj) : UpdateInvestigation({ id: singleInvestigation?.id, data: obj }))
      .unwrap()
      .then(({ data: { success } }) => {
        if (success) {
          // if (isRedirect) {
            return navigate('/laboratory/investigation');
          // }
        }
      });    
  };

  const handleAddRow = async () => {
    const isValid = await trigger('variation');

    if (isValid) {
      // Add new row only if validation is successful
      setValue('variation', [
        ...watch('variation'),
        {
          gender: '',
          age_start_range: 0,
          age_end_range: 100,
          value_start_range: 0,
          value_end_range: 100,
        },
      ]);
    } else {
      console.log('Validation failed');
    }
  };

  const handleReset = () => {
    reset();
    navigate('/laboratory/investigation');
  };

   const handleRemoveRow = (index) => {
    const updatedVariations = watch('variation')?.filter((_, i) => i !== index);
    setValue('variation', updatedVariations);
  };

  const handleMaxDiscount = (newValue) => {
    var val = parseInt(newValue);
    //&& newValue.charAt(0) !== '-'
    if (val <= 100 && val > 0 && watch('price') > 0) {
      setValue('max_discount', newValue);
      handleServiceCal('max_disc_percent');
    } else {
      setValue('max_discount', 0);
      handleServiceCal('max_disc_percent');
    }
  };

  const handleMaxDiscAmount = (newValue) => {
    var val = parseInt(newValue);
    var priceVal = parseInt(watch('price'));
    if (val <= priceVal) {
      setValue('max_discount_amount', newValue);
      handleServiceCal('max_disc_amt');
    } else {
      setValue('max_discount_amount', priceVal);
      handleServiceCal('max_disc_amt');
    }
  };

  const handleMaxDiscValue = (newValue) => {
    if (watch('max_discount_type') === '%') {
      handleMaxDiscount(newValue);
    } else if (watch('max_discount_type') === 'AMT') {
      handleMaxDiscAmount(newValue);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleServiceCal = (type) => {
    var maxPrice = Number(watch('price'));
    if (maxPrice > 0) {
      var maxDisc = watch('max_discount');
      var maxDicAmt = watch('max_discount_amount');
      var discInPercent = watch('discount');
      var discAmt = watch('discount_amount');

      setValue('net_amount', maxPrice);
      switch (type) {
        case 'max_disc_percent':
          var newDiscAmt = (maxDisc / 100) * maxPrice;
          var minValue = maxPrice - parseFloat(newDiscAmt);
          setValue('minmum_price', minValue?.toFixed(2));
          setValue('max_discount_amount', newDiscAmt?.toFixed(2));
          setValue('discount', 0);
          setValue('discount_amount', 0);
          break;
        case 'max_disc_amt':
          var newMaxDisc = (maxDicAmt / maxPrice) * 100;
          var minValue = maxPrice - maxDicAmt;
          setValue('minmum_price', minValue?.toFixed(2));
          setValue('max_discount', newMaxDisc?.toFixed(2));
          setValue('discount', 0);
          setValue('discount_amount', 0);
          break;
        case 'disc_percent':
          var newDiscAmt = (maxPrice * discInPercent) / 100;
          var netValue = maxPrice - parseFloat(newDiscAmt);
          setValue('discount_amount', newDiscAmt?.toFixed(2));
          setValue('net_amount', netValue?.toFixed(2));
          break;
        case 'disc_amt':
          var newDiscount = (discAmt / maxPrice) * 100;
          var netValue = maxPrice - discAmt;
          setValue('discount', newDiscount?.toFixed(2));
          setValue('net_amount', netValue?.toFixed(2));
          break;
      }
    } else {
      toast.warn('price should not be 0');
    }

    // setValue("minmum_price", maxPrice - newAmount);
  };

  const handleMaxDiscType = (type) => {
    if (type === '%') {
      handleServiceCal('max_disc_percent');
    } else if (type === 'AMT') {
      handleServiceCal('max_disc_amt');
    } else {
      console.log('Something went wrong.');
    }
  };
  
  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/laboratory/investigation" />
          {investigationID ? 'update investigation' : 'add investigation'}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={boxWrapper}>
          <Grid 
            container
            marginTop
            spacing={2}
            component="form"
            noValidate
            onSubmit={handleSubmit(handleAddUpdateInvestigation)}
            onReset={() => handleReset()}
          >
            <Grid item md={12} xs={12} spacing={2} marginTop={2}>
              <Grid container spacing={2}>
                <Grid item xs={12} md={6}>
                  {/* <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="title"
                    name="title"
                    label={
                      <span>
                        Name <span style={{ color: formik?.touched?.title && Boolean(formik?.errors?.title) && "red" }}>*</span>
                      </span>
                    }
                    value={formik?.values?.title}
                    onChange={formik?.handleChange}
                    error={formik?.touched?.title && Boolean(formik?.errors?.title)}
                  /> */}
                  <MuiTextField
                    name="title"
                    label={t('Name')}
                    isRequired={true}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={6}>
                  {/* <TextField
                    size="small"
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="sub_title"
                    name="sub_title"
                    label="Other Name"
                    value={formik?.values?.sub_title}
                    onChange={formik?.handleChange}
                    error={formik?.touched?.sub_title && Boolean(formik?.errors?.sub_title)}
                  /> */}
                  <MuiTextField
                    name="sub_title"
                    label={t('Other Name')}
                    control={control}
                  />
                </Grid>
                
                <Grid item xs={12} md={6}>
                    <MuiAutoComplete
                      name="lab_test"
                      label={t('Lab Test')}
                      isRequired={true}
                      list={labTestListOptions?.data || []}
                      getOptionLabel={(option) => option.title || ''}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                </Grid>
                <Grid item xs={12} md={6}>
                  {/* <Autocomplete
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
                        label={
                          <span>
                            Unit Type <span style={{ color: formik?.touched?.unit_type && Boolean(formik?.errors?.unit_type) && "red" }}>*</span>
                          </span>
                        }
                        error={formik?.touched?.unit_type && Boolean(formik?.errors?.unit_type)}
                      />
                    )}
                    /> */}
                    <MuiAutoComplete
                      name="unit_type"
                      label={t('Unit Type')}
                      isRequired={true}
                      list={unitTestListOptions?.data || []}
                      getOptionLabel={(option) => option.title || ''}
                      control={control}
                      rules={{
                        required: true,
                      }}
                    />
                 
                </Grid>
                <Grid item xs={12} md={4}>
                  {/* <TextField
                    size="small"
                    type='number'
                    InputLabelProps={{ shrink: true }}
                    fullWidth
                    id="price"
                    name="price"
                    label={
                      <span>
                        Price <span style={{ color: formik?.touched?.price && Boolean(formik?.errors?.price) && "red" }}>*</span>
                      </span>
                    }
                    // value={formik.values?.price?.replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',')}
                    value={formik?.values?.price}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/[^0-9.]/g, '');
                      formik.setFieldValue(`price`, e.target.value);
                    }}
                    error={formik?.touched.price && Boolean(formik?.errors.price)}
                  /> */}
                  <MuiTextField
                    name="price"
                    label={t('Price')}
                    isRequired={true}
                    type="number"
                    changehandler={(newValue) => {
                      if (Number(newValue) > 0) {
                        setValue('price', newValue);
                        handleServiceCal('max_disc_percent');
                      } else {
                        setValue('price', 0);
                      }
                    }}
                    control={control}
                    rules={{
                      required: true,
                    }}
                  />
                </Grid>
                <Grid item xs={12} md={4}>
                  <InputWithDropDownWrapper isStyle={false}>
                    <MuiTextField
                      name="max_discount"
                      label={`${t('max_discount')}(${watch('max_discount_type')})`}
                      inputValue={Number(
                        getFixedAmount(
                          watch('max_discount_type') === '%' ? watch('max_discount') : watch('max_discount_amount')
                        )
                      ).toString()}
                      type="number"
                      changehandler={(newValue) => handleMaxDiscValue(newValue)}
                      control={control}
                      rules={{
                        required: false,
                      }}
                    >
                      {/* {watch('max_discount_type') === '%' && (
                        <ShowInfoIcon title="Maximum 100% discount can be used on this service, which shall be added as per the user's permission." />
                      )} */}
                    </MuiTextField>
                    <Box className="discDropDown">
                      <MuiSelect
                        label=""
                        name="max_discount_type"
                        changeHandler={(newValue) => handleMaxDiscType(newValue)}
                        control={control}
                        rules={{
                          required: false,
                        }}
                      >
                        {['%', 'AMT'].map((option) => (
                          <MenuItem key={option} value={option}>
                            {option}
                          </MenuItem>
                        ))}
                      </MuiSelect>
                    </Box>
                  </InputWithDropDownWrapper>
                </Grid>
                <Grid item xs={12} md={4}>
                  <MuiSelect
                    name="status"
                    label={"Status"}
                    defaultValue={watch('status')}
                    control={control}
                    rules={{
                      required: false,
                    }}
                  >
                    <MenuItem value={true}>Active</MenuItem>
                    <MenuItem value={false}>In-Active</MenuItem>
                  </MuiSelect>
                </Grid>
                
              </Grid>
            </Grid>

            <Grid item xs={12} md={12}>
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
                        {getValues("variation")?.map((_, index) => (
                          <TableRow key={index}>
                            <TableCell
                              style={{
                                width: '1rem',
                                borderRight: '0px',
                                border: '0.0625rem solid rgb(231, 231, 231)',
                                padding: '10px 10px',
                              }}
                              align="center"
                            >
                              {index + 1}
                            </TableCell>
                            <TableCell
                              style={{
                                borderRight: '0px',
                                border: '0.0625rem solid rgb(231, 231, 231)',
                                padding: '10px 10px',
                              }}
                              align="center"
                            >
                                <MuiAutoComplete
                                  key={watch('variation')[index].id}
                                  label={t('Gender')}
                                  id="lab_test"
                                  name={`variation[${index}].gender`}
                                  getOptionLabel={(option) => option}
                                  isRequired={true}
                                  list={genderList}
                                  changehandler={(data) => {
                                    // setValue({`variation[${index}].gender`}, null)
                                    // setSubClassificationList(data?.sub_classification);
                                  }}
                                  control={control}
                                  rules={{
                                    required: true,
                                  }}
                                />
                              
                            </TableCell>
                            <TableCell
                              style={{
                                borderRight: '0px',
                                border: '0.0625rem solid rgb(231, 231, 231)',
                                padding: '6 10px',
                                width: "300px"
                              }}
                              align="center"
                            >
                              <Grid container spacing={1} alignItems="center">
                              <Grid item xs>
                              <Slider
                                disableSwap
                                fullWidth
                                style={{
                                  zIndex:'9999',
                                  width: '90%',
                                  height: 4,
                                }}
                                size="small"
                                value={[
                                  Math.min(watch('variation')[index].age_start_range, watch('variation')[index].age_end_range),
                                  Math.max(watch('variation')[index].age_start_range, watch('variation')[index].age_end_range)
                                ]}
                                step={5}
                                min={0}
                                max={100}
                                onChange={(e, newValue) => {
                                  const [start, end] = newValue;
                                  if (start <= end) {
                                    setValue(
                                      `variation[${index}].age_start_range`,
                                      start
                                    );
                                    setValue(
                                      `variation[${index}].age_end_range`,
                                      end
                                    );
                                  }
                                }}
                                valueLabelDisplay="auto"
                                sx={{
                                  '& .MuiSlider-thumb': {
                                    width: 14, 
                                    height: 14,
                                    
                                    marginRight: '-12px', 
                                  },
                                  '& .MuiSlider-rail': {
                                    height: 4, 
                                  },
                                  '& .MuiSlider-track': {
                                    height: 4,
                                  },
                                }}
                              />
                              </Grid>
                              <Grid item>
                              {watch('variation')[index].age_start_range} - {watch('variation')[index].age_end_range}
                              </Grid>
                              </Grid>
                            </TableCell>
                            <TableCell
                              style={{
                                borderRight: '0px',
                                border: '0.0625rem solid rgb(231, 231, 231)',
                                padding: '6 10px',
                                width: "300px"
                              }}
                              align="center"
                            >
                              <Grid container spacing={1} alignItems="center">
                              <Grid item xs alignItems="center">
                              <Slider
                                disableSwap
                                fullWidth
                                style={{
                                  zIndex:'9999',
                                  width: '90%',
                                  height: 4,
                                }}
                                size="small"
                                value={[
                                  Math.min(watch('variation')[index].value_start_range, watch('variation')[index].value_end_range),
                                  Math.max(watch('variation')[index].value_start_range, watch('variation')[index].value_end_range)
                                ]}
                                step={5}
                                min={0}
                                max={100}
                                onChange={(e, newValue) => {
                                  const [start, end] = newValue;
                                  if (start <= end) {
                                    setValue(
                                      `variation[${index}].value_start_range`,
                                      start
                                    );
                                    setValue(
                                      `variation[${index}].value_end_range`,
                                      end
                                    );
                                  }
                                }}
                                valueLabelDisplay="auto"
                                sx={{
                                  '& .MuiSlider-thumb': {
                                    width: 14, 
                                    height: 14,
                                    
                                    marginRight: '-12px', 
                                  },
                                  '& .MuiSlider-rail': {
                                    height: 4, 
                                  },
                                  '& .MuiSlider-track': {
                                    height: 4,
                                  },
                                }}
                              />
                              </Grid>
                              <Grid item>
                              {watch('variation')[index].value_start_range} - {watch('variation')[index].value_end_range}
                              </Grid>
                              </Grid>
                              
                            </TableCell>
                      
                            <TableCell
                              style={{
                                border: '0.0625rem solid rgb(231, 231, 231)',
                                padding: '6 10px',
                              }}
                              align="center"
                            >
                              <IconButton 
                                onClick={() => handleRemoveRow(index)}
                                disabled={watch('variation')?.length === 1}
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
            </Grid> 

          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn type="button" text={t('Cancel')} color="btnColor" onClick={() => handleReset()} />
            <MuiSubmitBtn variant="contained" text={t('Save')} />
          </Grid>

          </Grid>
      </Box>
    </>
  );
};

export default AddEditInvestigation;

const genderList = ["Male", "Female", "Other"];