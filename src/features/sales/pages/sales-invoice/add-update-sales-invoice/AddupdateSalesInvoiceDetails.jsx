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
import { currentTime, getDateFormate, getDiscountPercent, getToday } from 'src/constants/helper';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import {
  ApproveTaxInvoice,
  DraftTaxInvoice,
  GetBuUsers,
  UpdateTaxInvoice,
  ViewApprovedTaxInvoice,
  ViewTaxInvoice,
} from '../config/SalesInvoiceApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import SalesInvSideModal from './sales-inv-side-modal';
import SalesSelectedItemsTable from './sales-inv-selected-item-table';
import { toast } from 'react-toastify';
import SalesInvFooter from './SalesInvFooter';
import { LoadingButton } from '@mui/lab';
import { ar } from 'date-fns/locale';
import { handleSaleInvStatus, handleSalesInvTableData } from '../config/SalesInvoiceSlice';
import SaleinvActivityLogs from './SaleinvActivityLogs';
import moment from 'moment';

const AddupdateSalesInvoiceDetails = ({ isViewOnly }) => {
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
      supply_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { reportBUList } = useSelector((state) => state.ReportsSlice);
  const { buUserList, selectedInvsList, saleInvStatus, isSaleInvLoading, salesFooterObj, saleInvIds, taxInvObj } =
    useSelector((state) => state.SalesInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  const buID = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0]?.id;

  console.log(watch('supply_date'));

  const [open, setOpen] = useState(false);

  const handleDraftViewProformaInv = (pId) => {
    dispatch(ViewTaxInvoice(pId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const viewObj = data?.data;
          dispatch(GetReportBUApi(viewObj?.business_unit_id));
          setValue('business_unit_id', viewObj?.business_unit_information);
          setValue('supply_date', viewObj?.month_supply_date);
          setValue('invoice_date', viewObj?.create_date);
          dispatch(GetBuUsers(viewObj?.business_unit_id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id == viewObj?.insurance_company_id);
                setValue('customer_id', findOne);
              }
            });
          var newObj = {
            gross_amount: viewObj?.gross_amount,
            discount_amount: viewObj?.discount_amount,
            net_before_vat: viewObj?.net_before_vat,
            tax: viewObj?.tax,
            co_insurance: viewObj?.performa_invoice_information?.co_insurance,
            vat_on_co_insurance: viewObj?.performa_invoice_information?.vat_on_co_insurance,
            vat_exemption_co_insurance: viewObj?.performa_invoice_information?.citizen_vat_exemption,
            insurance_credit_receivable: viewObj?.performa_invoice_information?.insurance_receivable,
            vat_on_insurance_credit_receivable: viewObj?.performa_invoice_information?.vat_on_insurance_receivable,
            vat_exemption_insurance_credit_receivable:
              viewObj?.performa_invoice_information?.vat_exemption_insurance_receivable,
            supply_date: viewObj?.create_date,
            net_insurance_credit_receivable: viewObj?.performa_invoice_information?.net_insurance_receivable,
            net_amount: viewObj?.performa_invoice_information?.net_amount,
          };
          dispatch(
            handleSalesInvTableData({
              check: 'list',
              newList: viewObj?.services,
              newObj,
            })
          );
        }
      });
  };

  const handleApproveViewProformaInv = (pId) => {
    dispatch(ViewApprovedTaxInvoice(pId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const viewObj = data?.data;
          dispatch(GetReportBUApi(viewObj?.business_unit_id));
          setValue('business_unit_id', viewObj?.business_unit_information);
          setValue('invoice_date', viewObj?.approved_date);
          setValue('supply_date', viewObj?.month_supply_date);
          console.log({ viewObj });
          dispatch(GetBuUsers(viewObj?.business_unit_id))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id == viewObj?.insurance_company_id);
                setValue('customer_id', findOne);
              }
            });
          var newObj = {
            gross_amount: viewObj?.gross_amount,
            discount_amount: viewObj?.discount_amount,
            net_before_vat: viewObj?.net_before_vat,
            tax: viewObj?.tax,
            co_insurance: viewObj?.performa_invoice_information?.co_insurance,
            vat_on_co_insurance: viewObj?.performa_invoice_information?.vat_on_co_insurance,
            vat_exemption_co_insurance: viewObj?.performa_invoice_information?.citizen_vat_exemption,
            insurance_credit_receivable: viewObj?.performa_invoice_information?.insurance_receivable,
            vat_on_insurance_credit_receivable: viewObj?.performa_invoice_information?.vat_on_insurance_receivable,
            vat_exemption_insurance_credit_receivable:
              viewObj?.performa_invoice_information?.vat_exemption_insurance_receivable,
            net_insurance_credit_receivable: viewObj?.performa_invoice_information?.net_insurance_receivable,
            net_amount: viewObj?.performa_invoice_information?.net_amount,
          };
          dispatch(
            handleSalesInvTableData({
              check: 'list',
              newList: viewObj?.services,
              newObj,
            })
          );
        }
      });
  };

  useEffect(() => {
    if (id) {
      if (viewOnly) {
        handleApproveViewProformaInv(id);
      } else {
        handleDraftViewProformaInv(id);
      }
    } else {
      if (userData?.id) {
        dispatch(GetReportBUApi(userData?.id))
          .unwrap()
          .then(({ data: { data } }) => {
            var buId = data?.length > 0 ? data[0]?.id : '';
            setValue('business_unit_id', buId && data[0]);
            dispatch(GetBuUsers(buId));
            dispatch(
              handleSalesInvTableData({
                check: 'reset',
              })
            );
          });
      }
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
    setValue('customer_id', newValue);
    dispatch(handleSaleInvStatus(true));
    dispatch(
      handleSalesInvTableData({
        check: 'reset',
      })
    );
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
  };

  const handleInvBUChange = (newValue) => {
    dispatch(handleSaleInvStatus(true));
    setValue('customer_id', null);
    setValue('business_unit_id', newValue);
    dispatch(
      handleSalesInvTableData({
        check: 'reset',
      })
    );
  };

  const handleAddItems = () => {
    if (!watch('business_unit_id')?.id) toast.warn('Please select Business Unit first.');
    else if (!watch('customer_id')?.customer_id) toast.warn('Please select customer first.');
    else setOpen(true);
    // dispatch(handleSalesInvTableData({ check: 'add', newobj: {} }));
  };

  const handleSelectedArr = () => {
    var invArr = [];
    selectedInvsList?.map((i) => {
      var discPercent = getDiscountPercent(i?.discount_amount, i?.quantity, i?.price);
      invArr.push({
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
        price: i?.gross_amount,
        gross_amount: i?.gross_amount,
        discount: discPercent,
        discount_amount: i?.discount_amount,
        discount_type: 'Amt',
        before_vat: i?.net_before_vat,
        tax: '15',
        vat: i?.tax,
        patient_share: i?.co_insurance,
        credit_insurance_share: i?.insurance_credit_receivable,
        vat_exemption: i?.vat_exemption_co_insurance,
        ins_credit_vat_exempt: i?.vat_exemption_insurance_credit_receivable,
        net_amount: i?.net_insurance_credit_receivable,
        service_duration: '',
        no_of_session: '',
        patient_vat_amount: i?.patient_vat_amount,
        net_patient_share: i?.net_patient_share,
        ins_credit_vat_amount: i?.ins_credit_vat_amount,
        net_ins_credit_share: i?.net_ins_credit_share,
      });
    });
    return { invArr };
  };

  const handleAddupdateSaleInv = (type) => {
    const { invArr } = handleSelectedArr();
    const insObj = {
      gross_amount: salesFooterObj?.gross_amount,
      discount_amount: salesFooterObj?.discount_amount,
      net_before_vat: salesFooterObj?.net_before_vat,
      tax: salesFooterObj?.tax,
      co_insurance: salesFooterObj?.co_insurance,
      supply_date: watch('supply_date') ? moment(watch('supply_date')).format('DD-MM-YYYY') : getToday(),
      supply_time: moment().format('h:mm A'),
      vat_on_co_insurance: salesFooterObj?.vat_on_co_insurance,
      citizen_vat_exemption: salesFooterObj?.vat_exemption_co_insurance,
      net_amount: salesFooterObj?.net_amount,
      insurance_credit_receivable: salesFooterObj?.insurance_credit_receivable,
      vat_on_insurance_credit_receivable: salesFooterObj?.vat_on_insurance_credit_receivable,
      vat_exemption_insurance_credit_receivable: salesFooterObj?.vat_exemption_insurance_credit_receivable,
      net_insurance_credit_receivable: salesFooterObj?.net_insurance_credit_receivable,
      credit_id: '',
      insurance_id: watch('customer_id')?.id,
      paid_status: 'Unpaid',
    };
    const body = {
      id,
      obj: {
        invoice_date: watch('invoice_date') ? moment(watch('invoice_date')).format('DD-MM-YYYY') : getToday(),
        invoice_time: watch('invoice_time'),
        business_unit_id: watch('business_unit_id')?.id,
        invoice_type: 'Insurance',
        invoice_ids: saleInvIds,
        comment: watch('comment') || '',
        supply_date: watch('supply_date') ? moment(watch('supply_date')).format('DD-MM-YYYY') : getToday(),
        supply_time: moment().format('h:mm'),
        activity_log: '',
        invoice_service: invArr,
        invoice_information: insObj,
        customer_id: watch('customer_id')?.customer_id,
      },
    };
    if (id) {
      if (type === 'Approved') {
        body.obj.performa_invoice_id = taxInvObj?.performa_invoice_information?.id;
        dispatch(ApproveTaxInvoice(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              reset();
              dispatch(
                handleSalesInvTableData({
                  check: 'reset',
                })
              );
              handleApproveViewProformaInv(data?.data?.id)
              navigate(`/sales/sales-invoices/${data?.data?.id}`, {
                state: {
                  isView: true
                }
              });
            }
          });
      }

      if (type === 'Draft') {
        body.obj.performa_invoice_id = taxInvObj?.performa_invoice_information?.id;
        dispatch(UpdateTaxInvoice(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              reset();
              dispatch(
                handleSalesInvTableData({
                  check: 'reset',
                })
              );
              handleDraftViewProformaInv(data?.data?.id);
              navigate(`/sales/sales-invoices/${data?.data?.id}`);
              dispatch(handleSaleInvStatus(false));
            }
          });
      }
    } else {
      console.log({ body });
      // return;
      dispatch(DraftTaxInvoice(body.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            reset();
            dispatch(
              handleSalesInvTableData({
                check: 'reset',
              })
            );
            handleDraftViewProformaInv(data?.data?.id);
            navigate(`/sales/sales-invoices/${data?.data?.id}`);
            dispatch(handleSaleInvStatus(false));
          }
        });
    }
  };

  return (
    <>
      <Grid container spacing={2} marginTop noValidate>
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
            <Grid item xs={6} md={6}>
              <MuiTextField
                label={t('advance_amt')}
                disabled={true}
                inputValue={0}
                sx={{
                  '& .MuiOutlinedInput-input.Mui-disabled': {
                    color: 'green',
                    WebkitTextFillColor: 'green',
                  },
                }}
              />
            </Grid>
            <Grid item xs={6} md={6}>
              <MuiTextField
                label={t('due_amt')}
                disabled={true}
                inputValue={0}
                sx={{
                  '& .MuiOutlinedInput-input.Mui-disabled': {
                    color: 'red',
                    WebkitTextFillColor: 'red',
                  },
                }}
              />
            </Grid>

          </Grid>
        </Grid>
        <Grid item xs={12} lg={6}>
          <Grid container spacing={2}>
            <Grid item xs={12} marginBottom="6px">
              <MuiCheckBox
                name="show_time_date"
                disabled={viewOnly}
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
                disabled={!watch('show_time_date')}
                errors={errors}
                selected={watch('invoice_date')}
                onChange={(newValue) => {
                  dispatch(handleSaleInvStatus(true));
                }}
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
                required={false}
                type="time"
                disabled={!watch('show_time_date')}
                onChange={(newValue) => {
                  dispatch(handleSaleInvStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} lg={6}>
              <CustomDatePickerFrmHok
                name="supply_date"
                label={t('Supply Date')}
                disabled={viewOnly}
                selected={watch('supply_date')}
                onChange={(newValue) => {
                  dispatch(handleSaleInvStatus(true));
                }}
                errors={errors}
                isRequired={true}
                control={control}
                rules={{
                  required: true,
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
            disabled={viewOnly}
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
        <Grid item xs={12}>
          <SaleinvActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
      <SalesInvSideModal open={open} close={() => setOpen(false)} watch={watch} />
    </>
  );
};

export default AddupdateSalesInvoiceDetails;
