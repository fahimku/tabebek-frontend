import React, { useEffect, useState } from 'react';
import { AccordionDetails, AccordionSummary, Box, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import {
  AddServices,
  BUServiceClassification,
  BusinessUnitTax,
  labInvestigationListInServices,
  ServiceType,
  UpdateServices,
  ViewSingleService,
} from '../config/ServicesApi';
import { useNavigate, useParams } from 'react-router-dom';
import { handleServiceClone, handleServiceSingleInvestigation, handleSingleService } from '../config/ServiceSlice';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { toast } from 'react-toastify';
import { getFixedAmount, toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import { AccordionStyle, boxWrapper, HeadTitle, InputWithDropDownWrapper } from 'src/services/shared/sharedStyle';
// import { urlPattern } from 'src/utils/urlValidation';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';
import CustomDatePicker from 'src/components/form/ReactDatePicker';
import moment from 'moment';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InvestigationInServiceSideModal from './InvestigationInServiceSideModal';
import AssignedInvestigationToServiceTable from './AssignedInvestigationToServiceTable';
import { GetInvestigationSearchList } from 'src/features/laboratory/config/LaboratorySettingApi';
import ServicesActivityLogs from './ServicesActivityLogs';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';

const ServiceDetails = ({ setAddedRecord, addedRecord, handleChange, setIsEnableForClService }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const {
    handleSubmit,
    control,
    reset,
    setValue,
    watch,
    getValues,
    setError,
    clearErrors,
    formState: { errors },
  } = useForm({
    defaultValues: {
      english_description: '',
      arabic_description: '',
      // nphies_code: '',
      service_type: '',
      classification_id: '',
      sub_classification_id: '',
      service_duration: '',
      price: '',
      discount_type: '%',
      discount: '',
      discount_amount: '',
      minmum_price: '',
      max_discount_type: '%',
      max_discount: 0,
      max_discount_amount: '',
      net_amount: '',
      cost_price: '',
      tax_id: '',
      no_of_session: '1',
      start_date: '',
      end_date: '',
      commission: '',
      special_code: '',
      sample_type_id: '',
      comment: '',
    },
  });
  const {
    isServiceClone,
    servicetypeList,
    serviceClassificationList,
    businessUnitTaxList,
    labInvestigationServicesList,
    singleServiceInvestigation,
    totalNetAmount,
    singleService,
  } = useSelector((state) => state.ServiceSlice);

  const [subClassificationList, setSubClassificationList] = useState([]);
  const [show, setShow] = useState(false);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(50);
  const [loading, setLoading] = useState(true);
  const [showInvestigation, setShowInvestigation] = useState(false);
  const [sampleTypeListOptions, setSampleTypeListOptions] = useState([]);

  useEffect(() => {
    dispatch(BUServiceClassification());
    if (id || isServiceClone) {
      dispatch(ViewSingleService(id || isServiceClone))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            if (id) setValue('service_code', dataObj?.code);
            // setValue('nphies_code', dataObj?.nphies_code);
            setValue('english_description', dataObj?.english_description);
            setValue('arabic_description', dataObj?.arabic_description);
            setValue('service_duration', toSeconds(dataObj?.service_duration) / 60);
            setValue('price', dataObj?.price);
            setValue('max_discount_type', dataObj?.max_discount_type || '%');
            setValue('max_discount', dataObj?.max_discount);
            setValue('max_discount_amount', dataObj?.max_discount_amount);
            setValue('minmum_price', dataObj?.minmum_price);
            setValue('discount_type', dataObj?.discount_type || '%');
            setValue('discount', dataObj?.discount);
            setValue('discount_amount', dataObj?.discount_amount);
            setValue('net_amount', dataObj?.net_amount);
            setValue('cost_price', dataObj?.cost_price);
            setValue('no_of_session', dataObj?.no_of_session);
            setValue('start_date', dataObj?.start_date);
            setValue('end_date', dataObj?.end_date);
            setValue('commission', dataObj?.commission);
            setValue('special_code', dataObj?.special_code || '');
            setValue('classification_id', dataObj?.classification_information);
            setValue('sub_classification_id', dataObj?.sub_classification_information);
            setValue('special_url', dataObj?.special_url || '');
            setValue('sample_type', dataObj?.sample_type_information || '');

            dispatch(BusinessUnitTax())
              ?.unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  var findTax = data?.data?.find((i) => i?.id === dataObj?.tax_information?.id);
                  setValue('tax_id', findTax);
                }
              });

            dispatch(ServiceType())
              ?.unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  var findtype = data?.data?.find((i) => i?.title === dataObj?.service_type);
                  setValue('service_type', findtype);
                }
              });

            if (dataObj?.service_type === 'Laboratory') {
              setShowInvestigation(true);
              const transformedData = dataObj?.lab_investigation.flatMap((labTest) =>
                labTest.test_investigation.map((investigation) => ({
                  id: investigation.id,
                  investigation_id: investigation.investigation_id,
                  code: investigation.code,
                  title: investigation.title,
                  sub_title: investigation.sub_title,
                  lab_test_id: labTest.lab_test_id,
                  unit_type_id: investigation.unit_type_id,
                  price: investigation.price,
                  unit_type_information: investigation.unit_type_information,
                  lab_test_information: {
                    id: labTest.lab_test_id,
                    code: labTest.code,
                    title: labTest.title,
                    sub_title: labTest.sub_title,
                  },
                  quantity: 1,
                  discount_type: investigation.discount_type,
                  discount: investigation.discount,
                  discount_amount: investigation.discount_amount,
                  max_discount_amount: investigation?.max_discount_amount,
                  max_discount: investigation?.max_discount,
                  net_amount: investigation.net_amount,
                  // net_amount: investigation.discount !== 0 ? investigation.price - (investigation.price * (investigation.discount / 100)) : 0
                }))
              );
              dispatch(
                handleServiceSingleInvestigation({
                  check: 'update',
                  item: transformedData,
                })
              );
              dispatch(
                handleServiceSingleInvestigation({
                  check: 'calc',
                  discAmt: false,
                })
              );
            }
          }
        });
    } else {
      dispatch(ServiceType());
      dispatch(BusinessUnitTax());
      // fetchInvestigationList();
      dispatch(handleSingleService(null));
    }
    dispatch(GetInvestigationSearchList('Sample Type'))
      .unwrap()
      .then(({ data }) => {
        if (data.success) {
          setSampleTypeListOptions(data);
        }
      });
    if (!id) {
      dispatch(RandomGeneratedCode('inventoryService'))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) setValue('service_code', data?.data?.code);
        });
    }
  }, []);

  useEffect(() => {
    if (singleServiceInvestigation.length) {
      const totalPrice = singleServiceInvestigation?.reduce((sum, item) => sum + Number(item.price), 0);
      const totalDiscount = singleServiceInvestigation?.reduce((sum, item) => sum + Number(item.discount), 0);
      const totalMaxDiscount = singleServiceInvestigation?.reduce((sum, item) => sum + Number(item.discount_amount), 0);
      const totalMaxDiscountAmount = singleServiceInvestigation?.reduce(
        (sum, item) => sum + Number(item.max_discount_amount),
        0
      );
      // setValue('price', totalPrice);
      setValue('price', totalPrice);
      setValue('max_discount', totalMaxDiscount);
      setValue('max_discount_amount', totalMaxDiscountAmount);
      setValue('discount', totalDiscount);
      setValue('net_amount', totalNetAmount);
    } else {
      // setValue('price', undefined);
      // setValue('max_discount', 0);
      // setValue('max_discount_amount', 0);
      // setValue('discount', 0);
    }
  }, [singleServiceInvestigation]);

  const fetchInvestigationList = (query = '') => {
    setLoading(true);
    dispatch(
      labInvestigationListInServices({
        search: query || '',
        start_point: page,
        limit: rowsPerPage,
        lab_test_id: '',
        unit_type_id: '',
        service_type_id: watch('sample_type')?.id,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setLoading(false);
          // setTotalRows(data?.total_rows);
        }
      });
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

  const handleDiscValue = (newValue) => {
    if (watch('discount_type') === '%') {
      handleDiscount(newValue);
    } else if (watch('discount_type') === 'AMT') {
      handleDiscAmount(newValue);
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleDiscType = (type) => {
    if (type === '%') {
      handleServiceCal('disc_percent');
    } else if (type === 'AMT') {
      handleServiceCal('disc_amt');
    } else {
      console.log('Something went wrong.');
    }
  };

  const handleServiceType = (data) => {
    if (data.title === 'Laboratory') {
      setShowInvestigation(true);
    } else {
      setShowInvestigation(false);
      dispatch(
        handleServiceSingleInvestigation({
          check: 'reset',
        })
      );
    }
  };

  const transformData = (data) => {
    const groupedData = data.reduce((acc, currentItem) => {
      const { lab_test_id, id, investigation_id, price, discount_type, discount, discount_amount, net_amount } =
        currentItem;

      const existingLabTest = acc.find((item) => item.lab_test_id === lab_test_id);

      const investigationData = {
        investigation_id: investigation_id ? investigation_id : id,
        price,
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

  const handleAddUpdateService = (data) => {
    if (data?.end_date && !data?.start_date) {
      toast.warning('Please , select the start date');
      return;
    }

    const lab_investigation = transformData(singleServiceInvestigation);
    const body = {
      id,
      data: {
        nphies_code: data?.nphies_code || '',
        english_description: data?.english_description || '',
        arabic_description: data?.arabic_description || '',
        service_type: data?.service_type?.title || '',
        sample_type_id: data?.sample_type?.id || '',
        classification_id: data?.classification_id?.id,
        sub_classification_id: data?.sub_classification_id?.id,
        service_duration: toHoursAndMinutes(data?.service_duration * 60),
        price: data?.price,
        max_discount_type: data?.max_discount_type || '%',
        max_discount: Number(data?.max_discount)?.toFixed(2),
        max_discount_amount: Number(data?.max_discount_amount)?.toFixed(2),
        discount_type: data?.discount_type || '%',
        discount: Number(data?.discount)?.toFixed(2),
        discount_amount: Number(data?.discount_amount)?.toFixed(2),
        minmum_price: Number(data?.minmum_price)?.toFixed(2),
        net_amount: Number(data?.net_amount)?.toFixed(2),
        cost_price: data?.cost_price || 0,
        tax_id: data?.tax_id?.id,
        no_of_session: data?.no_of_session || '',
        start_date: data?.start_date ? moment(data?.start_date).format('DD-MM-YYYY') : '',
        end_date: data?.end_date ? moment(data?.end_date).format('DD-MM-YYYY') : '',
        commission: data?.commission || '',
        special_code: data?.special_code || '',
        special_url: data?.special_url || '',
        lab_investigation: showInvestigation ? lab_investigation || [] : undefined,
        comment: data?.comment || '',
        activity_log: '',
      },
    };

    if (id) {
      dispatch(UpdateServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // handleReset();
            setValue('comment', '');
            dispatch(handleServiceClone(null));
            dispatch(ViewSingleService(data?.data?.id));
          }
        });
    } else {
      dispatch(AddServices(body.data))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsEnableForClService((o) => !o);
            setAddedRecord(data?.data);
            navigate(`/services/update/${data?.data?.id}`, { replace: true });
            handleChange('', 1);
            setValue('comment', '');
            dispatch(ViewSingleService(data?.data?.id));
          }
        });
    }
  };

  const handleReset = () => {
    reset();
    setValue('comment', '');
    dispatch(handleServiceClone(null));
    navigate('/services/list');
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

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          marginTop
          spacing={2}
          component="form"
          noValidate
          onSubmit={handleSubmit(handleAddUpdateService)}
          onReset={() => handleReset()}
        >
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="service_code"
              label={t('service_code')}
              disabled={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          {/* <Grid item xs={12} md={3}>
            <MuiTextField name="nphies_code" label={t('nphies_code')} control={control} />
          </Grid> */}
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="english_description"
              label={t('service_desc_english')}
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
              label={t('service_desc_arabic')}
              isRequired={false}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="service_type"
              label={t('service_type')}
              isRequired={true}
              disableClearable={true}
              list={servicetypeList}
              getOptionLabel={(option) => option.title || ''}
              changehandler={(data) => {
                handleServiceType(data);
              }}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="classification_id"
              label={t('classification')}
              isRequired={true}
              disableClearable={true}
              list={serviceClassificationList}
              getOptionLabel={(option) => option.name || ''}
              changehandler={(data) => {
                setValue('sub_classification_id', data?.sub_classification[0]);
                setSubClassificationList(data?.sub_classification);
              }}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sub_classification_id"
              label={t('sub_classification')}
              isRequired={true}
              disableClearable={true}
              list={subClassificationList}
              getOptionLabel={(option) => option.name || ''}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSelect
              name="service_duration"
              label={t('service_duration')}
              defaultValue={watch('service_duration')}
              control={control}
              rules={{
                required: true,
              }}
            >
              <MenuItem value="">{t('choose')}</MenuItem>
              {durationList?.map((item) => (
                <MenuItem value={item}>{item}</MenuItem>
              ))}
            </MuiSelect>
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="sample_type"
              label={t('sample_type')}
              control={control}
              isRequired={watch('service_type')?.title === 'Laboratory' ? true : false}
              list={sampleTypeListOptions?.data || []}
              getOptionLabel={(option) => option.title || ''}
              rules={{
                required: watch('service_type')?.title === 'Laboratory' ? true : false,
              }}
              changehandler={(newValue) => {
                if (newValue) {
                  clearErrors('sample_type');
                }
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <InputWithDropDownWrapper isStyle={false}>
              <MuiTextField
                name="price"
                label={t('price_max')}
                isRequired={true}
                readOnly={showInvestigation ? true : false}
                // disabled={showInvestigation ? true : false}
                // inputValue={getFixedAmount(totalNetAmount || 0)}
                inputValue={getFixedAmount(watch('price') || 0)}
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
              >
                {showInvestigation && <ShowInfoIcon title="Add Investigation, it will automatic calculate price." />}
              </MuiTextField>
            </InputWithDropDownWrapper>
          </Grid>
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
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="minmum_price"
              label={t('price_min')}
              disabled={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <InputWithDropDownWrapper isStyle={false}>
              <MuiTextField
                name="discount"
                label={`${t('discount')}(${watch('discount_type')})`}
                inputValue={Number(
                  getFixedAmount(watch('discount_type') === '%' ? watch('discount') : watch('discount_amount'))
                ).toString()}
                type="number"
                readOnly={showInvestigation ? true : false}
                changehandler={(newValue) => handleDiscValue(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              >
                {watch('discount_type') === '%' && (
                  <ShowInfoIcon title="This discount is a default discount If you add this service to the bill, by default, this discount will be applied." />
                )}
              </MuiTextField>
              <Box className="discDropDown">
                <MuiSelect
                  label=""
                  name="discount_type"
                  disabled={showInvestigation ? true : false}
                  changeHandler={(newValue) => handleDiscType(newValue)}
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
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="net_amount"
              label={t('net_price')}
              type="number"
              inputValue={Number(getFixedAmount(watch('net_amount')))}
              disabled={true}
              control={control}
              rules={{
                required: false,
                pattern: {
                  value: /^(0|[1-9]\d*)(\.\d+)?$/,
                  message: 'please add between 0 and 100',
                },
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="cost_price"
              label={t('cost_price')}
              type="number"
              changehandler={(newValue) => {
                if (newValue < 0) {
                  setValue('cost_price', 0);
                } else {
                  setValue('cost_price', newValue);
                }
              }}
              control={control}
              rules={{
                required: false,
                // pattern: {
                //   value: /^(0|[1-9]\d*)(\.\d+)?$/,
                //   message: 'please add between 0 and 100',
                // },
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiAutoComplete
              name="tax_id"
              label={t('vat_tax')}
              control={control}
              isRequired={true}
              list={businessUnitTaxList}
              getOptionLabel={(option) => option.description || ''}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="no_of_session"
              label={t('no_of_session')}
              type="number"
              control={control}
              rules={{
                required: false,
                pattern: {
                  value: /^(0|[1-9]\d*)(\.\d+)?$/,
                  message: 'please add between 0 and 100',
                },
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <CustomDatePicker
              label={t('start_date')}
              selected={watch('start_date')}
              // maxDate={searchApptFilterObj?.end_date}
              onChange={(date) => {
                setValue('start_date', date);
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <CustomDatePickerFrmHok
              name="end_date"
              label={t('end_date')}
              selected={watch('end_date')}
              control={control}
              isRequired={watch('start_date') || false}
              errors={errors}
              rules={{
                required: watch('start_date') || false,
              }}
              // maxDate={searchApptFilterObj?.end_date}

              onChange={(date) => {
                setValue('end_date', date);
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField name="commission" label={t('commission')} control={control} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField name="special_code" label={t('special_code')} control={control} />
          </Grid>
          {showInvestigation && (
            <>
              {/* <Grid item xs={12} md={3}> */}
              <Grid item xs={12}>
                <MuiSubmitBtn
                  variant="text"
                  type="button"
                  width="9rem"
                  marginLeft="0"
                  text={t('add_investigation')}
                  onClick={() => {
                    if (watch('sample_type')) {
                      fetchInvestigationList();
                      setShow(true);
                    } else {
                      setError('sample_type', true);
                      toast.warn('Select Sample Type');
                    }
                  }}
                />
              </Grid>
              <Grid item xs={12}>
                <AssignedInvestigationToServiceTable tableData={singleServiceInvestigation} />
              </Grid>
            </>
          )}
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn type="button" text={t('cancel')} color="btnColor" onClick={() => handleReset()} />
            <MuiSubmitBtn variant="contained" text={t('save')} />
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
                <ServicesActivityLogs logsData={singleService?.service_log || []} />
              </AccordionDetails>
            </AccordionStyle>
          </Grid>
        </Grid>
      </Box>
      {show && (
        <InvestigationInServiceSideModal
          tableData={labInvestigationServicesList}
          open={show}
          close={() => setShow(false)}
          fetchList={fetchInvestigationList}
          loading={loading}
        />
      )}
    </>
  );
};

export default ServiceDetails;

const durationList = [15, 30, 45, 60, 75, 90, 105, 120];

// <Grid item xs={12} md={3}>
// <MuiTextField
//   name="discount"
//   label={t('Discount(%)')}
//   type="number"
//   changehandler={(newValue) => handleDiscount(newValue)}
//   control={control}
//   rules={{
//     required: false,
//   }}
// >
//   <ShowInfoIcon title="This discount is a default discount If you add this service to the bill, by default, this discount will be applied." />
// </MuiTextField>
// </Grid>
// <Grid item xs={12} md={3}>
// <MuiTextField
//   name="discount_amount"
//   label={t('Discount Amount')}
//   type="number"
//   changehandler={(newValue) => handleDiscountAmt(newValue)}
//   control={control}
//   rules={{
//     required: false,
//   }}
// />
// </Grid>

{
  /* <Grid item xs={12} md={3}>
<MuiTextField
  name="max_discount"
  label={t('Max Discount(%)')}
  type="number"
  changehandler={(newValue) => handleMaxDiscount(newValue)}
  control={control}
  rules={{
    required: false,
  }}
>
  <ShowInfoIcon title="Maximum 100% discount can be used on this service, which shall be added as per the user's permission." />
</MuiTextField>
</Grid>
<Grid item xs={12} md={3}>
<MuiTextField
  name="max_discount_amount"
  label={t('Max Discount Amount')}
  type="number"
  changehandler={(newValue) => handleMaxDiscAmount(newValue)}
  control={control}
  rules={{
    required: false,
  }}
/>
</Grid> */
}
