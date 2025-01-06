import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiTextField from 'src/components/form/MuiTextField';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { currentTime, getToday } from 'src/constants/helper';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { GetBuUsers } from '../config/SalesInvoiceApi';

const AddupdateSalesInvoiceDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const {
    control,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_id: '',
      show_time_date: false,
      invoice_time: currentTime(),
      invoice_date: getToday(),
      warehouses_id: '',
      patient_id: '',
      patient_gender: '',
      bill_type: '',
      patient_country: '',
      patient_IqamaID: '',
      staff_id: '',
      comment: '',
      cost_center_id: '',
      receipt_amount: 0,
      advance_amount: 0,
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { buUserList } = useSelector((state) => state.AuthSlice);
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  useEffect(() => {
    if (userData?.id) {
      dispatch(GetReportBUApi(userData?.id))
        .unwrap()
        .then(({ data: { data } }) => {
          var buId = data?.length > 0 ? data[0]?.id : '';
          setValue('business_unit_id', buId && data[0]);
          dispatch(GetBuUsers(buId));
        });
    }
  }, []);

  // const handleUseropen = () => {
  //   dispatch(GetBranchUsersMtReq(watch('business_unit_id')?.id || ''))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data.success) {
  //         setUsersList(data?.data || []);
  //       }
  //     });
  // };

  const handleChangeUser = (newValue) => {
    // dispatch(
    //   GetStaffWarehouse({
    //     customer_id: newValue ? newValue?.id : '',
    //     business_unit_id: watch('business_unit_id') ? watch('business_unit_id')?.id : '',
    //   })
    // )
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       const Twh = warehouseList.find((v) => Number(v?.id) === Number(data?.data?.room_id));
    //       setValue('set_target_warehouse', Twh || '');
    //     }
    //   });
    // if (id) {
    //   dispatch(
    //     handleMtReqActivityLogs({
    //       check: 'addUpdate',
    //       id: `User`,
    //       newLog: newValue?.name || 'N/A',
    //       updatedBy: userData?.name,
    //       prevValue: singleMtReq?.user_information?.name || ' N/A',
    //     })
    //   );
    // }
    setValue('customer_id', newValue);
  };

  const handleInvBUChange = (newValue) => {
    // if (id) {
    //   dispatch(
    //     handleMtReqActivityLogs({
    //       check: 'addUpdate',
    //       id: `Business Unit`,
    //       newLog: newValue?.name || 'N/A',
    //       updatedBy: userData?.name,
    //       prevValue: singleMtReq?.business_unit_information?.name || ' N/A',
    //     })
    //   );
    //   dispatch(
    //     handleMtReqActivityLogs({
    //       check: 'addUpdate',
    //       id: `Target Warehouse`,
    //       newLog: 'N/A',
    //       updatedBy: userData?.name,
    //       prevValue: singleMtReq?.target_warehouse_information?.name || 'N/A',
    //     })
    //   );
    //   dispatch(
    //     handleMtReqActivityLogs({
    //       check: 'addUpdate',
    //       id: `User`,
    //       newLog: 'N/A',
    //       updatedBy: userData?.name,
    //       prevValue: singleMtReq?.user_information?.name || 'N/A',
    //     })
    //   );
    // }
    // setValue('business_unit_id', newValue);
    // setValue('customer_id', '');
    // setValue('set_target_warehouse', '');
    // dispatch(BranchWarehouse(newValue?.id))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data.success) {
    //       setWarehouseList(data?.data);
    //     }
    //   });
  };

  return (
    <>
      <Grid container spacing={2} noValidate>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={2}>
            <Grid item xs={6} md={3}>
              <MuiAutoComplete
                name="business_unit_id"
                label={t('branch')}
                disabled={viewOnly}
                disableClearable={true}
                list={reportBUList || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('business_unit_id') || ''}
                getOptionLabel={(option) => option?.name || reportBUList[0]?.name}
                changehandler={(newValue) => handleInvBUChange(newValue)}
                isRequired={false}
                control={control}
                rules={{
                  required: false,
                }}
                placeholder={t('choose')}
              />
            </Grid>
            <Grid item xs={6} md={3}>
              <MuiAutoComplete
                name="customer_id"
                label={t('users')}
                disabled={viewOnly}
                list={buUserList || []}
                // onOpen={() => handleUseropen()}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('customer_id') || ''}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => handleChangeUser(newValue)}
                isRequired={false}
                control={control}
                rules={{
                  required: false,
                }}
                placeholder={t('choose')}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={2}>
            <Grid item xs={12} marginBottom="6px">
              <MuiCheckBox
                name="show_time_date"
                // disabled={viewOnly}
                label={t('edit_date_and_time')}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <CustomDatePickerFrmHok
                name={'invoice_date'}
                control={control}
                label="Date"
                readOnly={!watch('show_time_date')}
                errors={errors}
                selected={watch('date_of_birth')}
                maxDate={new Date()}
                // onChange={(newValue) => handleDateOfBirth(newValue)}
                isRequired={true}
                rules={{
                  required: true,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <MuiTextField
                name="invoice_time"
                label={t('time')}
                type="time"
                disabled={!watch('show_time_date')}
                required={false}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </>
  );
};

export default AddupdateSalesInvoiceDetails;
