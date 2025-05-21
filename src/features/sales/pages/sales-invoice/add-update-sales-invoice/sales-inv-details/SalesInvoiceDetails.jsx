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
  UpdateTaxInvoice,
  ViewApprovedTaxInvoice,
  ViewTaxInvoice,
} from '../../config/SalesInvoiceApi';
import { LoadingButton } from '@mui/lab';
import { handleSaleInvStatus, handleSalesInvTableData } from '../../config/SalesInvoiceSlice';
import SaleinvActivityLogs from '../SaleinvActivityLogs';
import SalesBranchDetails from '../SalesBranchDetails';
import SalesCustomerDetails from '../SalesCustomerDetails';
import SalesCashInvDetails from './SalesCashInvDetails';
import SalesInsInvDetails from './SalesInsInvDetails';
import SalesInsInvoiceFooter from '../sales-inv-footer/SalesInsInvoiceFooter';
import SalesCashInvoiceFooter from '../sales-inv-footer/SalesCashInvoiceFooter';
import SalesInvSideModal from '../sales-inv-side-modal';
import { toast } from 'react-toastify';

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
      show_time_date: false,
      invoice_time: currentTime(),
      invoice_date: getToday(),
      comment: '',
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

  const handleAddupdateSaleInv = (type) => {
    const body = childRef.current?.getData();
    console.log(body);
    return;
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
              handleApproveViewProformaInv(data?.data?.id);
              navigate(`/sales/sales-invoices/${data?.data?.id}`, {
                state: {
                  isView: true,
                },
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
        <Grid item xs={12}>
          <SaleinvActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
      {open && <SalesInvSideModal open={open} close={() => setOpen(false)} watch={watch} />}
    </>
  );
};

export default SalesInvoiceDetails;
