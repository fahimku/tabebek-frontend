import React, { useState, useEffect, useRef } from 'react';
import { AccordionDetails, AccordionSummary, Box, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { AccordionStyle, boxWrapper, HeadTitle, InputWithDropDownWrapper } from '../../../../../services/shared/sharedStyle';
import { AddPackages, SubClassificationWiseServices, UpdatePackages, ViewSinglePackage } from '../config/OffersApi';
import { useNavigate, useParams } from 'react-router-dom';
import { handlePackageClone, handlePackageSingleServices, handleSinglePackage } from '../config/OffersSlice';
import { toast } from 'react-toastify';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { BUServiceClassification } from '../../services/config/ServicesApi';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { getDateFormate, getFixedAmount, getToday } from '../../../../../constants/helper';
import ServicesInPackageSideModal from './offer-detail/ServicesInPackageSideModal';
import AssignedServiceToPackageTable from './offer-detail/AssignedServiceToPackageTable';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import PackageActivityLogs from './PackageActivityLogs';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';

const OffersDetails = ({ handleChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef();
  const { id } = useParams();
  const [showInvestigation, setShowInvestigation] = useState(false);
  const { handleSubmit, control, reset, setValue, watch, setError, clearErrors } = useForm({
    defaultValues: {
      package_code: '',
      nphies_code: '',
      english_description: '',
      arabic_description: '',
      status: false,
      classification_id: null,
      sub_classification_id: null,
      gender: '',
      start_date: '',
      end_date: '',
      price: '',
      low_price: '',
      note: '',
      commission: '',
      discount_type: '%',
      discount: '',
      discount_amount: '',
      minmum_price: '',
      max_discount_type: '%',
      max_discount: 0,
      max_discount_amount: '',
      comment: '',
    },
  });
  const { serviceClassificationList } = useSelector((state) => state.ServiceSlice);
  const { singleOffer, singlePackageServices, isOfferClone, totalNetAmount, SubClasifWiseServicesList } = useSelector(
    (state) => state.OffersSlice
  );

  const [show, setShow] = useState(false);
  const [subClassificationList, setSubClassificationList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id || isOfferClone) {
      dispatch(ViewSinglePackage(id || isOfferClone))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            // console.log(data);
            setValue('offer_code', dataObj?.code);
            setValue('nphies_code', dataObj?.nphies_code);
            setValue('english_description', dataObj?.english_description);
            setValue('arabic_description', dataObj?.arabic_description);
            setValue('status', dataObj?.status ? 'Enabled' : 'Disabled');
            setValue('price', dataObj?.price);
            setValue('discount', dataObj?.discount);
            setValue('low_price', dataObj?.low_price);
            setValue('consent_form', dataObj?.consent_form);
            setValue('note', dataObj?.note);
            setValue('note', dataObj?.note);
            setValue('discount_type', dataObj?.discount_type || '%');
            setValue('discount', dataObj?.discount);
            setValue('discount_amount', dataObj?.discount_amount);
            setValue('gender', dataObj?.gender);
            setValue('commission', dataObj?.commission || '');
            setValue('start_date', new Date(dataObj?.start_date));
            setValue('end_date', new Date(dataObj?.end_date));

            dispatch(BUServiceClassification())
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  var findClassification = data?.data?.find((i) => i?.id === dataObj?.classification_id);
                  setValue('classification_id', findClassification);
                  setSubClassificationList(findClassification?.sub_classification);
                  setValue('sub_classification_id', dataObj?.sub_classification_information);
                }
              });

            const transformedData = transformObjData(dataObj);

            dispatch(
              handlePackageSingleServices({
                check: 'update',
                item: transformedData,
              })
            );
            // dispatch(
            //   handleServiceSingleInvestigation({
            //     check: 'calc',
            //     discAmt: false,
            //   })
            // );

            // dispatch(
            //   handlePackageSingleServices({
            //     check: 'update',
            //     item: dataObj.services,
            //   })
            // );
          }
        });
    }

    if (!id) {
      dispatch(BUServiceClassification());
      dispatch(handleSinglePackage());
      dispatch(RandomGeneratedCode('cashPackage'))
        .unwrap()
        .then((data) => {
          setValue('offer_code', data?.data?.data?.code);
        });
    }
  }, []);

  function transformObjData(objData) {
    return objData.services.map((service) => {
      if (service.lab_investigation && service.lab_investigation.length > 0) {
        // Transform each lab_investigation item
        const transformedLabInvestigation = service.lab_investigation.flatMap((lab) => {
          return lab.test_investigation.map((testInv) => ({
            id: testInv.service_investigate_id,
            investigation_id: testInv.investigation_id,
            service_investigate_id: testInv.service_investigate_id,
            price: testInv.price,
            discount_type: testInv.discount_type,
            discount: testInv.discount,
            discount_amount: testInv.discount_amount,
            net_amount: testInv.net_amount,
            code: testInv.code,
            title: testInv.title,
            sub_title: testInv.sub_title,
            actual_price: testInv.price,
            max_discount_type: testInv.max_discount_type,
            max_discount: testInv.max_discount,
            max_discount_amount: testInv.max_discount_amount,
            unit_type_id: testInv.unit_type_id,
            unit_type_information: testInv.unit_type_information,
            lab_test_title: lab.title,
            lab_test_id: lab.lab_test_id,
          }));
        });

        // Return the transformed service with the new lab_investigation structure
        return {
          id: service.id,
          code: service.code,
          nphies_code: service.nphies_code || '',
          english_description: service.english_description,
          arabic_description: service.arabic_description,
          service_type: 'Laboratory', // You can keep this dynamic if needed
          price: service.price,
          max_discount: service.max_discount,
          max_discount_amount: service.max_discount_amount,
          max_discount_type: service.max_discount_type || '%',
          discount: service.discount,
          discount_amount: service.discount_amount,
          discount_type: service.discount_type || '%',
          net_amount: service.net_amount,
          quantity: service.quantity || 1,
          lab_investigation: transformedLabInvestigation,
        };
      } else {
        // If no lab_investigation, return the service as is
        return {
          id: service.id,
          code: service.code,
          nphies_code: service.nphies_code || '',
          english_description: service.english_description,
          arabic_description: service.arabic_description,
          service_type: 'Service',
          price: service.price,
          max_discount: service.max_discount,
          max_discount_amount: service.max_discount_amount,
          max_discount_type: service.max_discount_type || null,
          discount: service.discount,
          discount_amount: service.discount_amount,
          discount_type: service.discount_type || '%',
          net_amount: service.net_amount,
          quantity: service.quantity || 1,
        };
      }
    });
  }

  const transformData = (data) => {
    console.log(data, 'currentItem');

    const groupedData = data.reduce((acc, currentItem) => {
      const {
        lab_test_id,
        id,
        service_investigate_id,
        investigation_id,
        price,
        discount_type,
        discount,
        discount_amount,
        net_amount,
      } = currentItem;

      const existingLabTest = acc.find((item) => item.lab_test_id === lab_test_id);

      const investigationData = {
        service_investigate_id: id,
        investigation_id: investigation_id,
        price: price,
        discount_type: discount_type || '%',
        discount: Number(discount) || 0,
        discount_amount: Number(discount_amount) || 0,
        net_amount: net_amount ? getFixedAmount(net_amount) : 0,
      };

      if (existingLabTest) {
        existingLabTest.test_investigation.push(investigationData);
      } else {
        acc.push({
          lab_test_id,
          test_investigation: [investigationData],
        });
      }

      return acc;
    }, []);

    return groupedData;
  };

  const handlePackage = (data) => {
    console.log('hello ->');
    var newArr = [];
    let lab_investigation;
    singlePackageServices?.map((i) => {
      if (i.lab_investigation?.length) {
        lab_investigation = transformData(i.lab_investigation);
      }
      const newItem = {
        id: i?.id,
        discount: i?.discount,
        price: parseFloat(i?.price) || 0,
        discount_amount: i?.discount_amount,
        net_amount: getFixedAmount(i?.net_amount || 0),
        quantity: i?.quantity,
        discount_type: i?.discount_type || '%',
      };

      // Add lab_investigation only if it exists
      if (lab_investigation) {
        newItem.lab_investigation = lab_investigation;
      }
      newArr.push(newItem);
    });

    data.classification_id = data?.classification_id?.id;
    data.sub_classification_id = data?.sub_classification_id?.id;
    data.services = newArr;
    data.status = data?.status === 'Enabled' ? true : false;
    data.price = getFixedAmount(totalNetAmount || 0) || watch('price');
    data.start_date = getDateFormate(data?.start_date);
    data.end_date = getDateFormate(data?.end_date);
    data.comment = data?.comment || '';
    data.activity_log = '';

    const body = {
      id,
      type: 'package',
      data,
    };

    if (singlePackageServices?.length !== 0) {
      if (id) {
        dispatch(UpdatePackages(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              dispatch(ViewSinglePackage(data?.data?.id));
              // handleReset();
              setValue('comment', '');
            }
          });
      } else {
        dispatch(AddPackages(body.data))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              // handleReset();
              setValue('comment', '');
              goToNextStep(data?.data?.id);
            }
          });
      }
    } else {
      toast.warning('Please select at least one service.');
    }
  };

  const goToNextStep = (id) => {
    navigate(`/services/packages/update/${id}`, { replace: true });
    handleChange('', 2);
  };

  const handleReset = (id) => {
    reset();
    setValue('comment', '');
    dispatch(handlePackageClone(null));
    dispatch(
      handlePackageSingleServices({
        check: 'reset',
      })
    );
    // navigate(`/services/packages/update/${id}`, { replace: true });
    // handleChange('', 2);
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

  const handleMaxDiscType = (type) => {
    if (type === '%') {
      handleServiceCal('max_disc_percent');
    } else if (type === 'AMT') {
      handleServiceCal('max_disc_amt');
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleDiscount = (newValue) => {
    let val = parseInt(newValue);
    let maxDisc = parseInt(watch('max_discount'));
    //&& newValue.charAt(0) !== '-'
    if (val > 0 && val <= maxDisc) {
      setValue('discount', newValue);
      handleServiceCal('disc_percent');
    } else {
      setValue('discount', 0);
      handleServiceCal('disc_percent');
    }
  };

  const handleDiscAmount = (newValue) => {
    var val = parseInt(newValue);
    var maxDiscAmt = parseInt(watch('max_discount_amount'));
    if (val <= maxDiscAmt) {
      setValue('discount_amount', newValue);
      handleServiceCal('disc_amt');
    } else {
      setValue('discount_amount', 0);
      handleServiceCal('disc_amt');
    }
  };
  return (
    <>
      <Box
        sx={boxWrapper}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handlePackage(data))}
        onReset={() => handleReset()}
      >
        <Grid container spacing={2} marginTop>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="offer_code"
              label={t('Offer Code')}
              isRequired={true}
              disabled={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiTextField
              name="nphies_code"
              isRequired={false}
              label={t('Nphies Code')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */}
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="english_description"
              label={t('Offer Desc English')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="arabic_description"
              label={t('Offer Desc Arabic')}
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="classification_id"
              label={t('Classification')}
              isRequired={true}
              control={control}
              list={serviceClassificationList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              getOptionLabel={(option) => option.name || ''}
              changehandler={(data) => {
                setSubClassificationList(data?.sub_classification);
                setValue('sub_classification_id', data?.sub_classification[0]);
                dispatch(
                  handlePackageSingleServices({
                    check: 'reset',
                  })
                );
              }}
              // onOpen={() => {
              //   dispatch(BUServiceClassification());
              // }}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sub_classification_id"
              label={t('Sub Classification')}
              isRequired={true}
              disabled={!watch('classification_id')?.id}
              control={control}
              list={subClassificationList}
              isOptionEqualToValue={(option, value) => option?.id === value?.id}
              changehandler={(newValue) => {
                if (newValue) {
                  // clearErrors('sub_classification_id');
                  dispatch(
                    handlePackageSingleServices({
                      check: 'reset',
                    })
                  );
                }
              }}
              getOptionLabel={(option) => option?.name || ''}
              rules={{
                required: true,
              }}
            />
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiSelect
              name="status"
              label={t('Status')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            >
              <MenuItem value="">Choose</MenuItem>
              {packageStatus?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid> */}
          <Grid item xs={12} md={3}>
            <MuiSelect
              name="gender"
              label={t('Applies To Gender')}
              isRequired={true}
              control={control}
              rules={{
                required: true,
              }}
            >
              <MenuItem value="">Choose</MenuItem>
              {genderList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiTextField
              name="price"
              label={t('Price')}
              type="number"
              disabled={true}
              inputValue={getFixedAmount(totalNetAmount || 0)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="low_price"
              label={t('Low Price')}
              control={control}
              rules={{
                required: false,
                pattern: {
                  value: /^(0|[1-9]\d*)(\.\d+)?$/,
                  message: 'please add between 0 and 100',
                },
              }}
            />
          </Grid> */}
          <Grid item xs={12} md={3}>
            <CustomDatePicker
              label="Start Date"
              selected={watch('start_date')}
              onChange={(date) => setValue('start_date', date)}
            />
            {/* <MuiDatePicker
              name="start_date"
              ispast={true}
              label={t('Start Date')}
              isRequired={true}
              maxDate={watch('end_date')}
              control={control}
              rules={{
                required: true,
              }}
            /> */}
          </Grid>
          <Grid item xs={12} md={3}>
            <CustomDatePicker
              label={t('End Date')}
              selected={watch('end_date')}
              onChange={(date) => setValue('end_date', date)}
            />
            {/* <MuiDatePicker
              name="end_date"
              ispast={true}
              isRequired={true}
              minDate={watch('start_date')}
              control={control}
              rules={{
                required: true,
              }}
            /> */}
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiTextField name="commission" label={t('Commission')} control={control} />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              name="note"
              label={t('Note')}
              rows={2}
              multiline={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid> */}
          <Grid item xs={12} md={3}>
            <InputWithDropDownWrapper isStyle={false}>
              <MuiTextField
                name="discount"
                label={`${t('max_discount')}(${watch('max_discount_type')})`}
                inputValue={Number(
                  getFixedAmount(
                    watch('max_discount_type') === '%' ? watch('max_discount') : watch('max_discount_amount')
                  )
                ).toString()}
                type="number"
                readOnly={showInvestigation ? true : false}
                // disabled={showInvestigation ? true : false}
                changehandler={(newValue) => handleMaxDiscValue(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              >
                {watch('max_discount_type') === '%' && (
                  <ShowInfoIcon title="Maximum 100% discount can be used on this service, which shall be added as per the user's permission." />
                )}
              </MuiTextField>
              <Box className="discDropDown">
                <MuiSelect
                  label=""
                  name="max_discount_type"
                  disabled={showInvestigation ? true : false}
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
          <Grid item md={9} xs={false} />
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn
              variant="outlined"
              type="button"
              width="8rem"
              marginLeft="0"
              startIcon={<AddIcon />}
              text={t('add_item')}
              onClick={() => {
                if (watch('sub_classification_id')?.id) {
                  dispatch(SubClassificationWiseServices(watch('sub_classification_id')?.id));
                  setShow(true);
                } else {
                  setError('sub_classification_id', true);
                }
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <AssignedServiceToPackageTable tableData={singlePackageServices} />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn text={t('Cancel')} color="btnColor" type="reset" />
            <MuiSubmitBtn variant="contained" text={t('save')} type="submit" />
          </Grid>
          <Grid item xs={12}>
            <AccordionStyle>
              <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
                <HeadTitle>{t('comments_and_logs')}</HeadTitle>
              </AccordionSummary>
              <AccordionDetails>
                <MuiTextField
                  name="comment"
                  label={t('comment')}
                  rows={3}
                  multiline={true}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
                <PackageActivityLogs logsData={singleOffer?.package_log || []} />
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        </Grid>
      </Box>
      {show && (
        <ServicesInPackageSideModal tableData={SubClasifWiseServicesList} open={show} close={() => setShow(false)} />
      )}
    </>
  );
};

export default OffersDetails;

const packageStatus = ['Enabled', 'Disabled'];
const genderList = ['Male', 'Female', 'Both'];
