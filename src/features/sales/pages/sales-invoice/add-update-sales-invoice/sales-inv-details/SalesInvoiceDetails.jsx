import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { currentTime, getToday } from 'src/constants/helper';
import { GetReportBUApi } from 'src/features/reports/config/ReportsApi';
import {
  ApproveTaxInvoice,
  DraftTaxInvoice,
  GetBuUsers,
  GetSalesBranchWarehouse,
  UpdateTaxInvoice,
  ViewApprovedTaxInvoice,
  ViewTaxInvoice,
} from '../../config/SalesInvoiceApi';
import { LoadingButton } from '@mui/lab';
import { handleInvSaleGE, handleSaleInvStatus, handleSalesInvTableData } from '../../config/SalesInvoiceSlice';
import SaleinvActivityLogs from '../SaleinvActivityLogs';
import SalesBranchDetails from '../SalesBranchDetails';
import SalesCustomerDetails from '../SalesCustomerDetails';
import SalesCashInvDetails from './SalesCashInvDetails';
import SalesInsInvDetails from './SalesInsInvDetails';
import SalesInsInvoiceFooter from '../sales-inv-footer/SalesInsInvoiceFooter';
import SalesCashInvoiceFooter from '../sales-inv-footer/SalesCashInvoiceFooter';
import SalesInvSideModal from '../sales-inv-side-modal';
import { toast } from 'react-toastify';
import SaleInvGeneralEntryCollapse from './sale-inv-general-entry/SaleInvGeneralEntryCollapse';
import { prepareDataWithGroupTitlesAndSummary } from 'src/features/billing-new/payments/service-order-payment';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';

const SalesInvoiceDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const childRef = useRef(null);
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
      patient_id: '',
      default_warehouse_id: '',
      show_time_date: false,
      invoice_time: currentTime(),
      invoice_date: getToday(),
      comment: '',
      term_conditions: '',
      supply_date: getToday(),
    },
  });
  const { userData } = useSelector((state) => state.AuthSlice);
  const { selectedInvsList, saleInvStatus, isSaleInvLoading, taxInvObj } = useSelector(
    (state) => state.SalesInvoiceSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;

  const [open, setOpen] = useState(false);

  const handleCashDraftData = (viewObj) => {
    dispatch(GetBuUsers(viewObj?.business_unit_id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const findOne = data?.data?.find((i) => i?.customer_id == viewObj?.cusotmers[0]?.customer_id);
          setValue('customer_id', findOne);
          setValue('patient_id', viewObj?.patient_information);
        }
      });
    var geList = [];
    viewObj?.general_ledger?.ledger?.forEach((pItem) => {
      var viewObj = {
        ...pItem,
        account_id: pItem?.account_information || null,
      };
      geList.push(viewObj);
    });
    dispatch(
      handleInvSaleGE({
        check: 'list',
        newValue: geList,
      })
    );
    if (viewObj?.business_unit_information?.id) {
      dispatch(GetSalesBranchWarehouse(viewObj?.business_unit_information?.id));
    }
    dispatch(
      handleSalesInvTableData({
        check: 'salesCalc',
        companyType: 'Cash',
        customerArr: [viewObj?.cusotmers[0]],
        isDraftUpdate: true,
        type: viewObj?.patient_information?.id_type,
      })
    );
  };

  const handleInsDraftData = (viewObj) => {
    dispatch(GetBuUsers(viewObj?.business_unit_id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const findOne = data?.data?.find((i) => i?.id == viewObj?.insurance_company_id);
          setValue('customer_id', findOne);
        }
      });
    // var sArr = [];
    // viewObj?.services?.forEach((item) => {
    //   sArr.push({
    //     ...item,
    //     tax: item?.vat,
    //     co_insurance: 0,
    //     vat_on_co_insurance: 0,
    //     vat_exemption_co_insurance: 0,
    //     insurance_credit_receivable: 0,
    //     vat_on_insurance_credit_receivable: 0,
    //     vat_exemption_insurance_credit_receivable: 0,
    //     net_insurance_credit_receivable: 0,
    //     patient_vat_amount: 0,
    //     net_patient_share: 0,
    //     ins_credit_vat_amount: 0,
    //     net_ins_credit_share: 0,
    //   });
    // });

    // var newObj = {
    //   gross_amount: viewObj?.gross_amount,
    //   discount_amount: viewObj?.discount_amount,
    //   net_before_vat: viewObj?.net_before_vat,
    //   tax: viewObj?.tax,
    //   co_insurance: viewObj?.performa_invoice_information?.co_insurance,
    //   vat_on_co_insurance: viewObj?.performa_invoice_information?.vat_on_co_insurance,
    //   vat_exemption_co_insurance: viewObj?.performa_invoice_information?.citizen_vat_exemption,
    //   insurance_credit_receivable: viewObj?.performa_invoice_information?.insurance_receivable,
    //   vat_on_insurance_credit_receivable: viewObj?.performa_invoice_information?.vat_on_insurance_receivable,
    //   vat_exemption_insurance_credit_receivable:
    //     viewObj?.performa_invoice_information?.vat_exemption_insurance_receivable,
    //   supply_date: viewObj?.create_date,
    //   net_insurance_credit_receivable: viewObj?.performa_invoice_information?.net_insurance_receivable,
    //   net_amount: viewObj?.performa_invoice_information?.net_amount,
    // };
    // dispatch(
    //   handleSalesInvTableData({
    //     check: 'list',
    //     newList: viewObj?.services,
    //     newObj,
    //   })
    // );
    dispatch(handleSalesInvTableData({ check: 'proformaItem', pArr: viewObj?.services }));
  };

  const handleDraftViewSalesInv = (pId) => {
    dispatch(ViewTaxInvoice(pId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const viewObj = data?.data;
          dispatch(GetReportBUApi(viewObj?.business_unit_id));
          var cdate = viewObj?.create_date?.split(' ')[0];
          var ctime = viewObj?.create_date?.split(' ')[1];
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          setValue('business_unit_id', viewObj?.business_unit_information);
          setValue('supply_date', viewObj?.month_supply_date);
          setValue('term_conditions', viewObj?.term_conditions);
          if (viewObj?.invoice_type === 'Cash') {
            handleCashDraftData(viewObj);
          } else if (viewObj?.invoice_type === 'Insurance') {
            handleInsDraftData(viewObj);
          }
        }
      });
  };

  const handleCashApproveData = (viewObj) => {
    const cuObj = viewObj?.cusotmers?.length > 0 ? viewObj?.cusotmers[0] : null;
    setValue('customer_id', {
      ...cuObj,
      company_type: 'Cash',
    });
    setValue('patient_id', viewObj?.patient_information);

    var fObj = {
      gross_amount: viewObj?.gross_amount,
      discount_amount: viewObj?.discount_amount,
      before_vat: viewObj?.net_before_vat,
      vat: viewObj?.tax,
      // cash_invoice_information
      citizen_vat_exemption: viewObj?.cash_invoice_information?.citizen_vat_exemption,
      net_amount: viewObj?.cash_invoice_information?.net_amount,
      co_insurance_with_vat: viewObj?.cash_invoice_information?.net_amount,
      co_insurance: viewObj?.cash_invoice_information?.co_insurance,
      vat_on_co_insurance: viewObj?.cash_invoice_information?.vat_on_co_insurance,
      // credit invoice info
      insurance_credit_receivable: 0,
      vat_on_insurance_credit_receivable: 0,
      citizen_vat_exemption_insurance_credit_receivable: 0,
      net_insurance_credit_receivable: 0,
    };
    var combineArr = [...viewObj?.services, ...viewObj?.products];
    var newArr = [];
    combineArr?.map((item) => {
      newArr.push({
        ...item,
        type: item?.warehouse_information?.id ? 'Product' : 'Service',
        warehouse_id: item?.warehouse_information,
        tax: item?.vat,
        vat: item?.vat_amount,
      });
    });
    const lgArr = prepareDataWithGroupTitlesAndSummary(viewObj?.general_ledger);

    dispatch(
      handleSalesInvTableData({
        check: 'list',
        newList: newArr,
        newObj: fObj,
        ledgerList: lgArr,
      })
    );
  };

  const handleInsApproveData = (viewObj) => {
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
    var arr = [];
    viewObj?.services?.map((i) => {
      var voci = (i?.vat / 100) * i?.deductible_co_insurance_amount;
      var voicr = (i?.vat / 100) * i?.deductible_credit_insurance_amount;
      var nicr = i?.deductible_credit_insurance_amount + voicr - i?.ins_credit_vat_exempt;
      arr.push({
        ...i,
        id: i?.id,
        english_description: i?.service_description_english,
        tax: i?.vat_amount,
        co_insurance: i?.deductible_co_insurance_amount,
        vat_on_co_insurance: voci,
        vat_exemption_co_insurance: i?.vat_exemption,
        insurance_credit_receivable: i?.deductible_credit_insurance_amount,
        vat_on_insurance_credit_receivable: voicr,
        vat_exemption_insurance_credit_receivable: i?.ins_credit_vat_exempt,
        net_insurance_credit_receivable: nicr,
      });
    });
    dispatch(
      handleSalesInvTableData({
        check: 'list',
        newList: arr,
        newObj,
        ledgerList: [],
      })
    );
  };

  const handleApproveViewSalesInv = (pId) => {
    dispatch(ViewApprovedTaxInvoice(pId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const viewObj = data?.data;
          const buInfo = JSON.parse(viewObj?.invoice_information?.business_unit_info || null);
          var cdate = viewObj?.create_date?.split(' ')[0];
          var ctime = viewObj?.create_date?.split(' ')[1];
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          setValue('business_unit_id', buInfo);
          setValue('supply_date', viewObj?.month_supply_date);
          setValue('term_conditions', viewObj?.term_conditions);
          if (viewObj?.invoice_type === 'Cash') {
            handleCashApproveData(viewObj);
          } else if (viewObj?.invoice_type === 'Insurance') {
            handleInsApproveData(viewObj);
          }
        }
      });
  };

  useEffect(() => {
    if (id) {
      if (viewOnly) {
        handleApproveViewSalesInv(id);
      } else {
        handleDraftViewSalesInv(id);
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

  const handleAddupdateSaleInv = (type) => {
    const obj = childRef.current?.getData();
    // console.log({ obj });
    // return;
    if (id) {
      if (type === 'Approved') {
        const body = {
          id,
          obj: {
            ...obj,
            performa_invoice_id: taxInvObj?.performa_invoice_information?.id,
            type,
          },
        };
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
              handleApproveViewSalesInv(data?.data?.id);
              navigate(`/sales/sales-invoices/${data?.data?.id}`, {
                state: {
                  isView: true,
                },
              });
            }
          });
      }
      if (type === 'Draft') {
        const body = {
          id,
          obj: {
            ...obj,
            performa_invoice_id: taxInvObj?.performa_invoice_information?.id,
          },
        };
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
              handleDraftViewSalesInv(data?.data?.id);
              navigate(`/sales/sales-invoices/${data?.data?.id}`);
              dispatch(handleSaleInvStatus(false));
            }
          });
      }
    } else {
      // return;
      dispatch(DraftTaxInvoice(obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            reset();
            dispatch(
              handleSalesInvTableData({
                check: 'reset',
              })
            );
            handleDraftViewSalesInv(data?.data?.id);
            navigate(`/sales/sales-invoices/${data?.data?.id}`);
            dispatch(handleSaleInvStatus(false));
          }
        });
    }
  };

  const handleAddItems = () => {
    if (!watch('business_unit_id')?.id) toast.warn('Please select Business Unit first.');
    else if (!watch('customer_id')?.customer_id) toast.warn('Please select customer first.');
    else if (watch('customer_id')?.company_type === 'Cash' && !watch('patient_id')?.id)
      toast.warn('Please select Patient first.');
    else setOpen(true);
    // dispatch(handleSalesInvTableData({ check: 'add', newobj: {} }));
  };

  return (
    <>
      <Grid container spacing={2} marginTop noValidate>
        <Grid item xs={12} lg={6}>
          <SalesBranchDetails control={control} watch={watch} setValue={setValue} errors={errors} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <SalesCustomerDetails control={control} watch={watch} errors={errors} />
        </Grid>
        {(!watch('customer_id') || watch('customer_id')?.company_type === 'Cash') && (
          <SalesCashInvDetails watch={watch} ref={childRef} />
        )}
        {watch('customer_id')?.company_type === 'Insurance' && <SalesInsInvDetails watch={watch} ref={childRef} />}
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
        {(!watch('customer_id') || watch('customer_id')?.company_type === 'Cash') && <SalesCashInvoiceFooter />}
        {watch('customer_id')?.company_type === 'Insurance' && <SalesInsInvoiceFooter />}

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
        {(!watch('customer_id') || watch('customer_id')?.company_type === 'Cash') && (
          <Grid item xs={12}>
            <SaleInvGeneralEntryCollapse />
          </Grid>
        )}
        <Grid item xs={12}>
          <TermsAndConditionsDropdown
            readOnly={viewOnly}
            inputValue={watch('term_conditions')}
            handleChange={(val) => {
              setValue('term_conditions', val);
              // dispatch(handleCashInvoiceStatus(true));
            }}
          />
        </Grid>
        <Grid item xs={12}>
          <SaleinvActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
      {open && <SalesInvSideModal open={open} close={() => setOpen(false)} watch={watch} />}
    </>
  );
};

export default SalesInvoiceDetails;
