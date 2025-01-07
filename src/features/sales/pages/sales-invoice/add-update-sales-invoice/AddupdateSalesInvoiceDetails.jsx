import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiTextField from 'src/components/form/MuiTextField';
import CustomDatePickerFrmHok from 'src/components/form/ReactDatePicker/CustomDatePickerFrmHok';
import { currentTime, getDateFormate, getToday } from 'src/constants/helper';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import { DraftTaxInvoice, GetBuUsers } from '../config/SalesInvoiceApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import SalesInvSideModal from './sales-inv-side-modal';
import SalesSelectedItemsTable from './sales-inv-selected-item-table';
import { toast } from 'react-toastify';
import SalesInvFooter from './SalesInvFooter';
import { LoadingButton } from '@mui/lab';
import { ar } from 'date-fns/locale';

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
      comment: '',
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { buUserList, selectedInvsList, saleInvStatus, isSaleInvLoading, salesFooterObj } = useSelector(
    (state) => state.SalesInvoiceSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  const [open, setOpen] = useState(false);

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

  const handleAddItems = () => {
    if (!watch('business_unit_id')?.id) toast.warn('Please select Business Unit first.');
    else if (!watch('customer_id')?.customer_id) toast.warn('Please select customer first.');
    else setOpen(true);
    // dispatch(handleSalesInvTableData({ check: 'add', newobj: {} }));
  };

  // finalObj.gross_amount = invObj.gross_amount - creditNoteObj.gross_amount;
  // finalObj.discount_amount = invObj.discount_amount - creditNoteObj.discount_amount;
  // finalObj.net_before_vat = invObj.net_before_vat - creditNoteObj.net_before_vat;
  // finalObj.tax = invObj.tax - creditNoteObj.tax;
  // finalObj.co_insurance = invObj.co_insurance - creditNoteObj.co_insurance;
  // finalObj.vat_on_co_insurance = invObj.vat_on_co_insurance - creditNoteObj.vat_on_co_insurance;
  // finalObj.vat_exemption_co_insurance =
  //   invObj.vat_exemption_co_insurance - creditNoteObj.vat_exemption_co_insurance;
  // finalObj.insurance_credit_receivable =
  //   invObj.insurance_credit_receivable - creditNoteObj.insurance_credit_receivable;
  // finalObj.vat_on_insurance_credit_receivable =
  //   invObj.vat_on_insurance_credit_receivable - creditNoteObj.vat_on_insurance_credit_receivable;
  // finalObj.vat_exemption_insurance_credit_receivable =
  //   invObj.vat_exemption_insurance_credit_receivable - creditNoteObj.vat_exemption_insurance_credit_receivable;
  // finalObj.net_insurance_credit_receivable =
  //   invObj.net_insurance_credit_receivable - creditNoteObj.net_insurance_credit_receivable;

  const handleSelectedArr = () => {
    var arr = [];
    selectedInvsList?.map((i) => {
      arr.push({
        service_package_id: '',
        type: '',
        code: '',
        nphies_code: '',
        english_description: 'Medical Service',
        arabic_description: '',
        classification: '',
        sub_classification: '',
        service_type: '',
        quantity: i?.quantity,
        price: 0,
        gross_amount: i?.gross_amount,
        discount: 0,
        discount_amount: i?.discount_amount,
        discount_type: '%',
        before_vat: i?.net_before_vat,
        tax: i?.tax,
        vat: 0,
        patient_share: i?.co_insurance,
        credit_insurance_share: i?.insurance_credit_receivable,
        vat_exemption: i?.vat_exemption_co_insurance,
        ins_credit_vat_exempt: i?.vat_exemption_insurance_credit_receivable,
        net_amount: i?.net_insurance_credit_receivable,
        service_duration: '',
        no_of_session: '',
      });
    });
    return arr;
  };

  const handleAddupdateSaleInv = () => {
    const insObj = {
      gross_amount: salesFooterObj?.gross_amount,
      discount_amount: salesFooterObj?.discount_amount,
      net_before_vat: salesFooterObj?.net_before_vat,
      tax: salesFooterObj?.tax,
      co_insurance: salesFooterObj?.co_insurance,
      vat_on_co_insurance: salesFooterObj?.vat_on_co_insurance,
      citizen_vat_exemption: salesFooterObj?.vat_exemption_co_insurance,
      net_amount: 0, //check
      insurance_credit_receivable: salesFooterObj?.insurance_credit_receivable,
      vat_on_insurance_credit_receivable: salesFooterObj?.vat_on_insurance_credit_receivable,
      vat_exemption_insurance_credit_receivable: salesFooterObj?.vat_exemption_insurance_credit_receivable,
      net_insurance_credit_receivable: salesFooterObj?.net_insurance_credit_receivable,
      credit_id: '',
      insurance_id: watch('customer_id')?.customer_id,
      paid_status: 'Unpaid',
    };
    const body = {
      invoice_date: getDateFormate(watch('invoice_date') || getToday()),
      invoice_time: watch('invoice_time'),
      business_unit_id: watch('business_unit_id')?.id,
      invoice_type: 'Insurance',
      invoice_ids: [3393, 3394], // need to ask
      comment: watch('comment') || '',
      invoice_service: handleSelectedArr(),
      invoice_information: insObj,
      customer_id: watch('customer_id')?.id,
    };
    if (id) {
    } else {
      dispatch(DraftTaxInvoice(body));
    }
  };

  return (
    <>
      <Grid container spacing={2} noValidate>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={2}>
            <Grid item xs={6} md={6}>
              <MuiAutoComplete
                name="business_unit_id"
                label={t('branch')}
                disabled={viewOnly}
                disableClearable={true}
                list={reportBUList || []}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('business_unit_id') || ''}
                getOptionLabel={(option) => option?.name || reportBUList[0]?.name || ''}
                changehandler={(newValue) => handleInvBUChange(newValue)}
                isRequired={false}
                control={control}
                rules={{
                  required: false,
                }}
                placeholder={t('choose')}
              />
            </Grid>
            <Grid item xs={6} md={6}>
              <MuiAutoComplete
                name="customer_id"
                label={t('Customer')}
                disabled={viewOnly}
                list={buUserList || []}
                // onOpen={() => handleUseropen()}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                value={watch('customer_id') || ''}
                getOptionLabel={(option) => option?.customer_information?.name || ''}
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
        <Grid item xs={12}>
          <SalesSelectedItemsTable tableData={selectedInvsList} />
        </Grid>
        <Grid item xs={12}>
          <MuiSubmitBtn
            text="new"
            type="button"
            width="5rem"
            height="2rem"
            textSize="16px"
            startIcon={<AddIcon />}
            onClick={() => handleAddItems()}
          />
        </Grid>
        <SalesInvFooter />

        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!saleInvStatus && approve_invoice?.add ? (
              <LoadingButton
                loading={isSaleInvLoading}
                type="button"
                disabled={selectedInvsList?.length === 0}
                width="9rem"
                variant="contained"
                onClick={() => handleAddupdateSaleInv('Approved')}
              >
                {t('save_as_approve')}
              </LoadingButton>
            ) : (
              (saleInvStatus || draft_invoice?.add) && (
                <LoadingButton
                  loading={isSaleInvLoading}
                  type="button"
                  disabled={selectedInvsList?.length === 0}
                  width="9rem"
                  variant="contained"
                  onClick={() => handleAddupdateSaleInv('Draft')}
                >
                  {t('save_as_draft')}
                </LoadingButton>
              )
            )}
          </Grid>
        )}
      </Grid>
      <SalesInvSideModal open={open} close={() => setOpen(false)} watch={watch} />
    </>
  );
};

export default AddupdateSalesInvoiceDetails;
