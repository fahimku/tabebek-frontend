import React, { useState, useEffect, useRef } from 'react';
import { Box, Grid, MenuItem } from '@mui/material';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import MuiTextField from '../../../../../components/form/MuiTextField';
import { boxWrapper } from '../../../../../services/shared/sharedStyle';
import { AddPackages, SubClassificationWiseServices, UpdatePackages, ViewSinglePackage } from '../config/PackagesApi';
import { useNavigate, useParams } from 'react-router-dom';
import { handlePackageClone, handlePackageSingleServices } from '../config/PackagesSlice';
import { toast } from 'react-toastify';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { BUServiceClassification } from '../../services/config/ServicesApi';
import MuiDatePicker from '../../../../../components/form/MuiDatePicker';
import { RandomGeneratedCode } from '../../../../../services/shared/SharedApi';
import { getDateFormate, getFixedAmount, getToday } from '../../../../../constants/helper';
import ServicesInPackageSideModal from './package-detail/ServicesInPackageSideModal';
import AssignedServiceToPackageTable from './package-detail/AssignedServiceToPackageTable';

const PackageDetails = ({ handleChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef();
  const { id } = useParams();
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
      start_date: getToday(),
      end_date: getToday(),
      price: '',
      low_price: '',
      note: '',
    },
  });
  const { serviceClassificationList } = useSelector((state) => state.ServiceSlice);
  const { singlePackageServices, isPackageClone, totalNetAmount, SubClasifWiseServicesList } = useSelector(
    (state) => state.PackagesSlice
  );
  // console.log(totalNetAmount);

  const [show, setShow] = useState(false);
  const [subClassificationList, setSubClassificationList] = useState([]);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (id || isPackageClone) {
      dispatch(ViewSinglePackage(id || isPackageClone))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dataObj = data?.data;
            // console.log(data);
            setValue('package_code', dataObj?.code);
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
            setValue('gender', dataObj?.gender);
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

            dispatch(
              handlePackageSingleServices({
                check: 'update',
                item: dataObj.services,
              })
            );
          }
        });
    }

    if (!id) {
      dispatch(BUServiceClassification());
      dispatch(RandomGeneratedCode('cashPackage'))
        .unwrap()
        .then((data) => {
          setValue('package_code', data?.data?.data?.code);
        });
    }
  }, []);

  const handlePackage = (data) => {
    var newArr = [];
    singlePackageServices?.map((i) => {
      newArr.push({
        id: i?.id,
        discount: i?.discount,
        discount_amount: i?.discount_amount,
        price: parseFloat(i?.price) || 0,
        net_amount: getFixedAmount(i?.net_amount || 0),
        quantity: i?.quantity,
        discount_type: i?.discount_type || '%',
      });
    });
    data.classification_id = data?.classification_id?.id;
    data.sub_classification_id = data?.sub_classification_id?.id;
    data.services = newArr;
    data.status = data?.status === 'Enabled' ? true : false;
    data.price = getFixedAmount(totalNetAmount || 0) || watch('price');
    data.start_date = getDateFormate(data?.start_date);
    data.end_date = getDateFormate(data?.end_date);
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
              // handleReset();
            }
          });
      } else {
        dispatch(AddPackages(body.data))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              // handleReset();
              goToNextStep(data?.data?.id);
            }
          });
      }
    } else {
      toast.warning('Please select atleast one service.');
    }
  };

  const goToNextStep = (id) => {
    navigate(`/services/packages/update/${id}`, { replace: true });
    handleChange('', 2);
  };

  const handleReset = (id) => {
    reset();
    dispatch(handlePackageClone(null));
    dispatch(
      handlePackageSingleServices({
        check: 'reset',
      })
    );
    // navigate(`/services/packages/update/${id}`, { replace: true });
    // handleChange('', 2);
  };

  return (
    <>
      <Box sx={boxWrapper}>
        <Grid
          container
          spacing={2}
          marginTop
          component="form"
          noValidate
          onSubmit={handleSubmit((data) => handlePackage(data))}
          onReset={() => handleReset()}
        >
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="package_code"
              label={t('Package Code')}
              isRequired={true}
              disabled={true}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="nphies_code"
              isRequired={false}
              label={t('Nphies Code')}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiTextField
              name="english_description"
              label={t('Package Desc English')}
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
              label={t('Package Desc Arabic')}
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
                setValue('sub_classification_id', {});
                setSubClassificationList(data?.sub_classification);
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
                  clearErrors('sub_classification_id');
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
          <Grid item xs={12} md={3}>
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
          </Grid>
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
          <Grid item xs={12} md={3}>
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
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiDatePicker
              name="start_date"
              ispast={true}
              label={t('Start Date')}
              isRequired={true}
              maxDate={watch('end_date')}
              control={control}
              rules={{
                required: true,
              }}
            />
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiDatePicker
              name="end_date"
              ispast={true}
              label={t('End Date')}
              isRequired={true}
              minDate={watch('start_date')}
              control={control}
              rules={{
                required: true,
              }}
            />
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
          </Grid>
          <Grid item xs={12} md={3}>
            <MuiSubmitBtn
              variant="text"
              type="button"
              width="6rem"
              marginLeft="0"
              text={t('add_service')}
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
            <MuiSubmitBtn variant="contained" text={t('save')} />
          </Grid>
        </Grid>
      </Box>
      {show && (
        <ServicesInPackageSideModal tableData={SubClasifWiseServicesList} open={show} close={() => setShow(false)} />
      )}
    </>
  );
};

export default PackageDetails;

const packageStatus = ['Enabled', 'Disabled'];
const genderList = ['Male', 'Female', 'Both'];

// {singlePackageServices?.length !== 0 ? (
//   <>
//     <MuiTable headlist={Titles}>
//       {singlePackageServices?.map((item, index) => (
//         <TableRow key={item?.id}>
//           <TableCell>{item?.service_code}</TableCell>
//           <TableCell>{item?.nphies_code}</TableCell>
//           <TableCell>{item?.service_description_english}</TableCell>
//           <TableCell>{item?.price}</TableCell>
//           <TableCell>
//             <TableTextField
//               name={`q_${item?.id}`}
//               value={item?.quantity}
//               type="number"
//               size="small"
//               onChange={(e) => handleQty(item, index, e.target.value)}
//             />
//           </TableCell>
//           <TableCell>
//             <TableTextField
//               name={`d_${item?.id}`}
//               value={Number(getFixedAmount(item?.discount)).toString()}
//               size="small"
//               onChange={(e) => handleServiceDiscount(item, index, e.target.value)}
//             />
//           </TableCell>
//           <TableCell>
//             {console.log(singlePackageServices)}
//             <TableTextField
//               name={`d_${item?.id}`}
//               value={Number(getFixedAmount(item?.discount_amount)).toString()}
//               size="small"
//               onChange={(e) => handleServiceDiscountAmount(item, index, e.target.value)}
//             />
//           </TableCell>
//           <TableCell>{getFixedAmount(item?.net_amount)}</TableCell>
//           <TableCell align="center">
//             <MuiIcon
//               statusImage={
//                 <DeleteIcon
//                   onClick={() =>
//                     dispatch(
//                       handlePackageSingleServices({
//                         check: 'delete',
//                         actionId: item?.id,
//                       })
//                     )
//                   }
//                 />
//               }
//             />
//           </TableCell>
//         </TableRow>
//       ))}
//     </MuiTable>
//   </>
// ) : (
//   <NoData value={t('services')} />
// )}
