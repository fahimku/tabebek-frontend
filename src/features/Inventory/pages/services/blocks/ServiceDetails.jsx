import React, { useEffect } from 'react';
import { Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import {
  AddServices,
  BUServiceClassification,
  BUServiceSubClassification,
  BusinessUnitTax,
  ServiceType,
  UpdateServices,
  ViewSingleService,
} from '../config/ServicesApi';
import { useNavigate, useParams } from 'react-router-dom';
import { handleServiceClone } from '../config/ServiceSlice';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { toast } from 'react-toastify';
import { getFixedAmount } from 'src/constants/helper';
import MuiCheckBox from 'src/components/form/MuiCheckBox';

const ServiceDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      service_desc_english: '',
      service_desc_arabic: '',
      service_type: '',
      classification_id: '',
      sub_classification_id: '',
      service_duration: '',
      price: '',
      max_discount: 0,
      max_discount_amount: '',
      low_price: '',
      discount: '',
      discount_amount: '',
      net_amount: '',
      cost_price: '',
      vat: '',
      no_of_session: '',
      commission: '',
      diagnosis: '',
      special_code: '',
      consent_form: '',
      allow_bulk: false,
    },
  });
  const {
    isServiceClone,
    servicetypeList,
    serviceClassificationList,
    serviceSubClassificationList,
    businessUnitTaxList,
  } = useSelector((state) => state.ServiceSlice);
  // console.log(businessUnitTaxList);

  useEffect(() => {
    dispatch(ServiceType());
    dispatch(BUServiceClassification());
    dispatch(BusinessUnitTax());
    if (id || isServiceClone) {
      dispatch(ViewSingleService(id || isServiceClone))
        .unwrap()
        .then(({ data: { data } }) => {
          console.log(data);
          if (id) {
            setValue('service_code', data?.service_code);
          }
          setValue('other_code', data?.other_code);
          setValue('service_description_english', data?.service_description_english);
          setValue('service_description_arabic', data?.service_description_arabic);
          setValue('service_duration', data?.service_duration);
          setValue('price', data?.price);
          setValue('discount', data?.discount);
          setValue('discount_amount', data?.discount_amount);
          setValue('max_discount_amount', data?.max_discount_amount);
          setValue('net_amount', data?.net_amount);
          setValue('max_discount', data?.max_discount);
          setValue('low_price', data?.low_price);
          setValue('cost_price', data?.cost_price);
          setValue('mechine', data?.mechine);
          setValue('no_of_session', data?.no_of_session);
          setValue('commission', data?.commission);
          setValue('diagnosis', data?.diagnosis);
          setValue('special_code', data?.special_code);
          setValue('consent_form', data?.consent_form);
          setValue('service_type_id', data?.service_type_id);
          setValue('classification_id', data?.classification_id);
          setValue('sub_classification_id', data?.sub_classification_id);
          setValue('vat', data?.vat);
          setValue('allow_bulk', data?.allow_bulk);
        });
      if (isServiceClone) {
        dispatch(RandomGeneratedCode('cashService'))
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('service_code', data?.code);
          });
      }
    } else {
      dispatch(RandomGeneratedCode('cashService'))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('service_code', data?.code);
        });
    }
  }, []);

  const handleAddUpdateService = (data) => {
    const body = {
      id,
      data,
    };
    if (id) {
      dispatch(UpdateServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    } else {
      dispatch(AddServices(body.data))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            handleReset();
          }
        });
    }
  };

  const handleReset = () => {
    reset();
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
          setValue('low_price', maxPrice - getFixedAmount(newDiscAmt));
          setValue('max_discount_amount', getFixedAmount(newDiscAmt));
          setValue('discount', 0);
          setValue('discount_amount', 0);
          break;
        case 'max_disc_amt':
          var newMaxDisc = (maxDicAmt / maxPrice) * 100;
          setValue('low_price', maxPrice - maxDicAmt);
          setValue('max_discount', getFixedAmount(newMaxDisc));
          setValue('discount', 0);
          setValue('discount_amount', 0);
          break;
        case 'disc_percent':
          var newDiscAmt = (maxPrice * discInPercent) / 100;
          setValue('discount_amount', getFixedAmount(newDiscAmt));
          setValue('net_amount', maxPrice - getFixedAmount(newDiscAmt));
          break;
        case 'disc_amt':
          var newDiscount = (discAmt / maxPrice) * 100;
          setValue('discount', getFixedAmount(newDiscount));
          setValue('net_amount', maxPrice - discAmt);
          break;
      }
    } else {
      toast.warn('price should not be 0');
    }

    // setValue("low_price", maxPrice - newAmount);
  };

  const durationList = [15, 30, 45, 60, 75, 90, 105, 120];

  return (
    <>
      <Grid
        container
        marginTop
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit(handleAddUpdateService)}
        onReset={() => handleReset()}
      >
        {/* <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/services/list" />
              {t('service')}
            </HeadTitle>
          </TitleWrapper>
        </Grid> */}
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="service_code"
            label={t('Service Code')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField name="other_code" label={t('Nphies Code')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="service_description_english"
            label={t('Service Desc English')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="service_description_arabic"
            label={t('Service Desc Arabic')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="service_type_id"
            label={t('Service Type')}
            isRequired={true}
            list={servicetypeList}
            getOptionLabel={(option) => option.title || ''}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="classification_id"
            label={t('Classification')}
            isRequired={true}
            list={serviceClassificationList}
            getOptionLabel={(option) => option.name || ''}
            changehandler={(data) => {
              setValue('sub_classification_id', {});
              dispatch(BUServiceSubClassification(data?.id));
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
            label={t('Sub Classification')}
            isRequired={true}
            list={serviceSubClassificationList}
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
            label={t('Service Duration')}
            defaultValue={watch('service_duration')}
            control={control}
            rules={{
              required: false,
            }}
          >
            <MenuItem value="">Choose</MenuItem>
            {durationList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="price"
            label={t('Price(max)')}
            isRequired={true}
            type="number"
            changehandler={(newValue) => {
              if (Number(newValue) !== 0) {
                setValue('price', newValue);
                handleServiceCal('max_disc_percent');
              } else {
                setValue('price', '');
              }
            }}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="max_discount"
            label={t('Max Discount(%)')}
            type="number"
            changehandler={(newValue) => {
              console.log(newValue);
              var val = parseInt(newValue);
              if (val <= 100 && val > 0 && watch('price') > 0 && newValue.charAt(0) !== '-') {
                setValue('max_discount', newValue);
                handleServiceCal('max_disc_percent');
              } else {
                setValue('max_discount', 0);
                handleServiceCal('max_disc_percent');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="max_discount_amount"
            label={t('Max Discount Amount')}
            type="number"
            changehandler={(newValue) => {
              var val = parseInt(newValue);
              var priceVal = parseInt(watch('price'));
              if (val <= priceVal) {
                setValue('max_discount_amount', newValue);
                handleServiceCal('max_disc_amt');
              } else {
                setValue('max_discount_amount', priceVal);
                handleServiceCal('max_disc_amt');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="low_price"
            label={t('Price(min)')}
            disabled={true}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="discount"
            label={t('Discount')}
            type="number"
            changehandler={(newValue) => {
              let val = parseInt(newValue);
              let maxDisc = parseInt(watch('max_discount'));
              if (val > 0 && val <= maxDisc && newValue.charAt(0) !== '-') {
                setValue('discount', newValue);
                handleServiceCal('disc_percent');
              } else {
                setValue('discount', 0);
                handleServiceCal('disc_percent');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="discount_amount"
            label={t('Discount Amount')}
            type="number"
            changehandler={(newValue) => {
              var val = parseInt(newValue);
              var maxDiscAmt = parseInt(watch('max_discount_amount'));
              if (val <= maxDiscAmt) {
                setValue('discount_amount', newValue);
                handleServiceCal('disc_amt');
              } else {
                setValue('discount_amount', 0);
                handleServiceCal('disc_amt');
              }
            }}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="net_amount"
            label={t('Net Price')}
            type="number"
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
            label={t('Cost Price')}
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
          <MuiAutoComplete
            name="vat"
            label={t('Vat Tax')}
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
          <MuiTextField name="mechine" label={t('mechine')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="no_of_session"
            label={t('No Of Session')}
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
          <MuiTextField name="commission" label={t('Commission')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField name="diagnosis" label={t('Diagnosis')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField name="special_code" label={t('Special Code')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField name="consent_form" label={t('Consent Form')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiCheckBox
            name="allow_bulk"
            label="Allow Bulk Appointment"
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn type="button" text={t('Cancel')} color="btnColor" />
          <MuiSubmitBtn variant="contained" text={id ? t('update') : t('save')} />
        </Grid>
      </Grid>
    </>
  );
};

export default ServiceDetails;
