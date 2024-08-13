import React, { useEffect, useState } from 'react';
import { Box, Grid, MenuItem } from '@mui/material';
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
  ServiceType,
  UpdateServices,
  ViewSingleService,
} from '../config/ServicesApi';
import { useNavigate, useParams } from 'react-router-dom';
import { handleServiceClone } from '../config/ServiceSlice';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { toast } from 'react-toastify';
import { getFixedAmount, toHoursAndMinutes, toSeconds } from 'src/constants/helper';
import { boxWrapper } from 'src/services/shared/sharedStyle';
// import { urlPattern } from 'src/utils/urlValidation';
// import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import ShowInfoIcon from 'src/components/ui/ShowInfoIcon';

const ServiceDetails = ({ setAddedRecord, addedRecord, handleChange, setIsEnableForClService }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch, getValues } = useForm({
    defaultValues: {
      english_description: '',
      arabic_description: '',
      nphies_code: '',
      service_type: '',
      classification_id: '',
      sub_classification_id: '',
      service_duration: '',
      price: '',
      max_discount: 0,
      max_discount_amount: '',
      minmum_price: '',
      discount: '',
      discount_amount: '',
      net_amount: '',
      cost_price: '',
      tax_id: '',
      no_of_session: '1',
      commission: '',
      special_code: '',
    },
  });
  const { isServiceClone, servicetypeList, serviceClassificationList, businessUnitTaxList } = useSelector(
    (state) => state.ServiceSlice
  );
  // console.log(businessUnitTaxList);

  const [subClassificationList, setSubClassificationList] = useState([]);

  useEffect(() => {
    dispatch(BUServiceClassification());
    if (id || isServiceClone) {
      dispatch(ViewSingleService(id || isServiceClone))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            if (id) setValue('service_code', dataObj?.code);
            setValue('nphies_code', dataObj?.nphies_code);
            setValue('english_description', dataObj?.english_description);
            setValue('arabic_description', dataObj?.arabic_description);
            setValue('service_duration', toSeconds(dataObj?.service_duration) / 60);
            setValue('price', dataObj?.price);
            setValue('discount', dataObj?.discount);
            setValue('discount_amount', dataObj?.discount_amount);
            setValue('max_discount_amount', dataObj?.max_discount_amount);
            setValue('net_amount', dataObj?.net_amount);
            setValue('max_discount', dataObj?.max_discount);
            setValue('minmum_price', dataObj?.minmum_price);
            setValue('cost_price', dataObj?.cost_price);
            setValue('no_of_session', dataObj?.no_of_session);
            setValue('commission', dataObj?.commission);
            setValue('special_code', dataObj?.special_code || '');
            setValue('classification_id', dataObj?.classification_information);
            setValue('sub_classification_id', dataObj?.sub_classification_information);
            setValue('special_url', dataObj?.special_url || '');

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
          }
        });
    } else {
      dispatch(ServiceType());
      dispatch(BusinessUnitTax());
    }
    if (!id) {
      dispatch(RandomGeneratedCode('inventoryService'))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) setValue('service_code', data?.data?.code);
        });
    }
  }, []);

  const handleAddUpdateService = (data) => {
    const body = {
      id,
      data: {
        nphies_code: data?.nphies_code || '',
        english_description: data?.english_description || '',
        arabic_description: data?.arabic_description || '',
        service_type: data?.service_type?.title || '',
        classification_id: data?.classification_id?.id,
        sub_classification_id: data?.sub_classification_id?.id,
        service_duration: toHoursAndMinutes(data?.service_duration * 60),
        price: data?.price,
        max_discount: data?.max_discount,
        max_discount_amount: data?.max_discount_amount,
        minmum_price: data?.minmum_price,
        discount: data?.discount,
        discount_amount: data?.discount_amount,
        net_amount: data?.net_amount,
        cost_price: data?.cost_price,
        tax_id: data?.tax_id?.id,
        no_of_session: data?.no_of_session || '',
        commission: data?.commission || '',
        special_code: data?.special_code || '',
        special_url: data?.special_url || '',
      },
    };
    if (id) {
      dispatch(UpdateServices(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // handleReset();
            dispatch(handleServiceClone(null));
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
            dispatch(ViewSingleService(data?.data?.id));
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
          setValue('minmum_price', maxPrice - getFixedAmount(newDiscAmt));
          setValue('max_discount_amount', getFixedAmount(newDiscAmt));
          setValue('discount', 0);
          setValue('discount_amount', 0);
          break;
        case 'max_disc_amt':
          var newMaxDisc = (maxDicAmt / maxPrice) * 100;
          setValue('minmum_price', maxPrice - maxDicAmt);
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
              label={t('Service Code')}
              disabled={true}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField name="nphies_code" label={t('Nphies Code')} control={control} />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="english_description"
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
              name="arabic_description"
              label={t('Service Desc Arabic')}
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
              label={t('Service Type')}
              isRequired={true}
              disableClearable={true}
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
              disableClearable={true}
              list={serviceClassificationList}
              getOptionLabel={(option) => option.name || ''}
              changehandler={(data) => {
                setValue('sub_classification_id', null);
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
              label={t('Sub Classification')}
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
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="max_discount"
              label={t('Max Discount(%)')}
              type="number"
              changehandler={(newValue) => {
                console.log(newValue);
                var val = parseInt(newValue);
                //&& newValue.charAt(0) !== '-'
                if (val <= 100 && val > 0 && watch('price') > 0) {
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
            >
              <ShowInfoIcon title="Maximum 100% discount can be used on this service, which shall be added as per the user's permission." />
              {/* <Tooltip title="Max Discount" enterDelay={500} leaveDelay={200}>
                <IconButton>
                  <InfoOutlinedIcon fontSize="12px" />
                </IconButton>
              </Tooltip> */}
            </MuiTextField>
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
              name="minmum_price"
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
              label={t('Discount(%)')}
              type="number"
              changehandler={(newValue) => {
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
              }}
              control={control}
              rules={{
                required: false,
              }}
            >
              <ShowInfoIcon title="This discount is a default discount If you add this service to the bill, by default, this discount will be applied." />
            </MuiTextField>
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
              name="tax_id"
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
            <MuiTextField name="special_code" label={t('Special Code')} control={control} />
          </Grid>
          {/* <Grid item xs={12} md={6}>
            <MuiTextField
              name="special_url"
              type="url"
              label={t('Special URL')}
              control={control}
              rules={{
                required: false,
                pattern: {
                  value: urlPattern,
                  message: 'Invalid URL',
                },
              }}
            />
          </Grid> */}
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn type="button" text={t('Cancel')} color="btnColor" onClick={() => handleReset()} />
            <MuiSubmitBtn variant="contained" text={t('Save')} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default ServiceDetails;

const durationList = [15, 30, 45, 60, 75, 90, 105, 120];
