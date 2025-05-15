import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import SimplePaymentTable from './SimplePaymentTable';
import {
  ApproveSimpleDraftPayment,
  DraftSimplePayment,
  GetAdvancePayments,
  GetDraftRefundPayment,
  GetSingleSimplePayment,
  CreateDraftInvPayment,
  PaymentDataFromInvSection,
  PaymentCustomers,
  PaymentDateTime,
  RefundDraftApprovePayment,
  RefundDraftPayment,
  RefundDraftUpdatePayment,
  UpdateSimpleDraftPayment,
  ViewPayment,
  ViewDraftInvPayment,
  UpdateDraftInvPayment,
  ApproveDraftInvPayment,
  CreateInvAdvanceReceipt,
  AmendReceipt,
  ViewApprovePayReceipt,
  GetpaymentAccs,
} from '../config/BillsPaymentApi';
import SOTypeOfPayment from './SOTypeOfPayment';
import PaymentMode from './PaymentMode';
import PaymentFromTo from './PaymentFromTo';
import { currentTime, getDateFormate, getToday } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import SOPaymentActivityLogs from './SOPaymentActivityLogs';
import {
  handleAdvancePayment,
  handleCheckedIdsArr,
  handlePaymentGE,
  handlePaymentInv,
  handlePaymentReceiveTable,
  handlePaymentReset,
  handleSOPaymentStatus,
  handleSplitPaymentMode,
  handleViewPaymentArrs,
  setPaymentLoading,
} from '../config/BillsPaymentSlice';
import SettleAdvance from './SettleAdvance';
import SOPaymentAccountCollapse from '../service-order-payment/SOPaymentAccountCollapse';
import RefundPaymentTable from './RefundPaymentTable';
import moment from 'moment';
import PaymentHeader from './PaymentHeader';
import { LoadingButton } from '@mui/lab';
import PaymentGeneralEntryCollapse from '../components/payment-general-entry/PaymentGeneralEntryCollapse';
import { v4 as uuidv4 } from 'uuid';
import { prepareDataWithGroupTitlesAndSummary } from '../service-order-payment';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';

const AddUpdateSimplePayment = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, setValue, watch, reset } = useForm({
    defaultValues: {
      draft_number: '',
      business_unit_id: '',
      receipt_date: getToday(),
      receipt_time: currentTime(),
      cash_customer_id: '',
      patient_id: '',
      staff_id: '',
      advance_amount: '',
      receipt_amount: 0,
      payment_mode_id: '',
      payment_transaction_id: '',
      bill_type: '',
      account_paid_to: '',
      account_paid_from: '',
      comment: '',
      term_conditions: '',
      party_type: '',
      party_name: '',
      party_bank_account: '',
      payment_type: 'Receive',
    },
  });
  const {
    singleSOPaymentObj,
    draftRefundSinglePayment,
    singlePaymentObj,
    soPaymentStatus,
    advanceGrandTotal,
    paymentFooterCalc,
    paymentPendingInvoiceList,
    advancePaymentList,
    splitPaymentJson,
    refundPaymentsList,
    paymentLoading,
    paymentAccLsit,
    paymentGEList,
  } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_approve_payment } = roleHasPermissionList;
  const buObj = logedinBusinessunitList[0];

  const processLedgerEntries = (ledgerArr) => {
    const ledgerEntries = [];
    var totalDebit = 0;
    var totalCredit = 0;

    // Process ledger entries
    dispatch(GetpaymentAccs())
      .unwrap()
      .then(({ data: accountData }) => {
        if (accountData?.success) {
          ledgerArr?.map((entry, index) => {
            const account = accountData?.data?.find((acc) => acc?.id === entry?.account_id);
            totalDebit += entry?.debit || 0;
            totalCredit += entry?.credit || 0;
            ledgerEntries.push({
              id: entry?.id,
              ref_index: entry?.party_type === 'Customer' ? 9999 : index,
              account_id: account,
              debit: entry?.debit,
              credit: entry?.credit,
              balance: entry?.balance,
              reference_id: entry?.reference_id,
            });
          }) || [];
          var totalObj = {
            id: '',
            ref_index: '',
            account_id: { value: 'Total' },
            debit: totalDebit,
            credit: totalCredit,
            balance: totalDebit - totalCredit || 0,
            reference_id: '',
          };
          ledgerEntries.push(totalObj);
          dispatch(handlePaymentGE({ check: 'list', listArr: ledgerEntries }));
        }
      });
  };

  const GetDataFromInvTypeReceive = (id) => {
    dispatch(handlePaymentReset());
    dispatch(PaymentCustomers());
    dispatch(handleSOPaymentStatus(true));
    dispatch(PaymentDataFromInvSection(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('receipt_date', getToday());
          setValue('receipt_time', currentTime());
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          // setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('payment_type', 'Receive');
          setValue('party_type', 'Customer');
          setValue('receipt_amount', dObj?.pending_amount);

          const invPayArr = [
            {
              invoice_number: `INV - ${dObj?.invoice_number}`,
              patient_information: dObj?.patient_informations,
              net_amount: dObj?.net_amount,
              pending_amount: dObj?.pending_amount,
              paid_amount: dObj?.pending_amount,
            },
          ];

          dispatch(
            handlePaymentInv({
              check: 'list',
              newList: invPayArr,
            })
          );

          dispatch(
            handlePaymentInv({
              check: 'paymentInvCalc',
              receiptAmt: dObj?.pending_amount,
            })
          );

          dispatch(
            GetAdvancePayments({
              patient_id: dObj?.patient_informations?.id,
              branch_receipt_id: '',
              service_order_id: dObj?.serivce_order_ids,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                var newArr = [];
                data?.data?.map((i) => {
                  if (i?.section === 'Service Order Amount') {
                    var isPresent = dObj?.serivce_order_ids?.find((j) => j === i?.service_order_id);
                    if (isPresent) newArr.push(i);
                  } else newArr.push(i);
                });
                dispatch(
                  handleAdvancePayment({
                    check: 'list',
                    newList: newArr,
                  })
                );
              }
            });
        }
      });
  };

  const InvDraftViewPayment = (id) => {
    dispatch(handlePaymentReset());
    dispatch(PaymentCustomers());
    dispatch(ViewDraftInvPayment(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          // setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('payment_type', 'Receive');
          setValue('party_type', 'Customer');
          setValue('receipt_amount', dObj?.receipt_amount);

          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );
          processLedgerEntries(dObj?.general_ledger?.ledger);

          dispatch(PaymentCustomers())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id === dObj?.customer_information?.id);
                setValue('account_paid_from', findOne?.cash_account_information);
                setValue('party_name', findOne);
                setValue('party_bank_account', findOne?.bank_account_number);
              }
            });
          const invPayArr = [
            {
              invoice_number: dObj?.receipt_invoice?.invoice_number,
              patient_information: dObj?.patient_informations,
              net_amount: dObj?.receipt_invoice?.net_amount,
              pending_amount: dObj?.receipt_invoice?.pending_amount,
              paid_amount: dObj?.receipt_invoice?.pay_amount,
            },
          ];
          dispatch(
            handlePaymentInv({
              check: 'list',
              newList: invPayArr,
            })
          );

          dispatch(
            GetAdvancePayments({
              patient_id: dObj?.patient_informations?.id,
              branch_receipt_id: '',
              service_order_id: dObj?.serivce_order_ids || [],
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                var newArr = [];
                data?.data?.map((i) => {
                  if (i?.section === 'Service Order Amount') {
                    var isPresent = dObj?.serivce_order_ids?.find((j) => j === i?.service_order_id);
                    if (isPresent) {
                      const isAdvance = dObj?.receipt_invoice?.advance_use?.find((j) => j?.from_id === i?.id);
                      if (isAdvance) {
                        newArr.push({ ...i, settle_id: isAdvance?.settle_id, allocate_amount: isAdvance?.amount });
                      } else {
                        newArr.push(i);
                      }
                    }
                  } else {
                    const isAdvance = dObj?.receipt_invoice?.advance_use?.find((j) => j?.from_id === i?.id);
                    if (isAdvance) {
                      newArr.push({ ...i, settle_id: isAdvance?.settle_id, allocate_amount: isAdvance?.amount });
                    } else {
                      newArr.push(i);
                    }
                  }
                });
                dispatch(
                  handleAdvancePayment({
                    check: 'list',
                    newList: newArr,
                  })
                );
                dispatch(
                  handleAdvancePayment({
                    check: 'advanceTotal',
                  })
                );
                dispatch(
                  handlePaymentInv({
                    check: 'paymentInvCalc',
                    receiptAmt: dObj?.receipt_invoice?.pay_amount,
                  })
                );
                dispatch(setPaymentLoading(false));
                if (billing_approve_payment?.add) {
                  dispatch(handleSOPaymentStatus(false));
                } else {
                  dispatch(handleSOPaymentStatus(true));
                }
              }
            });
        } else {
          dispatch(setPaymentLoading(false));
        }
      });
  };

  const GetDataTypeReceive = (id) => {
    dispatch(handlePaymentReset());
    dispatch(GetSingleSimplePayment(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.draft_number);
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('payment_type', 'Receive');
          setValue('party_type', 'Customer');
          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );
          processLedgerEntries(dObj?.general_ledger?.ledger);

          dispatch(PaymentCustomers())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id === dObj?.customer_information?.id);
                setValue('account_paid_from', findOne?.cash_account_information);
                setValue('party_name', findOne);
                setValue('party_bank_account', findOne?.bank_account_number);
              }
            });

          const invArr = [];
          dObj?.receipt_invoice?.map((i) => {
            invArr.push({
              ...i,
              paid_amount: i?.total_paid_amount,
              invoice_number: `INV - ${i?.invoice_number}`,
              section: 'Invoice',
            });
          });

          dispatch(
            handlePaymentInv({
              check: 'list',
              newList: invArr,
            })
          );
          dispatch(
            handlePaymentInv({
              check: 'footerCalc',
              newObj: {
                allowcated_amt: dObj?.allocated_amount,
                unAllowcated_amt: dObj?.unallocated_amount,
                diff_amt: 0,
              },
            })
          );
          dispatch(setPaymentLoading(false));
          if (billing_approve_payment?.add && !state?.isAmend) {
            dispatch(handleSOPaymentStatus(false));
          } else {
            dispatch(handleSOPaymentStatus(true));
          }
        } else {
          dispatch(setPaymentLoading(false));
        }
      });
  };

  const GetDataTypePay = (id) => {
    dispatch(handlePaymentReset());
    dispatch(GetDraftRefundPayment(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.draft_number);
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('payment_type', dObj?.type);
          setValue('party_type', 'Customer');
          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );
          processLedgerEntries(dObj?.general_ledger?.ledger);

          dispatch(PaymentCustomers())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id === dObj?.customer_information?.id);
                setValue('account_paid_from', findOne?.cash_account_information);
                setValue('party_name', findOne);
                setValue('party_bank_account', findOne?.bank_account_number);
              }
            });

          dispatch(
            handlePaymentReceiveTable({
              check: 'recvlist',
              newList: dObj?.advance_entry,
            })
          );
          dispatch(
            handlePaymentReceiveTable({
              check: 'paymentRecvCalcFromAdvance',
              receiptAmt: dObj?.receipt_amount,
            })
          );
          var idsArr = [];
          dObj?.advance_entry?.map((i) => {
            if (i?.allocated_amount > 0) {
              idsArr.push(i?.id);
            }
          });
          dispatch(handleCheckedIdsArr(idsArr));

          dispatch(setPaymentLoading(false));
          if (billing_approve_payment?.add) {
            dispatch(handleSOPaymentStatus(false));
          } else {
            dispatch(handleSOPaymentStatus(true));
          }
        } else {
          dispatch(setPaymentLoading(false));
        }
      });
  };

  const handleViewReceive = (id) => {
    dispatch(handlePaymentReset());
    dispatch(ViewPayment(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.receipt_number);
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('payment_type', 'Receive');
          setValue('party_type', 'Customer');
          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );

          const flatData = prepareDataWithGroupTitlesAndSummary(dObj?.general_ledger);
          dispatch(handlePaymentGE({ check: 'list', listArr: flatData }));

          dispatch(PaymentCustomers())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id === dObj?.customer_information?.id);
                setValue('account_paid_from', findOne?.cash_account_information);
                setValue('party_name', findOne);
                setValue('party_bank_account', findOne?.bank_account_number);
              }
            });

          const invArr = [];
          var advanceTotal = 0;
          dObj?.receipt_invoice?.length > 0 &&
            dObj?.receipt_invoice?.map((i) => {
              advanceTotal += parseFloat(i?.paid_amount || 0);
              invArr.push({
                ...i,
                invoice_number: `INV - ${i?.invoice_information?.invoice_number}`,
                section: 'Invoice',
                net_amount: i?.cash_invoice_information?.net_amount,
                pending_amount: i?.cash_invoice_information?.pending_amount,
                patient_information: dObj?.patient_informations,
              });
            });

          dObj?.connection?.length > 0 &&
            dObj?.connection?.map((i) => {
              var invNo = '';
              advanceTotal += parseFloat(i?.pay_amount || 0);
              if (i?.section === 'Service Order') invNo = `SO - ${i?.order_number}`;
              invArr.push({
                ...i,
                invoice_number: invNo,
                net_amount: i?.net_amount,
                pending_amount: i?.pending_amount,
                paid_amount: i?.pay_amount,
                patient_information: dObj?.patient_informations,
              });
            });

          dispatch(
            handlePaymentInv({
              check: 'list',
              newList: invArr,
            })
          );
          var totalAmt = dObj?.receipt_amount - advanceTotal;

          dispatch(
            handlePaymentInv({
              check: 'footerCalc',
              newObj: {
                allowcated_amt: advanceTotal,
                unAllowcated_amt: totalAmt,
                diff_amt: 0,
              },
            })
          );
        }
      });
  };

  const handleViewPay = (id) => {
    dispatch(handlePaymentReset());
    dispatch(ViewApprovePayReceipt(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.receipt_number);
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('payment_type', 'Pay');
          setValue('party_type', 'Customer');
          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: i?.amount,
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );

          const flatData = prepareDataWithGroupTitlesAndSummary(dObj?.general_ledger);
          dispatch(handlePaymentGE({ check: 'list', listArr: flatData }));

          dispatch(PaymentCustomers())
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                const findOne = data?.data?.find((i) => i?.id === dObj?.customer_information?.id);
                setValue('account_paid_from', findOne?.cash_account_information);
                setValue('party_name', findOne);
                setValue('party_bank_account', findOne?.bank_account_number);
              }
            });

          const { mainArr } = handleViewPaymentArrs(dObj?.pay_receipts);

          dispatch(
            handlePaymentReceiveTable({
              check: 'recvlist',
              newList: mainArr,
            })
          );
          dispatch(
            handlePaymentReceiveTable({
              check: 'paymentRecvCalcFromAdvance',
              receiptAmt: dObj?.receipt_amount,
            })
          );
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.isAmend && state?.type === 'Receive') GetDataTypeReceive(state?.id);
    if (state?.status === 'Draft') {
      if (state?.type === 'Receive' && state?.section === 'Receipt') GetDataTypeReceive(id);
      if (state?.type === 'Pay' && state?.section === 'Pay') GetDataTypePay(id);
      if (state?.type === 'Receive' && state?.section === 'Invoice') InvDraftViewPayment(id);
    } else if (state?.status === 'Approve') {
      if (state?.type === 'Receive') handleViewReceive(id);
      else handleViewPay(id);
    } else {
      if (state?.invId) {
        GetDataFromInvTypeReceive(state?.invId);
      } else {
        dispatch(handlePaymentReset());
        dispatch(PaymentCustomers());
        setValue('payment_type', '');
      }
      if (paymentAccLsit?.length === 0) {
        dispatch(GetpaymentAccs());
      }
    }
  }, []);

  const handleSimplePayment = (type) => {
    var rAmt = parseFloat(watch('receipt_amount')) || 0;
    var totalRecvAmt = rAmt + advanceGrandTotal;
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
        isFilled.push(true);
      } else {
        modeArr.push({
          id: i?.id || '',
          payment_mode_id: i?.mode_of_payment?.id,
          payment_method: i?.mode_of_payment?.mode,
          payment_transaction_id: i?.trans_id,
          account_id: i?.mode_of_payment?.account_id,
          charge_account_id: i?.mode_of_payment?.charge_account_id,
          tax_id: i?.mode_of_payment?.tax_id,
          tax_account_id: i?.mode_of_payment?.tax_account_id,
          apply_charges: i?.mode_of_payment?.apply_charges,
          charges_type: i?.mode_of_payment?.charges_type,
          amount: parseFloat(i?.amount),
        });
      }
      return i.mode_of_payment?.type;
    });

    if (!watch('payment_type')) toast.warn('Payment type should not be empty.');
    else if (!watch('patient_id')?.id) toast.warn('Select patient first.');
    else if (totalRecvAmt <= 0) toast.warn('Paid amount should not be empty.');
    else if (rAmt < paymentFooterCalc?.unAllowcated_amt) toast.warn('please adjust your advance amount.');
    else if (paymentFooterCalc?.diff_amt > 0) toast.warn('Difference should be 0.');
    else if (isFilled?.length > 0 && rAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum !== rAmt && rAmt > 0) toast.warn('Payment mode amount incorrect.');
    else {
      dispatch(setPaymentLoading(true));
      var jlArr = [];
      var invArr = [];
      var agnstVchrArr = [];
      var advanceArr = [];
      var payAmt = advanceGrandTotal;
      paymentPendingInvoiceList?.map((item) => {
        if (item?.paid_amount > 0) {
          if (payAmt >= item?.paid_amount) {
            payAmt = payAmt - item?.paid_amount;
            invArr.push({
              cash_invoice_id: item?.cash_invoice_id,
              brach_invoice_id: item?.brach_invoice_id,
              advance_amount: Number(item?.paid_amount) || 0,
              paid_amount: 0,
              patient_id: item?.patient_information?.patient_id || singlePaymentObj?.patient_information?.patient_id,
              appointment_id: item?.appointment_id || '',
              insurance_credit_id: '',
            });
            agnstVchrArr.push({
              // for now only invoice is coming in future we will add other types as well
              against_voucher_type: 'Invoice',
              against_voucher_id: item?.brach_invoice_id, // brach_invoice_id
            });
          } else {
            var remAmt = item?.paid_amount - payAmt;
            var receiAmt = 0;
            if (rAmt >= remAmt) {
              receiAmt = rAmt - remAmt;
              invArr.push({
                cash_invoice_id: item?.cash_invoice_id,
                brach_invoice_id: item?.brach_invoice_id,
                advance_amount: payAmt || 0,
                paid_amount: remAmt,
                patient_id: item?.patient_information?.patient_id || singlePaymentObj?.patient_information?.patient_id,
                appointment_id: item?.appointment_id || '',
                insurance_credit_id: '',
              });
              payAmt = 0;
              agnstVchrArr.push({
                against_voucher_type: 'Invoice',
                against_voucher_id: item?.brach_invoice_id, // brach_invoice_id
              });
            } else {
              invArr.push({
                cash_invoice_id: item?.cash_invoice_id,
                brach_invoice_id: item?.brach_invoice_id,
                advance_amount: payAmt || 0,
                paid_amount: receiAmt,
                patient_id: item?.patient_information?.patient_id || singlePaymentObj?.patient_information?.patient_id,
                appointment_id: item?.appointment_id || '',
                insurance_credit_id: '',
              });
              payAmt = 0;
              agnstVchrArr.push({
                against_voucher_type: 'Invoice',
                against_voucher_id: item?.brach_invoice_id, // brach_invoice_id
              });
            }
          }
        }
      });
      advancePaymentList?.map((item) => {
        if (item?.allocate_amount > 0) {
          advanceArr.push({
            id: item?.id,
            branch_receipt_id: item?.branch_receipt_id,
            allocate_amount: item?.allocate_amount,
            section: item?.section,
          });
        }
      });

      paymentGEList?.map((i, index) => {
        if (i?.account_id?.value !== 'Total') {
          var lgArr = singlePaymentObj?.general_ledger?.ledger;
          var paryId = '';
          var partyType = '';
          var referenceSec = '';
          var referenceId = '';
          if (i?.ref_index === 9999) {
            referenceSec = '';
            referenceId = '';
            partyType = 'Customer';
            if (id) {
              paryId = watch('party_name')?.id;
            } else {
              paryId = watch('party_name')?.id;
            }
          } else {
            paryId = '';
            partyType = '';
            referenceSec = 'Mode Of Payment';
            referenceId = i?.reference_id;
          }
          jlArr.push({
            id: id ? lgArr[index]?.id : '',
            reference_id: referenceId, // payment method id
            reference_section: referenceSec,
            account_id: i?.account_id?.id,
            debit: i?.debit,
            credit: i?.credit,
            balance: i?.balance,
            party_type: partyType,
            party_id: paryId,
            // for now empty parameters 24-04-25
            description: '',
            cost_center_id: '',
            dimension_type: '',
            dimension_id: '',
          });
        }
      });

      const generalGLObj =
        jlArr?.length > 0
          ? {
              id: id && singlePaymentObj?.general_ledger ? singlePaymentObj?.general_ledger?.id : '',
              uuid: id && singlePaymentObj?.general_ledger ? singlePaymentObj?.general_ledger?.uuid : uuidv4(),
              against_voucher: agnstVchrArr,
              ledger: jlArr,
            }
          : null;

      const body = {
        id,
        obj: {
          business_unit_id: buObj?.id,
          receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
          receipt_time: watch('receipt_time'),
          customer_id: watch('party_name')?.id || '',
          patient_id: watch('patient_id')?.id || '',
          staff_id: '',
          account_paid_to: watch('account_paid_to_information')?.id,
          account_paid_from: watch('account_paid_from_information')?.id,
          advance_amount: advanceGrandTotal,
          receipt_amount: rAmt,
          allocated_amount: paymentFooterCalc?.allowcated_amt,
          unallocated_amount: paymentFooterCalc?.unAllowcated_amt,
          payment_method: modeArr,
          bill_type: watch('patient_id')?.bill_type || 'Cash',
          account_paid_to: watch('account_paid_to')?.id,
          account_paid_from: watch('account_paid_from')?.id,
          comment: watch('comment'),
          term_conditions: watch('term_conditions'),
          activity_log: '',
          create_advance_receipt: false,
          receipt_invoice: invArr,
          advance_use: advanceArr,
          general_ledger: generalGLObj,
        },
      };
      // console.log({ body });
      // return;

      if (singlePaymentObj?.id && state?.isAmend) {
        const amendBody = {
          id: id || singlePaymentObj?.id,
          obj: {
            ...body?.obj,
            master_receipt_id: id || singlePaymentObj?.id,
          },
        };
        dispatch(AmendReceipt(amendBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setValue('comment', '');
              setValue('term_conditions', '');
              GetDataTypeReceive(data?.data?.id);
              navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                state: {
                  type: watch('payment_type'),
                  status: 'Draft',
                  type: 'Receive',
                },
              });
            } else {
              dispatch(setPaymentLoading(false));
            }
          });
      } else if (id) {
        if (type === 'Draft') {
          dispatch(UpdateSimpleDraftPayment(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setValue('comment', '');
                setValue('term_conditions', '');
                GetDataTypeReceive(id);
              } else {
                dispatch(setPaymentLoading(false));
              }
            });
        } else {
          dispatch(ApproveSimpleDraftPayment(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setValue('comment', '');
                setValue('term_conditions', '');
                dispatch(handleSOPaymentStatus(false));
                navigate('/billing/receipts');
              }
              dispatch(setPaymentLoading(false));
            });
        }
      } else {
        // console.log({ body });
        // return;
        dispatch(DraftSimplePayment(body?.obj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setValue('comment', '');
              setValue('term_conditions', '');
              GetDataTypeReceive(data?.data?.id);
              navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                state: {
                  type: watch('payment_type'),
                  status: 'Draft',
                  type: 'Receive',
                  section: 'Receipt',
                },
              });
            } else {
              dispatch(setPaymentLoading(false));
            }
          });
      }
    }
  };

  const handleDirectInvPayment = (advanceArr) => {
    const body = {
      business_unit_id: buObj?.id,
      receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
      customer_id: watch('party_name')?.id || '',
      receipt_time: watch('receipt_time'),
      patient_id: watch('patient_id')?.id || '',
      bill_type: watch('patient_id')?.bill_type || 'Cash',
      cash_invoice_id: singlePaymentObj?.cash_invoice_id,
      brach_invoice_id: singlePaymentObj?.brach_invoice_id,
      advance_amount: advanceGrandTotal,
      advance_use: advanceArr,
    };
    dispatch(CreateInvAdvanceReceipt(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setValue('comment', '');
          setValue('term_conditions', '');
          dispatch(handleSOPaymentStatus(false));
          navigate(`/billing/invoices/view-invoice/${singlePaymentObj?.brach_invoice_id}`, {
            state: {
              isView: true,
            },
          });
        }
        dispatch(setPaymentLoading(false));
      });
  };

  const handleInvPaymentSubmit = (type) => {
    var rAmt = parseFloat(watch('receipt_amount')) || 0;
    var totalRecvAmt = rAmt + advanceGrandTotal;
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson?.reduce((a, c) => a + parseFloat(c?.amount), 0);

    splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
        isFilled.push(true);
      } else {
        modeArr.push({
          id: i?.id || '',
          payment_mode_id: i?.mode_of_payment?.id,
          payment_method: i?.mode_of_payment?.mode,
          payment_transaction_id: i?.trans_id,
          account_id: i?.mode_of_payment?.account_id,
          charge_account_id: i?.mode_of_payment?.charge_account_id,
          tax_id: i?.mode_of_payment?.tax_id,
          tax_account_id: i?.mode_of_payment?.tax_account_id,
          apply_charges: i?.mode_of_payment?.apply_charges,
          charges_type: i?.mode_of_payment?.charges_type,
          amount: parseFloat(i?.amount),
        });
      }
      return i.mode_of_payment?.type;
    });

    if (!watch('patient_id')?.id) toast.warn('Select patient first.');
    else if (totalRecvAmt <= 0) toast.warn('Paid amount should not be empty.');
    else if (rAmt < paymentFooterCalc?.unAllowcated_amt) toast.warn('please adjust your advance amount.');
    else if (paymentFooterCalc?.diff_amt > 0) toast.warn('Difference should be 0.');
    else if (isFilled?.length > 0 && rAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum !== rAmt && rAmt > 0) toast.warn('Payment mode amount incorrect.');
    else {
      dispatch(setPaymentLoading(true));
      var advanceArr = [];
      var docArr = [];
      var jlArr = [];
      var agnstVchrArr = [];

      advancePaymentList?.map((item) => {
        if (item?.allocate_amount > 0) {
          advanceArr.push({
            id: item?.id,
            settle_id: item?.settle_id,
            branch_receipt_id: item?.branch_receipt_id,
            allocate_amount: item?.allocate_amount,
            section: item?.section,
          });
        }
      });
      var invObj = {
        cash_invoice_id: singlePaymentObj?.cash_invoice_id || singlePaymentObj?.receipt_invoice?.cash_invoice_id,
        brach_invoice_id: singlePaymentObj?.brach_invoice_id || singlePaymentObj?.receipt_invoice?.brach_invoice_id,
        advance_amount: advanceGrandTotal,
        pay_amount: paymentFooterCalc?.allowcated_amt - advanceGrandTotal,
        patient_id: singlePaymentObj?.patient_id,
        advance_use: advanceArr,
      };

      agnstVchrArr.push({
        // for now only invoice is coming in future we will add other types as well
        against_voucher_type: 'Invoice',
        against_voucher_id: singlePaymentObj?.brach_invoice_id || singlePaymentObj?.receipt_invoice?.brach_invoice_id, // brach_invoice_id
      });

      var docAmt = paymentFooterCalc?.allowcated_amt / singleSOPaymentObj?.practitioners?.length;
      singleSOPaymentObj?.practitioners?.length > 0 &&
        singleSOPaymentObj?.practitioners?.map((item) => {
          docArr.push({
            staff_id: item?.staff_id,
            amount: docAmt,
          });
        });

      paymentGEList?.map((i, index) => {
        if (i?.account_id?.value !== 'Total') {
          var lgArr = singlePaymentObj?.general_ledger?.ledger;
          var paryId = '';
          var partyType = '';
          var referenceSec = '';
          var referenceId = '';
          if (i?.ref_index === 9999) {
            referenceSec = '';
            referenceId = '';
            partyType = 'Customer';
            if (id) {
              paryId = watch('party_name')?.id;
            } else {
              paryId = watch('party_name')?.id;
            }
          } else {
            paryId = '';
            partyType = '';
            referenceSec = 'Mode Of Payment';
            referenceId = i?.reference_id;
          }
          jlArr.push({
            id: id ? lgArr[index]?.id : '',
            reference_id: referenceId, // payment method id
            reference_section: referenceSec,
            account_id: i?.account_id?.id,
            debit: i?.debit,
            credit: i?.credit,
            balance: i?.balance,
            party_type: partyType,
            party_id: paryId,
            // for now empty parameters 24-04-25
            description: '',
            cost_center_id: '',
            dimension_type: '',
            dimension_id: '',
          });
        }
      });
      const generalGLObj =
        jlArr?.length > 0
          ? {
              id: id && singlePaymentObj?.general_ledger ? singlePaymentObj?.general_ledger?.id : '',
              uuid: id && singlePaymentObj?.general_ledger ? singlePaymentObj?.general_ledger?.uuid : uuidv4(),
              against_voucher: agnstVchrArr,
              ledger: jlArr,
            }
          : null;

      const body = {
        id,
        obj: {
          business_unit_id: buObj?.id,
          receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
          receipt_time: watch('receipt_time'),
          customer_id: watch('party_name')?.id || '',
          patient_id: watch('patient_id')?.id || '',
          receipt_amount: rAmt,
          allocated_amount: paymentFooterCalc?.allowcated_amt - advanceGrandTotal,
          unallocated_amount: paymentFooterCalc?.unAllowcated_amt,
          payment_method: modeArr,
          bill_type: watch('patient_id')?.bill_type || 'Cash',
          comment: watch('comment'),
          term_conditions: watch('term_conditions'),
          activity_log: '',
          create_advance_receipt: false,
          practitioners: docArr,
          receipt_invoice: invObj,
          advance_use: advanceArr,
          general_ledger: generalGLObj,
        },
      };
      if (rAmt === 0) {
        handleDirectInvPayment(advanceArr);
      } else {
        if (id) {
          if (type === 'Draft') {
            dispatch(UpdateDraftInvPayment(body))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setValue('comment', '');
                  setValue('term_conditions', '');
                  InvDraftViewPayment(id);
                } else {
                  dispatch(setPaymentLoading(false));
                }
              });
          } else {
            dispatch(ApproveDraftInvPayment(body))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setValue('comment', '');
                  setValue('term_conditions', '');
                  dispatch(handleSOPaymentStatus(false));
                  navigate('/billing/receipts');
                }
                dispatch(setPaymentLoading(false));
              });
          }
        } else {
          dispatch(CreateDraftInvPayment(body?.obj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setValue('comment', '');
                setValue('term_conditions', '');
                InvDraftViewPayment(data?.data?.id);
                navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                  state: {
                    invId: data?.data?.id,
                    status: 'Draft',
                    type: 'Invoice',
                  },
                });
              } else {
                dispatch(setPaymentLoading(false));
              }
            });
        }
      }
    }
  };

  const handleRefundPayment = (type) => {
    var rAmt = parseFloat(watch('receipt_amount'));
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
        isFilled.push(true);
      } else {
        modeArr.push({
          id: i?.id || '',
          payment_mode_id: i?.mode_of_payment?.id,
          payment_method: i?.mode_of_payment?.mode,
          payment_transaction_id: i?.trans_id,
          account_id: i?.mode_of_payment?.account_id,
          charge_account_id: i?.mode_of_payment?.charge_account_id,
          tax_id: i?.mode_of_payment?.tax_id,
          tax_account_id: i?.mode_of_payment?.tax_account_id,
          apply_charges: i?.mode_of_payment?.apply_charges,
          charges_type: i?.mode_of_payment?.charges_type,
          amount: parseFloat(i?.amount),
        });
      }
      return i.mode_of_payment?.type;
    });

    if (!watch('payment_type')) toast.warn('Payment type should not be empty.');
    else if (!watch('patient_id')?.id) toast.warn('Select patient first.');
    else if (rAmt <= 0) toast.warn('Pay amount should not be empty.');
    else if (isFilled?.length > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum !== rAmt) toast.warn('Payment mode amount incorrect.');
    else if (paymentFooterCalc?.allowcated_amt <= 0) toast.warn('Allocated amount should not be zero.');
    else if (paymentFooterCalc?.allowcated_amt > rAmt) toast.warn('Please adjust your pay amount.');
    else if (paymentFooterCalc?.diff_amt > 0) toast.warn('Difference should be 0.');
    else {
      dispatch(setPaymentLoading(true));
      var jlArr = [];
      var pendingArr = [];
      var agnstVchrArr = [];
      refundPaymentsList?.forEach((item) => {
        if (item?.allocated_amount > 0) {
          pendingArr.push({
            id: item?.id,
            paid_amount: item?.allocated_amount,
            section: item?.section,
            entry_id: item?.entry_id,
            branch_receipt_id: item?.branch_receipt_id,
          });
          agnstVchrArr.push({
            // for now only Receipt is coming in future we will add other types as well
            against_voucher_type: 'Receipt',
            against_voucher_id: item?.branch_receipt_id, // brach_invoice_id
          });
        }
      });

      paymentGEList?.map((i, index) => {
        if (i?.account_id?.value !== 'Total') {
          var lgArr = draftRefundSinglePayment?.general_ledger?.ledger;
          var paryId = '';
          var partyType = '';
          var referenceSec = '';
          var referenceId = '';
          if (i?.ref_index === 9999) {
            referenceSec = '';
            referenceId = '';
            partyType = 'Customer';
            if (id) {
              paryId = watch('party_name')?.id;
            } else {
              paryId = watch('party_name')?.id;
            }
          } else {
            paryId = '';
            partyType = '';
            referenceSec = 'Mode Of Payment';
            referenceId = i?.reference_id;
          }
          jlArr.push({
            id: id ? lgArr[index]?.id : '',
            reference_id: referenceId, // payment method id
            reference_section: referenceSec,
            account_id: i?.account_id?.id,
            debit: i?.debit,
            credit: i?.credit,
            balance: i?.balance,
            party_type: partyType,
            party_id: paryId,
            // for now empty parameters 24-04-25
            description: '',
            cost_center_id: '',
            dimension_type: '',
            dimension_id: '',
          });
        }
      });
      const generalGLObj =
        jlArr?.length > 0
          ? {
              id: id && draftRefundSinglePayment?.general_ledger ? draftRefundSinglePayment?.general_ledger?.id : '',
              uuid:
                id && draftRefundSinglePayment?.general_ledger
                  ? draftRefundSinglePayment?.general_ledger?.uuid
                  : uuidv4(),
              against_voucher: agnstVchrArr,
              ledger: jlArr,
            }
          : null;

      const body = {
        id,
        obj: {
          business_unit_id: buObj?.id,
          receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
          receipt_time: watch('receipt_time'),
          customer_id: watch('party_name')?.id,
          patient_id: watch('patient_id')?.id,
          staff_id: '',
          account_paid_to: watch('account_paid_to')?.id,
          account_paid_from: watch('account_paid_from')?.id,
          receipt_amount: rAmt,
          payment_method: modeArr,
          bill_type: watch('patient_id')?.bill_type,
          comment: watch('comment'),
          term_conditions: watch('term_conditions'),
          activity_log: '',
          pending_entry: pendingArr,
          general_ledger: generalGLObj,
        },
      };
      if (id) {
        if (type === 'Draft') {
          dispatch(RefundDraftUpdatePayment(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setValue('comment', '');
                setValue('term_conditions', '');
                GetDataTypePay(id);
              } else {
                dispatch(setPaymentLoading(false));
              }
            });
        } else {
          dispatch(RefundDraftApprovePayment(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(handlePaymentReset());
                dispatch(handleSOPaymentStatus(false));
                setValue('comment', '');
                setValue('term_conditions', '');
                reset();
                navigate('/billing/receipts');
              }
              dispatch(setPaymentLoading(false));
            });
        }
      } else {
        dispatch(RefundDraftPayment(body?.obj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setValue('comment', '');
              setValue('term_conditions', '');
              GetDataTypePay(data?.data?.id);
              navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                state: {
                  status: 'Draft',
                  type: 'Pay',
                  section: 'Pay',
                },
              });
            } else {
              dispatch(setPaymentLoading(false));
            }
          });
      }
    }
  };

  const handlePaymentSubmit = (type) => {
    if (watch('payment_type') === 'Receive') {
      if (state?.section === 'Invoice' || state?.invId) {
        handleInvPaymentSubmit(type);
      } else {
        handleSimplePayment(type);
      }
    } else {
      handleRefundPayment(type);
    }
  };

  const handleApprovedSave = () => {
    var newArr = [];
    splitPaymentJson?.map((i) => {
      newArr.push({
        id: i?.id,
        payment_transaction_id: i?.trans_id,
        account_id: i?.account_id,
      });
    });

    dispatch(
      PaymentDateTime({
        id,
        obj: {
          create_date: moment(watch('receipt_date')).format('DD-MM-YYYY'),
          create_time: watch('receipt_time'),
          comment: '',
          payment_trans_ids: newArr,
        },
      })
    );
  };

  const handleAdded = (value) => {
    dispatch(handleSOPaymentStatus(value));
  };

  return (
    <>
      <PaymentHeader watch={watch} handleViewReceive={handleViewReceive} handleViewPay={handleViewPay} />
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SOTypeOfPayment control={control} watch={watch} setValue={setValue} />
          </Grid>
          <Grid item xs={12} md={6}>
            <PaymentFromTo watch={watch} control={control} setValue={setValue} />
          </Grid>
          {(state?.invId || state?.section === 'Invoice') && (
            <Grid item xs={12}>
              <SettleAdvance control={control} watch={watch} setValue={setValue} viewOnly={viewOnly} />
            </Grid>
          )}
          {watch('payment_type') !== '' && (
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>{t('Amount')}</HeadTitle>
              </TitleWrapper>
            </Grid>
          )}
          {(watch('payment_type') === 'Receive' || watch('payment_type') === '') && (
            <SimplePaymentTable
              tableData={paymentPendingInvoiceList}
              control={control}
              watch={watch}
              setValue={setValue}
              handleViewReceive={handleViewReceive}
            />
          )}
          {watch('payment_type') === 'Pay' && (
            <RefundPaymentTable tableData={refundPaymentsList} control={control} watch={watch} setValue={setValue} />
          )}
          {watch('receipt_amount') > 0 && (
            <>
              <Grid item xs={12} md={6} lg={8} xl={9}></Grid>
              <Grid item xs={12} md={6} lg={4} xl={3}>
                <PaymentMode parentWatch={watch} handleAdded={handleAdded} />
              </Grid>
            </>
          )}
          {!viewOnly && (
            <Grid item xs={12} align="right">
              {!soPaymentStatus && billing_approve_payment?.add ? (
                <LoadingButton
                  loading={paymentLoading}
                  type="button"
                  width="9rem"
                  variant="contained"
                  onClick={() => handlePaymentSubmit('Approved')}
                >
                  Save as Approve
                </LoadingButton>
              ) : (
                (soPaymentStatus || billing_draft_payment?.add) && (
                  <LoadingButton
                    loading={paymentLoading}
                    type="button"
                    width="9rem"
                    variant="contained"
                    onClick={() => handlePaymentSubmit('Draft')}
                  >
                    Save as Draft
                  </LoadingButton>
                )
              )}
            </Grid>
          )}
          {viewOnly && watch('show_time_date') && (
            <Grid item xs={12} align="right">
              <MuiSubmitBtn variant="contained" width="5rem" text="save" onClick={() => handleApprovedSave()} />
            </Grid>
          )}
          <Grid item xs={12}>
            <PaymentGeneralEntryCollapse />
          </Grid>
          <Grid item xs={12}>
            <SOPaymentAccountCollapse watch={watch} control={control} />
          </Grid>
          <Grid item xs={12}>
            <TermsAndConditionsDropdown
              readOnly={viewOnly}
              inputValue={watch('term_conditions')}
              handleChange={(val) => {
                setValue('term_conditions', val);
                // dispatch(handleSOPaymentStatus(true));
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <SOPaymentActivityLogs control={control} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateSimplePayment;
