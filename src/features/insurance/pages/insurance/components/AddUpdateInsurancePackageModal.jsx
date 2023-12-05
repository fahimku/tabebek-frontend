import React, { useEffect, useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import ClearIcon from '@mui/icons-material/Clear';
import { Grid, IconButton, MenuItem, TableCell, TableRow, TextField, Typography } from '@mui/material';
import { t } from 'i18next';
import DeleteIcon from '@mui/icons-material/Delete';
import MuiTextField from '../../../../../components/form/MuiTextField';
import MuiAutoComplete from '../../../../../components/form/MuiAutoComplete';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import {
  BUServiceClassification,
  BUServiceSubClassification,
  BusinessUnitTax,
} from '../../../../Inventory/pages/services/config/ServicesApi';
import MuiSubmitBtn from '../../../../../components/form/MuiSubmitBtn';
import NoData from '../../../../../components/ui/NoData';
import MuiTable from '../../../../../components/ui/MuiTable';
import { handlePackageSingleServices } from '../../../../Inventory/pages/packages/config/PackagesSlice';
import { useNavigate, useParams } from 'react-router-dom';
import {
  AddPackages,
  UpdatePackages,
  ViewSinglePackage,
} from '../../../../Inventory/pages/packages/config/PackagesApi';
import MuiSelect from '../../../../../components/form/MuiSelect';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { toast } from 'react-toastify';
import MuiIcon from '../../../../../components/ui/MuiIcon';
import InsuranceServicesModal from './InsuranceServicesModal';
import MuiModal from '../../../../../components/ui/MuiModal';
import { TableTextField } from '../../../../Inventory/styles';
import MuiDialog from '../../../../../components/form/MuiDialog';

let today = new Date().toLocaleDateString();

const AddUpdateInsurancePackageModal = ({ updateid, setupdateid, open, close }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { handleSubmit, control, reset, setValue, watch } = useForm();
  const { serviceClassificationList, serviceSubClassificationList } = useSelector((state) => state.ServiceSlice);
  const { singlePackageServices } = useSelector((state) => state.PackagesSlice);
  // console.log(singlePackageServices);
  const { viewSingleInsuranceCompany } = useSelector((state) => state.InsuranceSlice);

  const [start_date, setStart_date] = useState();
  const [end_date, setEnd_date] = useState();
  const [show, setShow] = useState(false);
  const [totalPrice, setTotalPrice] = useState(false);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  // const [inputPrice, setInputPrice] = useState();

  useEffect(() => {
    if (isConfirm) {
      dispatch(
        handlePackageSingleServices({
          check: 'delete',
          actionId,
        })
      );
      setIsConfirm(false);
      setOpenDelete(false);
    }
  }, [isConfirm]);

  useEffect(() => {
    dispatch(BUServiceClassification());
    dispatch(BusinessUnitTax());
    if (updateid) {
      dispatch(ViewSinglePackage(updateid))
        .unwrap()
        .then(({ data: { data } }) => {
          setValue('package_code', data?.package_code);
          setValue('other_code', data?.other_code);
          setValue('package_description_english', data?.package_description_english);
          setValue('package_description_arabic', data?.package_description_arabic);
          setValue('status', data?.package_status);
          setValue('price', data?.price);
          setValue('discount', data?.discount);
          setValue('discount_amount', data?.discount_amount);
          setValue('net_amount', data?.net_amount);
          setValue('approval', data?.approval);
          setValue('low_price', data?.low_price);
          setValue('consent_form', data?.consent_form);
          setValue('description', data?.description);
          setValue('classification_id', data?.classification_id);
          setValue('sub_classification_id', data?.sub_classification_id);
          setValue('applies_to_gender', data?.gender);
          setStart_date(data?.start_date);
          setEnd_date(data?.end_date);

          dispatch(
            handlePackageSingleServices({
              check: 'update',
              item: data.services,
            })
          );
        });
    } else {
      handleReset(200);
    }
  }, [updateid]);

  useEffect(() => {
    var value = 0;
    singlePackageServices?.map((item) => {
      value = value + Number(item?.net_amount);
    });
    setValue('price_main', value);
  }, [singlePackageServices?.length]);

  const handleAddPackage = (data) => {
    const body = {
      id: updateid,
      type: 'insurance',
      data: {
        insurance_credit_id: id || viewSingleInsuranceCompany?.id,
        package_code: data?.package_code,
        other_code: data?.other_code,
        package_description_english: data?.package_description_english,
        package_description_arabic: data?.package_description_arabic,
        status: data?.status,
        gender: data?.applies_to_gender,
        price: data?.price_main,
        approval: data?.approval,
        start_date: start_date || today,
        end_date: end_date || today,
        low_price: data?.low_price,
        consent_form: data?.consent_form,
        description: data?.description,
        classification_id: data?.classification_id,
        sub_classification_id: data?.sub_classification_id,
        services: singlePackageServices,
      },
    };
    if (updateid) {
      dispatch(UpdatePackages(body))
        .unwrap()
        .then(({ status }) => {
          handleReset(status);
          close();
        });
    } else {
      dispatch(AddPackages(body.data))
        .unwrap()
        .then(({ status }) => {
          handleReset(status);
          close();
        });
    }
  };

  const handleReset = (status) => {
    if (status === 200) {
      reset();
      dispatch(handlePackageSingleServices({ check: 'reset' }));
    }
  };

  return (
    <MuiDialog open={open} close={close} title={t('Packages')} size="lg">
      <Grid
        container
        spacing={3}
        marginTop
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleAddPackage(data))}
        onReset={() => handleReset(200)}
      >
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="package_code"
            label={t('package_code')}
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
            control={control}
            rules={{
              required: true,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            label={t('status')}
            name="status"
            control={control}
            rules={{
              required: true,
            }}
          >
            {packageStatusList?.map((item) => (
              <MenuItem key={item.id} value={item}>
                {t(item)}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiAutoComplete
            name="classification_id"
            label={t('classification')}
            control={control}
            list={serviceClassificationList}
            getOptionLabel={(option) => option.name || ''}
            changehandler={(data) => {
              setValue('sub_classification_id', {});
              dispatch(BUServiceSubClassification(data?.id));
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
            label={t('applies_to_gender')}
            name="applies_to_gender"
            control={control}
            rules={{
              required: true,
            }}
          >
            {genderList?.map((item) => (
              <MenuItem key={item?.id} value={item?.title}>
                {t(item?.title)}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        {/* validate: (value) => value >= 0 && value <= 100, */}
        <Grid item xs={12} md={3}>
          <MuiTextField
            name="price_main"
            label={t('price')}
            disabled={true}
            // inputValue={inputPrice}
            control={control}
            rules={{
              required: false,
            }}
          />
        </Grid>
        <Grid item xs={12} md={3}>
          <MuiSelect
            label={t('approval')}
            name="approval"
            control={control}
            rules={{
              required: true,
            }}
          >
            {packageApprovalsList?.map((item) => (
              <MenuItem key={item?.id} value={item?.title}>
                {t(item?.title)}
              </MenuItem>
            ))}
          </MuiSelect>
        </Grid>
        <Grid item xs={12} md={3}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label={t('start_date')}
              name="start_date"
              inputFormat="DD-MM-YYYY"
              disablePast={true}
              views={['day']}
              // maxDate={end_date}
              value={start_date}
              onChange={(newValue) => setStart_date(newValue.$d.toLocaleDateString())}
              renderInput={(params) => <TextField fullWidth size="small" focused {...params} />}
            />
          </LocalizationProvider>
        </Grid>
        <Grid item xs={12} md={3}>
          <LocalizationProvider dateAdapter={AdapterDayjs}>
            <DatePicker
              label={t('end_date')}
              inputFormat="DD-MM-YYYY"
              views={['day']}
              minDate={start_date}
              disablePast={true}
              name="end_date"
              value={end_date}
              onChange={(newValue) => setEnd_date(newValue.$d.toLocaleDateString())}
              renderInput={(params) => <TextField fullWidth size="small" focused {...params} />}
            />
          </LocalizationProvider>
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
          <MuiSubmitBtn type="button" text={t('add_service')} onClick={() => setShow(true)} />
          <InsuranceServicesModal type="package" title="select_services" open={show} close={() => setShow(false)} />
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
                        size="small"
                        value={item?.quantity}
                        onChange={(e) => {
                          dispatch(
                            handlePackageSingleServices({
                              check: 'quantity',
                              newValue: e.target.value,
                              index,
                            })
                          );
                          setValue('price_main', e.target.value * item?.price - item.discount);

                          dispatch(
                            handlePackageSingleServices({
                              check: 'total',
                              newValue: e.target.value * item?.price - item.discount,
                              index,
                            })
                          );
                          setTotalPrice(e.target.value * item?.price - item.discount);
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <TableTextField
                        size="small"
                        value={item?.discount}
                        onChange={(e) => {
                          if (e.target.value <= totalPrice) {
                            dispatch(
                              handlePackageSingleServices({
                                check: 'discount',
                                newValue: e.target.value,
                                index,
                              })
                            );
                            // alert(
                            //   item?.quantity * item?.price - e.target.value
                            // );
                            setValue('price_main', item?.quantity * item?.price - e.target.value);
                            dispatch(
                              handlePackageSingleServices({
                                check: 'total',
                                newValue: item?.quantity * item?.price - e.target.value,
                                index,
                              })
                            );
                            setTotalPrice(item?.quantity * item?.price - e.target.value);
                          } else {
                            toast.warning(t('not_greater'));
                          }
                        }}
                        // onKeyUp={() => {
                        //   setValue(
                        //     "price",
                        //     item?.quantity * item?.price - item?.discount
                        //   );
                        //   dispatch(
                        //     handlePackageSingleServices({
                        //       check: "total",
                        //       newValue:
                        //         item?.quantity * item?.price - item?.discount,
                        //       index,
                        //     })
                        //   );
                        //   setTotalPrice(
                        //     item?.quantity * item?.price - item?.discount
                        //   );
                        // }}
                      />
                    </TableCell>
                    <TableCell>{item?.net_amount}</TableCell>
                    <TableCell align="center">
                      <MuiIcon
                        statusImage={
                          <DeleteIcon
                            onClick={() => {
                              setActionId(item?.id);
                              setOpenDelete(true);
                            }}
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
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        </Grid>
        <Grid item xs={12} textAlign="right">
          <MuiSubmitBtn text={updateid ? t('update') : t('save')} />
          <MuiSubmitBtn type="reset" text={t('reset')} color="btnColor" />
        </Grid>
      </Grid>
    </MuiDialog>
  );
};

export default AddUpdateInsurancePackageModal;

const Titles = [
  'service_code',
  'other_code',
  'service_description',
  'price',
  'quantity',
  'discount',
  'total',
  'action',
];

const packageStatusList = ['Enabled', 'Disabled'];

const packageApprovalsList = [
  { id: 1, title: 'yes' },
  { id: 2, title: 'no' },
];

const genderList = [
  { id: 1, title: 'male' },
  { id: 2, title: 'female' },
  { id: 3, title: 'both' },
  { id: 4, title: 'other' },
];

const headerWrapper = {
  textAlign: 'center',
  textTransform: 'uppercase',
  letterSpacing: '7px',
  fontWeight: 'bold',
  color: (theme) => theme.palette.primary.dark,
};

const iconWrapper = {
  position: 'absolute',
  margin: '4px',
  padding: '2px',
  top: '0',
  right: '0',
  color: (theme) => theme.palette.gray[500],
  borderRadius: '2px',
};

const contentWrapper = {
  paddingTop: '2rem !important',
  padding: '2rem',
};
