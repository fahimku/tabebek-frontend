import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SimplePaymentTable from './SimplePaymentTable';
import {
  ApproveSimpleDraftPayment,
  BranchPaymentModes,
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
  ViewPaymentTypePay,
  ViewDraftInvPayment,
  UpdateDraftInvPayment,
  ApproveDraftInvPayment,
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
  handlePaymentInv,
  handlePaymentReceiveTable,
  handlePaymentReset,
  handleRefundArrs,
  handleSOPaymentStatus,
  handleSplitPaymentMode,
  handleViewPaymentArrs,
} from '../config/BillsPaymentSlice';
import SettleAdvance from './SettleAdvance';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import SOPaymentAccountCollapse from '../service-order-payment/SOPaymentAccountCollapse';
import RefundPaymentTable from './RefundPaymentTable';
import moment from 'moment';

const AddUpdateSimplePayment = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const patientRef = useRef();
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
      party_type: '',
      party_name: '',
      party_bank_account: '',
      payment_type: 'Receive',
    },
  });
  const {
    singleSOPaymentObj,
    singlePaymentObj,
    soPaymentStatus,
    advanceGrandTotal,
    paymentFooterCalc,
    paymentPendingInvoiceList,
    advancePaymentList,
    splitPaymentJson,
    refundPaymentsList,
    InvPaymentObj,
  } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_approve_payment } = roleHasPermissionList;
  const buObj = logedinBusinessunitList[0];

  const [btnLoading, setBtnLoading] = useState(false);
  // console.log(state);

  const GetDataFromInvTypeReceive = (id) => {
    dispatch(handlePaymentReset());
    dispatch(RandomGeneratedCode('receipt_draft_number'))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) setValue('draft_number', data?.data?.code);
      });
    dispatch(PaymentCustomers());
    dispatch(PaymentDataFromInvSection(id))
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
          setValue('receipt_amount', dObj?.pending_amount);

          const invPayArr = [
            {
              invoice_number: dObj?.invoice_number,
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
    dispatch(RandomGeneratedCode('receipt_draft_number'))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) setValue('draft_number', data?.data?.code);
      });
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
            handlePaymentInv({
              check: 'paymentInvCalc',
              receiptAmt: dObj?.receipt_invoice?.receipt_amount,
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
              }
            });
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
          setValue('patient_id', dObj?.patient_information);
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

          dispatch(
            GetAdvancePayments({
              patient_id: dObj?.patient_information?.id,
              branch_receipt_id: id,
              service_order_id: [],
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(
                  handleAdvancePayment({
                    check: 'advanceTotal',
                  })
                );
                dispatch(
                  handlePaymentInv({
                    check: 'paymentInvDraftCalc',
                    receiptAmt: dObj?.receipt_amount,
                  })
                );
              }
            });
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
          setValue('patient_id', dObj?.patient_information);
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

          const { mainArr } = handleRefundArrs(
            dObj?.unallocate_receipt,
            dObj?.service_order_receipt,
            dObj?.credit_note_receipt
          );
          console.log(mainArr, 'mainArr');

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

          // let sumAll = mainArr?.reduce((a, b) => a + parseFloat(b?.allocated_amount || 0), 0);

          // dispatch(
          //   handlePaymentReceiveTable({
          //     check: 'footerRecvCalc',
          //     newObj: {
          //       allowcated_amt: sumAll,
          //       unAllowcated_amt: 0,
          //       diff_amt: 0,
          //     },
          //   })
          // );
        }
      });
  };

  const handleViewPaymentTypeReceive = (id) => {
    dispatch(handlePaymentReset());
    dispatch(ViewPaymentTypePay(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.receipt_number);
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_information);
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
          var advanceTotal = 0
          dObj?.receipt_invoice?.length>0&& dObj?.receipt_invoice?.map((i) => {
            advanceTotal += parseFloat(i?.paid_amount||0)
            invArr.push({
              ...i,
              invoice_number: `INV - ${i?.invoice_information?.invoice_number}`,
              net_amount: i?.cash_invoice_information?.net_amount,
              pending_amount: i?.cash_invoice_information?.pending_amount,
              patient_information: dObj?.patient_information,
            });
          });

          
          dObj?.connection?.length>0&& dObj?.connection?.map((i) => {
            var invNo = ''
            advanceTotal += parseFloat(i?.pay_amount||0)
            if(i?.section ==='Service Order' )invNo =`SO - ${i?.order_number}`
            invArr.push({
              ...i,
              invoice_number: invNo,
              net_amount: i?.net_amount,
              pending_amount: i?.pending_amount,
              paid_amount :i?.pay_amount,
              patient_information: dObj?.patient_information,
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

          // dispatch(
          //   GetAdvancePayments({
          //     patient_id: dObj?.patient_information?.id,
          //     branch_receipt_id: id,
          //   })
          // )
          //   .unwrap()
          //   .then(({ data }) => {
          //     if (data?.success) {
          //       dispatch(
          //         handleAdvancePayment({
          //           check: 'advanceTotal',
          //         })
          //       );
          //       dispatch(
          //         handlePaymentInv({
          //           check: 'paymentInvDraftCalc',
          //           receiptAmt: dObj?.receipt_amount,
          //         })
          //       );
          //     }
          //   });
        }
      });
  };

  const handleViewPayment = (id) => {
    dispatch(handlePaymentReset());
    dispatch(ViewPaymentTypePay(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.receipt_number);
          setValue('receipt_date', dObj?.create_date);
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('receipt_amount', dObj?.receipt_amount);
          setValue('patient_id', dObj?.patient_information);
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
    if (id && state?.type === 'Receive' && state.status === 'Draft') {
      if (state?.section === 'Invoice') {
        InvDraftViewPayment(id);
      } else {
        GetDataTypeReceive(id);
      }
    } else if (id && state?.section === 'Pay' && state?.type === 'Pay' && state.status === 'Draft') {
      GetDataTypePay(id);
    } else if (state?.invId) {
      GetDataFromInvTypeReceive(state?.invId);
    } else if (id && state.status === 'Approve') {
      if (state?.type === 'Receive') {
        handleViewPaymentTypeReceive(id);
      } else {
        handleViewPayment(id);
      }
    } else {
      dispatch(handlePaymentReset());
      dispatch(RandomGeneratedCode('receipt_draft_number'))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) setValue('draft_number', data?.data?.code);
        });
      dispatch(PaymentCustomers());
      setValue('payment_type', '');
    }
  }, []);

  const handleSimplePayment = (type) => {
    var rAmt = parseFloat(watch('receipt_amount')) || 0;
    var totalRecvAmt = rAmt + advanceGrandTotal;
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    // var isDuplicate = false;
    var valueArr = splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
        isFilled.push(true);
      } else {
        modeArr.push({
          id: i?.id || '',
          payment_mode_id: i?.mode_of_payment?.id,
          payment_method: i?.mode_of_payment?.mode,
          payment_transaction_id: i?.trans_id,
          amount: parseFloat(i?.amount),
        });
      }
      return i.mode_of_payment?.type;
    });
    // isDuplicate = valueArr.some((item, idx) => valueArr.indexOf(item) != idx);

    if (!watch('payment_type')) toast.warn('Payment type should not be empty.');
   else if (!watch('patient_id')?.id) toast.warn('Select patient first.');
    else if (totalRecvAmt <= 0) toast.warn('Paid amount should not be empty.');
    else if (rAmt < paymentFooterCalc?.unAllowcated_amt) toast.warn('please adjust your advance amount.');
    else if (paymentFooterCalc?.diff_amt > 0) toast.warn('Difference should be 0.');
    else if (isFilled?.length > 0 && rAmt > 0) toast.warn('Payment mode fields should not be empty.');
    // else if (isDuplicate && rAmt > 0) toast.warn('Duplicate mode of payment.');
    else if (modeAmtSum !== rAmt && rAmt > 0) toast.warn('Payment mode amount incorrect.');
    //  else if (!watch('account_paid_to') || !watch('account_paid_from')) toast.warn('please select account.');
    else {
      var invArr = [];
      var advanceArr = [];
      var payAmt = advanceGrandTotal;
      paymentPendingInvoiceList?.map((item) => {
        // console.log(item?.paid_amount, payAmt);
        if (item?.paid_amount > 0) {
          if (payAmt >= item?.paid_amount) {
            payAmt = payAmt - item?.paid_amount;
            // console.log(1, payAmt);
            invArr.push({
              cash_invoice_id: item?.cash_invoice_id,
              brach_invoice_id: item?.brach_invoice_id,
              advance_amount: Number(item?.paid_amount) || 0,
              paid_amount: 0,
              patient_id: item?.patient_information?.patient_id || singlePaymentObj?.patient_information?.patient_id,
              appointment_id: item?.appointment_id || '',
              insurance_credit_id: '',
            });
          } else {
            // console.log(2);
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
            } else {
              // console.log(3);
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
          activity_log: '',
          create_advance_receipt: false,
          receipt_invoice: invArr,
          advance_use: advanceArr,
        },
      };
      // console.log(invArr);
      // return;
      // console.log(body);
      // if (invArr?.length <= 0) toast.warn('Invoice is already settled.');
      // else {
      setBtnLoading(true);
      if (id) {
        if (type === 'Draft') {
          dispatch(UpdateSimpleDraftPayment(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                if (billing_approve_payment?.add) {
                  dispatch(handleSOPaymentStatus(false));
                } else {
                  dispatch(handleSOPaymentStatus(true));
                }
                GetDataTypeReceive(id);
              }
            });
        } else {
          // console.log(watch('patient_id'));
          // body.obj.patient_id = watch('patient_id')?.patient_id;
          dispatch(ApproveSimpleDraftPayment(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                dispatch(handleSOPaymentStatus(false));
                navigate('/billing');
              }
            });
        }
      } else {
        dispatch(DraftSimplePayment(body?.obj))
          .unwrap()
          .then(({ data }) => {
            setBtnLoading(false);
            if (data?.success) {
              if (billing_approve_payment?.add) {
                dispatch(handleSOPaymentStatus(false));
              } else {
                dispatch(handleSOPaymentStatus(true));
              }
              GetDataTypeReceive(data?.data?.id);
              navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                state: {
                  type: watch('payment_type'),
                  section: watch('payment_type'),
                },
              });
            }
          });
      }
      // }
    }
  };

  const handleInvPaymentSubmit = (type) => {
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
      var advanceArr = [];
      var docArr = [];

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
        cash_invoice_id: InvPaymentObj?.cash_invoice_id || InvPaymentObj?.receipt_invoice?.cash_invoice_id,
        brach_invoice_id: InvPaymentObj?.brach_invoice_id || InvPaymentObj?.receipt_invoice?.brach_invoice_id,
        advance_amount: advanceGrandTotal,
        pay_amount: paymentFooterCalc?.allowcated_amt - advanceGrandTotal,
        patient_id: InvPaymentObj?.patient_id,
        advance_use: advanceArr,
      };

      var docAmt = paymentFooterCalc?.allowcated_amt / singleSOPaymentObj?.practitioners?.length;
      singleSOPaymentObj?.practitioners?.length > 0 &&
        singleSOPaymentObj?.practitioners?.map((item) => {
          docArr.push({
            staff_id: item?.staff_id,
            amount: docAmt,
          });
        });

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
          activity_log: '',
          create_advance_receipt: false,
          practitioners: docArr,
          receipt_invoice: invObj,
          advance_use: advanceArr,
        },
      };

      setBtnLoading(true);
      if (id) {
        if (type === 'Draft') {
          dispatch(UpdateDraftInvPayment(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                if (billing_approve_payment?.add) {
                  dispatch(handleSOPaymentStatus(false));
                } else {
                  dispatch(handleSOPaymentStatus(true));
                }
                InvDraftViewPayment(id);
              }
            });
        } else {
          // console.log(watch('patient_id'));
          // body.obj.patient_id = watch('patient_id')?.patient_id;
          dispatch(ApproveDraftInvPayment(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                dispatch(handleSOPaymentStatus(false));
                navigate('/billing/receipts');
              }
            });
        }
      } else {
        dispatch(CreateDraftInvPayment(body?.obj))
          .unwrap()
          .then(({ data }) => {
            setBtnLoading(false);
            if (data?.success) {
              if (billing_approve_payment?.add) {
                dispatch(handleSOPaymentStatus(false));
              } else {
                dispatch(handleSOPaymentStatus(true));
              }
              InvDraftViewPayment(data?.data?.id);
              navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                state: {
                  invId: state?.invId,
                  section: 'Invoice',
                },
              });
            }
          });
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
      var pendingArr = [];
      refundPaymentsList?.forEach((item) => {
        if (item?.allocated_amount > 0) {
          pendingArr.push({
            id: item?.id,
            paid_amount: item?.allocated_amount,
            section: item?.section,
            entry_id: item?.entry_id,
          });
        }
      });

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
          activity_log: '',
          pending_entry: pendingArr,
        },
      };
      setBtnLoading(true);
      if (id) {
        if (type === 'Draft') {
          dispatch(RefundDraftUpdatePayment(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                if (billing_approve_payment?.add) {
                  dispatch(handleSOPaymentStatus(false));
                } else {
                  dispatch(handleSOPaymentStatus(true));
                }
                setValue('comment', '');
                GetDataTypePay(id);
              }
            });
        } else {
          dispatch(RefundDraftApprovePayment(body))
            .unwrap()
            .then(({ data }) => {
              setBtnLoading(false);
              if (data?.success) {
                dispatch(handlePaymentReset());
                dispatch(handleSOPaymentStatus(false));
                reset();
                navigate('/billing');
              }
            });
        }
      } else {
        dispatch(RefundDraftPayment(body?.obj))
          .unwrap()
          .then(({ data }) => {
            setBtnLoading(false);
            if (data?.success) {
              if (billing_approve_payment?.add) {
                dispatch(handleSOPaymentStatus(false));
              } else {
                dispatch(handleSOPaymentStatus(true));
              }
              setValue('comment', '');
              GetDataTypePay(data?.data?.id);
              navigate(`/billing/receipts/simple-payment/${data?.data?.id}`, {
                state: {
                  type: watch('payment_type'),
                  section: watch('payment_type'),
                },
              });
            }
          });
      }
    }
  };

  const handlePaymentSubmit = (type) => {
    if (watch('payment_type') === 'Receive') {
      if (state?.invId || state?.section === 'Invoice') {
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
      });
    });
    dispatch(
      PaymentDateTime({
        id: id,
        payment_date: moment(watch('receipt_date')).format('DD-MM-YYYY'),
        payment_time: watch('receipt_time'),
        payment_trans_ids: newArr,
      })
    );
  };

  const handleAdded = (value) => {
    dispatch(handleSOPaymentStatus(value));
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/billing/receipts" />
          {viewOnly ? t('Payment') : id ? t('Update Payment') : t('New Payment')}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SOTypeOfPayment control={control} watch={watch} setValue={setValue} />
          </Grid>
          <Grid item xs={12} md={6}>
            <PaymentFromTo watch={watch} control={control} setValue={setValue} />
          </Grid>
          {(state?.invId || state?.section === 'Invoice') && watch('payment_type') === 'Receive' && paymentPendingInvoiceList?.length > 0 && (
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
          {(watch('payment_type') === 'Receive'||watch('payment_type') === '') && (
            <SimplePaymentTable control={control} watch={watch} setValue={setValue} />
          )}
          {watch('payment_type') === 'Pay' && (
            <RefundPaymentTable control={control} watch={watch} setValue={setValue} />
          )}
          <Grid item xs={12} md={6} lg={8} xl={9}></Grid>
          <Grid item xs={12} md={6} lg={4} xl={3}>
            <PaymentMode setValue={setValue} handleAdded={handleAdded} />
          </Grid>
          {!viewOnly && (
            <Grid item xs={12} align="right">
              {!soPaymentStatus && billing_approve_payment?.add && id ? (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  text="Save as approve"
                  onClick={() => handlePaymentSubmit('Approved')}
                />
              ) : (
                (soPaymentStatus || billing_draft_payment?.add) && (
                  <MuiSubmitBtn
                    variant="contained"
                    width="9rem"
                    text="save as draft"
                    disabled={btnLoading}
                    onClick={() => handlePaymentSubmit('Draft')}
                  />
                )
              )}
            </Grid>
          )}
          {viewOnly && watch('show_time_date') && (
            <Grid item xs={12} align="right">
              <MuiSubmitBtn variant="contained" width="9rem" text="save" onClick={() => handleApprovedSave()} />
            </Grid>
          )}
          <Grid item xs={12}>
            <SOPaymentAccountCollapse watch={watch} control={control} />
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

// const handleServiceOrderPayment = (type) => {
//   if (!watch('payment_mode_id')?.id) toast.warn('Please select mode of payment.');
//   else if (watch('payment_mode_id')?.id && !watch('payment_transaction_id'))
//     toast.warn('Please add payment reference.');
//   else if (!watch('account_paid_to') && !watch('account_paid_from')) toast.warn('please select account.');
//   else if (!watch('receipt_amount')) toast.warn('Paid amount should not be empty.');
//   else {
//     var soArr = [];
//     tableData?.map((item) => {
//       var innerArr = [];
//       var tPaid = parseFloat(item?.allocated);
//       singleSOPaymentObj?.service_order[0]?.services?.map((i) => {
//         var sPending = parseFloat(i?.pending_amount);

//         if (tPaid > sPending) {
//           tPaid = tPaid - sPending;
//           innerArr.push({
//             id: i?.id,
//             quantity: i?.quantity,
//             paid_amount: sPending,
//             paid_status: 'Paid',
//             order_package_id: i?.order_package_id,
//             type: i?.type,
//             bulk_status: i?.bulk_status,
//           });
//         } else {
//           if (tPaid > 0) {
//             sPending = tPaid;
//             tPaid = 0;
//             innerArr.push({
//               id: i?.id,
//               quantity: i?.quantity,
//               paid_amount: sPending,
//               paid_status: 'Partially Paid',
//               order_package_id: i?.order_package_id,
//               type: i?.type,
//               bulk_status: i?.bulk_status,
//             });
//           }
//         }
//       });
//       soArr.push({
//         service_order_id: singleSOPaymentObj?.service_order[0]?.services[0]?.service_order_id,
//         paid_amount: watch('receipt_amount'),
//         paid_status: item?.allocated === item?.pending_amount ? 'Paid' : 'Partially Paid',
//         services: innerArr,
//       });
//     });
//     const body = {
//       id,
//       obj: {
//         business_unit_id: singleSOPaymentObj?.business_unit_id,
//         receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
//         receipt_time: watch('receipt_time'),
//         cash_customer_id: singleSOPaymentObj?.cusotmers?.cash_customer_id || singleSOPaymentObj?.customer_id,
//         patient_id: singleSOPaymentObj?.patient_id,
//         staff_id: singleSOPaymentObj?.staff_id,
//         advance_amount: 0,
//         receipt_amount: watch('receipt_amount'),
//         allocated_amount: totalObj?.allowcated_amt,
//         unallocated_amount: totalObj?.unAllowcated_amt,
//         payment_mode_id: watch('payment_mode_id')?.id,
//         payment_method: watch('payment_mode_id')?.mode,
//         payment_transaction_id: watch('payment_transaction_id'),
//         split_payment_method_one: watch('split_payment_method_one'),
//         split_payment_method_two: watch('split_payment_method_two'),
//         split_payment_method_one_amount: watch('split_payment_method_one_amount'),
//         split_payment_method_two_amount: watch('split_payment_method_two_amount'),
//         bill_type: watch('bill_type'),
//         account_paid_to: watch('account_paid_to')?.id,
//         account_paid_from: watch('account_paid_from')?.id,
//         comment: watch('comment'),
//         service_order: soArr,
//         activity_log: '',
//       },
//     };

//     if (id) {
//       if (type === 'Draft') {
//         dispatch(ServiceOrderPaymentUpdateDraft(body))
//           .unwrap()
//           .then(({ data }) => {
//             if (data?.success) {
//             }
//           });
//       } else {
//         dispatch(ServiceOrderPaymentApprove(body))
//           .unwrap()
//           .then(({ data }) => {
//             if (data?.success) {
//             }
//           });
//       }
//     } else {
//       dispatch(ServiceOrderPaymentDraft(body?.obj))
//         .unwrap()
//         .then(({ data }) => {
//           if (data?.success) {
//           }
//         });
//     }
//   }
// };

// useEffect(() => {
//   if (fetchRef.current) return;
//   fetchRef.current = true;
//   if (state?.id) {
//     dispatch(GetSingeSOPayment(state?.id))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           const dObj = data?.data;
//           setValue('business_unit_id', dObj?.business_unit_information?.name);
//           setValue('patient_id', dObj?.patient_information);
//           setValue('staff_id', dObj?.staff_information);
//           setValue('account_paid_from', dObj?.cusotmers?.cash_account_information);
//           setValue('party_name', 'Customer');
//           setValue(
//             'party_type',
//             `${dObj?.cusotmers?.cash_customer_information?.customer_code || ''} - ${
//               dObj?.cusotmers?.cash_customer_information?.name || ''
//             }`
//           );
//           setValue('party_bank_account', dObj?.cusotmers?.cash_customer_information?.bank_account_number);
//           setTableData([
//             {
//               type: 'Service Order',
//               name: dObj?.order_number,
//               grand_total: dObj?.grand_total,
//               pending_amount: dObj?.pending_total,
//               allocated: 0,
//             },
//           ]);
//         }
//       });
//   } else {
//     dispatch(GetDraftSOPayment(id))
//       .unwrap()
//       .then(({ data }) => {
//         if (data?.success) {
//           const dObj = data?.data;
//           console.log(dObj);
//           setValue('draft_number', dObj?.draft_number);
//           setValue('payment_mode_id', dObj?.payment_mode_information);
//           setValue('payment_transaction_id', dObj?.payment_transaction_id);
//           setValue('receipt_date', dObj?.create_date);
//           setValue('receipt_amount', dObj?.receipt_amount);
//           setValue('business_unit_id', dObj?.business_unit_information?.name);
//           setValue('patient_id', dObj?.patient_information);
//           setValue('staff_id', dObj?.staff_information);
//           setValue('account_paid_to', dObj?.account_paid_to_information);
//           setValue('account_paid_from', dObj?.account_paid_from_information);
//           setValue('party_type', 'Customer');
//           setValue(
//             'party_name',
//             `${dObj?.customer_information?.customer_code || ''} - ${dObj?.customer_information?.name || ''}`
//           );
//           setValue('party_bank_account', dObj?.customer_information?.bank_account_number);

//           var arr = [];
//           var totalValue = {
//             allowcated_amt: 0,
//             unAllowcated_amt: 0,
//             diff_amt: 0,
//           };

//           var needToSaveObj = {
//             type: 'Service Order',
//             name: '',
//             grand_total: 0,
//             pending_amount: 0,
//             allocated: 0,
//           };

//           dObj?.service_order?.map((item) => {
//             needToSaveObj.name = item?.order_number;
//             needToSaveObj.grand_total = item?.grand_total;
//             needToSaveObj.pending_amount = item?.pending_total;
//             if (dObj?.receipt_amount > item?.pending_total) {
//               needToSaveObj.allocated = item?.pending_total;

//               totalValue.allowcated_amt = item?.pending_total;
//               totalValue.unAllowcated_amt = dObj?.receipt_amount - item?.pending_total;
//             } else {
//               needToSaveObj.allocated = item?.paid_amount;
//               totalValue.allowcated_amt = dObj?.allocated_amount;
//               totalValue.unAllowcated_amt = dObj?.unallocated_amount;
//             }
//             arr.push(needToSaveObj);
//           });

//           setTableData(arr);
//           setTotalObj(totalValue);
//         }
//       });
//   }
// }, []);
// var modeArr = [];
// dispatch(BranchPaymentModes(dObj?.business_unit_information?.id))
//   .unwrap()
//   .then(({ data }) => {
//     if (data?.success) {
//       if (dObj?.payment_method?.length > 1) {
//         setValue('payment_mode_id', {
//           id: 0,
//           mode: 'Split',
//           type: 'Split',
//           business_unit_id: '',
//           account_id: '',
//           account_code: '',
//           english_name: '',
//         });
//         dObj?.payment_method?.map((i) => {
//           const modeFind = data?.data?.find((f) => f?.id === i?.payment_mode_id);
//           modeArr.push({
//             mode_of_payment: modeFind,
//             trans_id: i?.payment_transaction_id,
//             amount: i?.amount,
//           });
//         });
//         dispatch(
//           handleSplitPaymentMode({
//             check: 'list',
//             newArr: modeArr,
//           })
//         );
//       } else {
//         const modeFind = data?.data?.find((f) => f?.id === dObj?.payment_method[0]?.payment_mode_id);
//         setValue('payment_mode_id', modeFind);
//         setValue('payment_transaction_id', dObj?.payment_method[0]?.payment_transaction_id);

//         setValue('account_paid_to', {
//           id: modeFind?.id,
//           account_type_id: '',
//           account_code: modeFind?.account_code,
//           english_name: modeFind?.english_name,
//           arabic_name: '',
//           enable_status: false,
//           account_category_information: null,
//         });
//       }
//     }
//   });
