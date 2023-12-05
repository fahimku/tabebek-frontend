import React, { useState, useEffect, useRef } from 'react';
import { Grid, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import DeleteIcon from '@mui/icons-material/Delete';
import { HeadTitle, TitleWrapper } from '../../../../../services/shared/sharedStyle';
import { AddPackages, UpdatePackages, ViewSinglePackage } from '../config/PackagesApi';
import { useNavigate, useParams } from 'react-router-dom';
import { handlePackageClone, handlePackageSingleServices } from '../config/PackagesSlice';
import AddPackagesModal from './AddPackagesModal';
import MuiTable from '../../../../../components/ui/MuiTable';
import NoData from '../../../../../components/ui/NoData';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import { toast } from 'react-toastify';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { BUServiceClassification, BUServiceSubClassification } from '../../services/config/ServicesApi';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { TableTextField } from '../../../styles';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import GoBack from '../../../../../components/ui/GoBack';
import { getDateFormate, getFixedAmount, getGrossAmount, getToday } from '../../../../../constants/helper';

const packageStatus = ['Enabled', 'Disabled'];

const genderList = ['Male', 'Female', 'Both'];

const AddUpdatePackages = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      start_date: getToday(),
      end_date: getToday(),
      gender: '',
      status: '',
    },
  });
  const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { singlePackageServices, isPackageClone, totalNetAmount } = useSelector((state) => state.PackagesSlice);
  // console.log(totalNetAmount);

  const [show, setShow] = useState(false);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id || isPackageClone) {
      dispatch(ViewSinglePackage(id || isPackageClone))
        .unwrap()
        .then(({ data: { data } }) => {
          // console.log(data);
          setValue('package_code', data?.package_code);
          setValue('other_code', data?.other_code);
          setValue('package_description_english', data?.package_description_english);
          setValue('package_description_arabic', data?.package_description_arabic);
          setValue('status', data?.package_status);
          setValue('price', data?.price);
          setValue('discount', data?.discount);
          setValue('low_price', data?.low_price);
          setValue('consent_form', data?.consent_form);
          setValue('description', data?.description);
          setValue('classification_id', data?.classification_id);
          setValue('sub_classification_id', data?.sub_classification_id);
          setValue('gender', data?.gender);
          setValue('start_date', new Date(data?.start_date));
          setValue('end_date', new Date(data?.end_date));

          dispatch(
            handlePackageSingleServices({
              check: 'update',
              item: data.services,
            })
          );
        });
      if (isPackageClone) {
        dispatch(RandomGeneratedCode('cashPackage'))
          .unwrap()
          .then(({ data: { data } }) => {
            setValue('package_code', data?.code);
          });
      }
    } else {
      dispatch(RandomGeneratedCode('cashPackage'))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('package_code', data?.code);
        });
    }
  }, []);

  const handlePackage = (data) => {
    data.services = singlePackageServices;
    data.price = totalNetAmount || watch('price');
    data.start_date = getDateFormate(data?.start_date);
    data.end_date = getDateFormate(data?.end_date);
    const body = {
      id,
      type: 'package',
      data,
    };
    console.log(body);
    if (singlePackageServices?.length !== 0) {
      if (id) {
        dispatch(UpdatePackages(body))
          .unwrap()
          .then(({ data: { data } }) => {
            handleReset(data?.status);
          });
      } else {
        dispatch(AddPackages(body.data))
          .unwrap()
          .then(() => {
            handleReset(data?.status);
          });
      }
    } else {
      toast.warning('please select atleast one service.');
    }
  };

  const handleReset = (status) => {
    if (status === 200) {
      reset();
      dispatch(handlePackageClone(null));
      dispatch(
        handlePackageSingleServices({
          check: 'reset',
        })
      );
      handleReset();
      navigate('/services/packages/list');
    }
  };

  const handleServiceDiscount = (item, index, newValue) => {
    if (newValue <= (item?.max_discount || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'discount',
          newValue: newValue >= 0 ? newValue : 0,
          index,
        })
      );
    } else {
      toast.warn(`maximum service discount is ${item?.max_discount || 0}`);
    }
  };

  const handleServiceDiscountAmount = (item, index, newValue) => {
    if (newValue <= (item?.max_discount_amount || 0)) {
      dispatch(
        handlePackageSingleServices({
          check: 'amount',
          newValue: newValue,
          index,
        })
      );
    } else {
      toast.warn(`maximum service discount amount is ${item?.max_discount_amount || 0}`);
    }
  };

  const handleQty = (item, index, newValue) => {
    if (newValue % 1 === 0) {
      dispatch(
        handlePackageSingleServices({
          check: 'quantity',
          newValue: newValue,
          index,
          item,
        })
      );
    } else {
      toast.warn('Quantity should be in number');
    }
  };

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handlePackage(data))}
        onReset={() => handleReset()}
      >
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/services/packages/list" />
              {id ? t('update package') : t('new package')}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="package_code"
            label={t('package_code')}
            isRequired={true}
            disabled={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField name="other_code" label={t('other_code')} control={control} />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="package_description_english"
            label={t('package_desc_english')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="package_description_arabic"
            label={t('package_desc_arabic')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="status"
            label={t('status')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            {packageStatus?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="classification_id"
            label={t('classification')}
            isRequired={true}
            control={control}
            list={serviceClassificationList}
            isOptionEqualToValue={(option, value) => option.id === value.id}
            getOptionLabel={(option) => option.name || ''}
            changehandler={(data) => {
              setValue('sub_classification_id', {});
              dispatch(BUServiceSubClassification(data?.id));
            }}
            onOpen={() => {
              if (serviceClassificationList?.length === 0) {
                dispatch(BUServiceClassification());
              }
            }}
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
            control={control}
            list={serviceSubClassificationList}
            getOptionLabel={(option) => option.name || ''}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            name="gender"
            label={t('applies_to_gender')}
            isRequired={true}
            control={control}
            rules={{
              required: true,
            }}
          >
            {genderList?.map((item) => (
              <MenuItem value={item}>{item}</MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="price"
            label={t('price')}
            type="number"
            disabled={true}
            inputValue={totalNetAmount}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            name="start_date"
            label={t('start_date')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiDatePicker
            name="end_date"
            label={t('end_date')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="low_price"
            label={t('low_price')}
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
            name="consent_form"
            label={t('consent_form')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="description"
            label={t('description')}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSubmitBtn type="button" marginLeft="0" text={t('add_service')} onClick={() => setShow(true)} />
        </Grid>
        <Grid item xs={12}>
          {singlePackageServices?.length !== 0 ? (
            <>
              <MuiTable headlist={Titles}>
                {singlePackageServices?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.service_code}</TableCell>
                    <TableCell>{item?.other_code}</TableCell>
                    <TableCell>{item?.service_description_english}</TableCell>
                    <TableCell>{item?.price}</TableCell>
                    <TableCell>
                      <TableTextField
                        name={`q_${item?.id}`}
                        value={item?.quantity}
                        type="number"
                        size="small"
                        onChange={(e) => handleQty(item, index, e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      <TableTextField
                        name={`d_${item?.id}`}
                        value={Number(getFixedAmount(item?.discount)).toString()}
                        // value={Math.round(item?.discount)}
                        size="small"
                        onChange={(e) => handleServiceDiscount(item, index, e.target.value)}
                      />
                    </TableCell>
                    <TableCell>
                      {console.log(singlePackageServices)}
                      <TableTextField
                        name={`d_${item?.id}`}
                        value={Number(getFixedAmount(item?.discount_amount)).toString()}
                        // value={Math.round(item?.discount_amount)}
                        size="small"
                        onChange={(e) => handleServiceDiscountAmount(item, index, e.target.value)}
                      />
                    </TableCell>
                    <TableCell>{getFixedAmount(item?.net_amount)}</TableCell>
                    <TableCell align="center">
                      <MuiIcon
                        statusImage={
                          <DeleteIcon
                            onClick={() =>
                              dispatch(
                                handlePackageSingleServices({
                                  check: 'delete',
                                  actionId: item?.id,
                                })
                              )
                            }
                          />
                        }
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
            </>
          ) : (
            <NoData value={t('services')} />
          )}
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text={id ? t('update') : t('save')} />
          <MuiSubmitBtn text={t('reset')} color="btnColor" type="reset" />
        </Grid>
      </Grid>
      {show && <AddPackagesModal open={show} close={() => setShow(false)} />}
    </>
  );
};

export default AddUpdatePackages;

const Titles = [
  'service_code',
  'other_code',
  'service_description',
  'price',
  'quantity',
  'discount',
  'discount_amount',
  'total',
  'action',
];

// const body = {
//   id,
//   data: {
//     package_code: data?.package_code,
//     other_code: data?.other_code,
//     package_description_english: data?.package_description_english,
//     package_description_arabic: data?.package_description_arabic,
//     status: data?.status,
//     gender: data?.applies_to_gender,
//     price: data?.price,
//     start_date: start_date,
//     end_date: end_date,
//     low_price: data?.low_price,
//     consent_form: data?.consent_form,
//     description: data?.description,
//     classification_id: data?.classification_id,
//     sub_classification_id: data?.sub_classification_id,
//     services: singlePackageServices,
//   },
// };

// setValue(
//   "price",
//   value * item?.price - item.discount
// );

// dispatch(
//   handlePackageSingleServices({
//     check: "total",
//     newValue: value,
//     index,
//   })
// );
// setTotalPrice(
//   value * item?.price - item.discount
// );
