import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import SOPaymentAccountCollapse from './SOPaymentAccountCollapse';
import SOPaymentTable from './SOPaymentTable';
import { v4 as uuidv4 } from 'uuid';
import {
  GetDraftSOPayment,
  GetPatientAdvancePayments,
  GetpaymentAccs,
  GetSingeSOPayment,
  PaymentDateTime,
  ServiceOrderDirectPayment,
  ServiceOrderPaymentApprove,
  ServiceOrderPaymentDraft,
  ServiceOrderPaymentUpdateDraft,
  ServiceOrderPaymentView,
} from '../config/BillsPaymentApi';
import SOTypeOfPayment from './SOTypeOfPayment';
import SONewPaymentMode from './SONewPaymentMode';
import SOPaymentFromTo from './SOPaymentFromTo';
import { currentTime, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import SOPaymentActivityLogs from './SOPaymentActivityLogs';
import {
  handlePaymentGE,
  handlePaymentReset,
  handleSOPaymentAdvance,
  handleSOPaymentStatus,
  handleSOPaymentMode,
  setPaymentLoading,
} from '../config/BillsPaymentSlice';
import SOPaymentAdvance from './SOPaymentAdvance';
import moment from 'moment';
import { LoadingButton } from '@mui/lab';
import SOPaymentHeader from './SOPaymentHeader';
import PaymentGeneralEntryCollapse from '../components/payment-general-entry/PaymentGeneralEntryCollapse';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';

export const prepareDataWithGroupTitlesAndSummary = (generalLedger) => {
  const flatData = [];
  let totalDebit = 0;
  let totalCredit = 0;

  generalLedger?.forEach((transaction) => {
    flatData.push({
      isGroupHeader: true,
      transaction_id: transaction?.transaction_id,
      posting_date: transaction?.posting_date,
    });

    transaction?.ledger?.forEach((ledgerItem) => {
      totalDebit += ledgerItem?.debit;
      totalCredit += ledgerItem?.credit;
      flatData.push({ ...ledgerItem, isGroupHeader: false });
    });
  });

  // Add summary row at the end
  flatData.push({
    isSummary: true,
    debit: totalDebit,
    credit: totalCredit,
    balance: totalDebit - totalCredit,
  });

  return flatData;
};

const AddUpdateServiceOrderPayment = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      receipt_date: getToday(),
      receipt_time: currentTime(),
      cash_customer_id: '',
      patient_id: null,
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
    soPaymentStatus,
    SOPaymentModeJson,
    patientAdvncPaymentList,
    paymentLoading,
    paymentAccLsit,
    paymentGEList,
  } = useSelector((state) => state?.BillsPaymentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_approve_payment } = roleHasPermissionList;

  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [totalObj, setTotalObj] = useState({
    allowcated_amt: 0,
    unAllowcated_amt: 0,
    diff_amt: 0,
  });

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

  const handlePatientAdvnaceAmt = (pId) => {
    const body = {
      patient_id: pId,
      branch_receipt_id: id,
    };
    setLoading(true);
    dispatch(GetPatientAdvancePayments(body))
      .unwrap()
      .then(() => {
        setLoading(false);
      });
  };

  const GetSinglePaymentWithId = (id) => {
    dispatch(handlePaymentReset());
    dispatch(GetDraftSOPayment(id))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) {
          dispatch(setPaymentLoading(false));
          return;
        }

        const dObj = data.data;

        // Set form values
        setValue('payment_transaction_id', dObj?.payment_transaction_id);
        setValue('receipt_date', dObj?.create_date);
        setValue('receipt_amount', Number(getFixedAmount(dObj?.receipt_amount)).toString());
        setValue('business_unit_id', dObj?.business_unit_information?.name);
        setValue('patient_id', dObj?.patient_informations);
        setValue('staff_id', dObj?.staff_information);
        setValue('account_paid_to', dObj?.account_paid_to_information);
        setValue('account_paid_from', dObj?.account_paid_from_information);
        setValue('party_type', 'Customer');
        setValue(
          'party_name',
          `${dObj?.customer_information?.customer_code || 0} - ${dObj?.customer_information?.name || ''}`
        );
        setValue('party_bank_account', dObj?.customer_information?.bank_account_number);

        // Process payment methods
        const paymentMethods =
          dObj?.payment_method?.map((method) => ({
            id: method?.id,
            mode_of_payment: method?.mode_information,
            amount: Number(getFixedAmount(method?.amount)).toString(),
            trans_id: method?.payment_transaction_id,
          })) || [];

        dispatch(handleSOPaymentMode({ check: 'list', newArr: paymentMethods }));

        processLedgerEntries(dObj?.general_ledger?.ledger);

        // Process service order data
        const tableEntries = [];
        let totalAllocated = 0;
        let totalUnallocated = 0;

        // Process service orders
        if (dObj?.service_order) {
          const processServiceOrder = (item) => {
            const entry = {
              id: item.id,
              type: 'Service Order',
              name: `SO - ${item.order_number}`,
              grand_total: item.net_amount,
              pending_amount: item.pending_amount,
              allocated: 0,
            };

            const receiptAmount = parseFloat(dObj.receipt_amount || 0);
            const pendingAmount = parseFloat(item.pending_amount || 0);

            if (receiptAmount > pendingAmount) {
              entry.allocated = pendingAmount;
              totalAllocated = pendingAmount;
              totalUnallocated = receiptAmount - pendingAmount;
            } else {
              entry.allocated = receiptAmount;
              totalAllocated = receiptAmount;
              totalUnallocated = 0;
            }

            tableEntries.push(entry);
          };

          // Handle both array and single object cases
          if (Array.isArray(dObj.service_order)) {
            dObj.service_order.forEach(processServiceOrder);
          } else {
            processServiceOrder(dObj.service_order);
          }
        }

        setTableData(tableEntries);
        setTotalObj({
          allowcated_amt: totalAllocated,
          unAllowcated_amt: totalUnallocated,
          diff_amt: 0,
        });

        // Fetch patient advance payments
        dispatch(
          GetPatientAdvancePayments({
            patient_id: dObj?.patient_informations?.id,
            branch_receipt_id: id,
          })
        )
          .unwrap()
          .then(({ data: advanceData }) => {
            if (advanceData?.success) {
              const advanceList = advanceData.data.map((item) => {
                const settlement = dObj?.service_order?.advance_use?.find((i) => i.from_id === item.id);
                return settlement
                  ? { ...item, settle_id: settlement.settle_id, allocate_amount: settlement.amount }
                  : item;
              });

              dispatch(
                handleSOPaymentAdvance({
                  check: 'list',
                  newList: advanceList,
                })
              );
            }

            dispatch(handleSOPaymentStatus(!billing_approve_payment?.add));
            dispatch(setPaymentLoading(false));
          })
          .catch((error) => {
            console.error('Error fetching advance payments:', error);
            dispatch(setPaymentLoading(false));
          });
      })
      .catch((error) => {
        console.error('Error fetching draft payment:', error);
        dispatch(setPaymentLoading(false));
      });
  };

  const GetViewObj = (id) => {
    dispatch(handlePaymentReset());

    dispatch(ServiceOrderPaymentView(id))
      .unwrap()
      .then(({ data }) => {
        if (!data?.success) return;

        const dObj = data.data;

        // Set form values
        setValue('payment_transaction_id', dObj?.payment_transaction_id);
        setValue('receipt_date', dObj?.create_date);
        setValue('receipt_amount', dObj?.receipt_amount);
        setValue('business_unit_id', dObj?.business_unit_information?.name);
        setValue('patient_id', dObj?.patient_informations);
        setValue('staff_id', dObj?.staff_information);
        setValue('account_paid_to', dObj?.account_paid_to_information);
        setValue('account_paid_from', dObj?.account_paid_from_information);
        setValue('party_type', 'Customer');
        setValue(
          'party_name',
          `${dObj?.customer_information?.customer_code || 0} - ${dObj?.customer_information?.name || ''}`
        );
        setValue('party_bank_account', dObj?.customer_information?.bank_account_number);

        // Process payment methods
        const paymentMethods =
          dObj?.payment_method?.map((method) => ({
            id: method?.id,
            mode_of_payment: method?.mode_information,
            amount: Number(getFixedAmount(method?.amount)).toString(),
            trans_id: method?.payment_transaction_id,
          })) || [];

        dispatch(handleSOPaymentMode({ check: 'list', newArr: paymentMethods }));

        const flatData = prepareDataWithGroupTitlesAndSummary(dObj?.general_ledger);
        dispatch(handlePaymentGE({ check: 'list', listArr: flatData }));

        // Process table data
        const tableEntries = [];
        let allocatedTotal = 0;

        // Process connections (both invoices and service orders)
        if (dObj?.connection?.length > 0) {
          dObj.connection.forEach((connection) => {
            const entry = {
              id: connection.main_id,
              type: connection.section,
              settle_id: connection.settle_id,
              name:
                connection.section === 'Invoice'
                  ? `INV - ${connection.order_number}`
                  : `SO - ${connection.order_number}`,
              grand_total: connection.net_amount,
              pending_amount: connection.pending_amount,
              allocated: connection.pay_amount,
            };

            allocatedTotal += parseFloat(connection.pay_amount || 0);
            tableEntries.push(entry);
          });
        }

        // Process standalone service orders (MODIFIED SECTION)
        if (dObj?.service_order?.length > 0) {
          dObj.service_order.forEach((serviceOrder) => {
            const entry = {
              id: serviceOrder.id,
              type: 'Service Order',
              name: `SO - ${serviceOrder.order_number}`,
              grand_total: serviceOrder.net_amount,
              pending_amount: serviceOrder.pending_amount,
              allocated: serviceOrder.unallocated_amount, // Directly use unallocated_amount
            };

            allocatedTotal += parseFloat(serviceOrder.unallocated_amount || 0);
            tableEntries.push(entry);
          });
        }

        // Calculate totals
        const receiptAmount = parseFloat(dObj.receipt_amount || 0);
        const unallocatedAmount = Math.max(receiptAmount - allocatedTotal, 0);

        setTableData(tableEntries);
        setTotalObj({
          allowcated_amt: allocatedTotal,
          unAllowcated_amt: unallocatedAmount,
          diff_amt: 0,
        });
      })
      .catch((error) => {
        console.error('Error fetching payment view:', error);
        // Add error handling here
      });
  };

  useEffect(() => {
    const fetchData = async () => {
      if (fetchRef.current) return;
      fetchRef.current = true;

      try {
        if (state?.id) {
          dispatch(handlePaymentReset());
          dispatch(handleSOPaymentStatus(true));

          const { data: paymentData } = await dispatch(GetSingeSOPayment(state.id)).unwrap();
          if (!paymentData?.success) return;

          const dObj = paymentData.data;

          // Set form values
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('patient_id', dObj?.patient_informations);
          setValue('staff_id', dObj?.staff_information);
          setValue('account_paid_from', dObj?.customers?.cash_account_information); // Fixed typo
          setValue('party_type', 'Customer');
          setValue(
            'party_name',
            `${dObj?.customers?.cash_customer_information?.customer_code || 0} - ${
              dObj?.customers?.cash_customer_information?.name || ''
            }`
          );
          setValue('party_bank_account', dObj?.customers?.cash_customer_information?.bank_account_number);

          // Set table data
          const serviceOrderEntry = {
            type: 'Service Order',
            id: dObj?.id,
            name: `SO - ${dObj?.order_number}`,
            grand_total: dObj?.net_amount,
            pending_amount: dObj?.pending_amount,
            allocated: dObj?.pending_amount,
          };
          setTableData([serviceOrderEntry]);

          // Set receipt amount and payment mode
          const pendingAmount = Number(getFixedAmount(dObj?.pending_amount)).toString();
          setValue('receipt_amount', pendingAmount);
          dispatch(
            handleSOPaymentMode({
              check: 'update',
              name: 'amount',
              index: 0,
              newValue: pendingAmount,
            })
          );

          // Set totals
          setTotalObj({
            allowcated_amt: dObj?.pending_amount,
            unAllowcated_amt: 0,
            diff_amt: 0,
          });

          // Fetch additional data
          await dispatch(
            GetPatientAdvancePayments({
              patient_id: dObj?.patient_informations?.id,
              branch_receipt_id: '',
            })
          ).unwrap();

          if (!paymentAccLsit?.length) {
            // Fixed typo
            dispatch(GetpaymentAccs());
          }
        } else {
          const fetchMethod = viewOnly ? GetViewObj : GetSinglePaymentWithId;
          await fetchMethod(id);
        }
      } catch (error) {
        console.error('Data fetching error:', error);
        // Add error handling logic here
      } finally {
        dispatch(setPaymentLoading(false));
      }
    };

    fetchData();

    return () => {
      fetchRef.current = false; // Cleanup on unmount
    };
  }, []); // Empty dependency array for mount-only execution

  const handleDirectPayment = (advanceTotal, usedAdvance) => {
    const body = {
      service_order_id: id ? singleSOPaymentObj?.service_order?.id : singleSOPaymentObj?.id,
      advance_amount: advanceTotal,
      business_unit_id: singleSOPaymentObj?.business_unit_id,
      patient_id: singleSOPaymentObj?.patient_id,
      receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
      receipt_time: watch('receipt_time'),
      advance_use: usedAdvance,
      customer_id: '',
      customer_advance_account: '',
      customer_receivable_account: '',
    };
    dispatch(ServiceOrderDirectPayment(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          navigate('/billing/receipts');
          navigate(
            `/billing/view-service-order/${id ? singleSOPaymentObj?.service_order?.id : singleSOPaymentObj?.id}`,
            {
              state: {
                isView: true,
                status: '',
              },
            }
          );
        }
        dispatch(setPaymentLoading(false));
      });
  };

  const handleServiceOrderPayment = (type) => {
    const advanceTotal = patientAdvncPaymentList?.reduce((a, object) => {
      return a + parseFloat(object?.allocate_amount);
    }, 0);
    var rAmt = parseFloat(watch('receipt_amount') || 0);
    var totalPaidAmt = rAmt + advanceTotal;
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = SOPaymentModeJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    SOPaymentModeJson?.map((i) => {
      if (!i?.mode_of_payment?.type || i?.amount <= 0 || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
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

    if (totalPaidAmt <= 0) toast.warn('Paid amount should not be empty.');
    else if (totalObj?.diff_amt > 0) toast.warn('Difference should be 0.');
    else if (isFilled?.length > 0 && rAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (rAmt > 0 && modeAmtSum !== rAmt) toast.warn('Payment mode amount incorrect.');
    // else if (!watch('account_paid_to') && !watch('account_paid_from')) toast.warn('please select account.');
    else {
      dispatch(setPaymentLoading(true));
      var jlArr = [];
      var docArr = [];
      var docAmt = totalObj?.allowcated_amt / singleSOPaymentObj?.practitioners?.length;
      singleSOPaymentObj?.practitioners?.map((item) => {
        docArr.push({
          staff_id: item?.staff_id,
          amount: docAmt,
        });
      });
      var usedAdvance = [];
      patientAdvncPaymentList?.map((item) => {
        if (item?.allocate_amount > 0) {
          usedAdvance.push({
            id: item?.id,
            settle_id: item?.settle_id,
            branch_receipt_id: item?.branch_receipt_id,
            allocate_amount: parseFloat(item?.allocate_amount),
            section: item?.section,
          });
        }
      });
      var soObj = {
        service_order_id: id ? singleSOPaymentObj?.service_order?.id : singleSOPaymentObj?.id,
        advance_amount: advanceTotal || 0,
        pay_amount: totalObj?.allowcated_amt - advanceTotal,
        advance_use: usedAdvance,
      };

      paymentGEList?.map((i, index) => {
        if (i?.account_id?.value !== 'Total') {
          var lgArr = singleSOPaymentObj?.general_ledger?.ledger;
          var paryId = '';
          var partyType = '';
          var referenceSec = '';
          var referenceId = '';
          if (i?.ref_index === 9999) {
            referenceSec = '';
            referenceId = '';
            partyType = 'Customer';
            if (id) {
              paryId = singleSOPaymentObj?.customer_information?.id;
            } else {
              paryId = singleSOPaymentObj?.cusotmers?.customer_id;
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
            against_voucher_type: 'Service Order',
            against_voucher_id: id ? singleSOPaymentObj?.service_order?.id : singleSOPaymentObj?.id,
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
              id: id && singleSOPaymentObj?.general_ledger ? singleSOPaymentObj?.general_ledger?.id : '',
              uuid: id && singleSOPaymentObj?.general_ledger ? singleSOPaymentObj?.general_ledger?.uuid : uuidv4(),
              ledger: jlArr,
            }
          : null;

      const body = {
        id,
        obj: {
          business_unit_id: singleSOPaymentObj?.business_unit_id,
          receipt_date: watch('receipt_date') ? getDateFormate(new Date(watch('receipt_date'))) : '',
          receipt_time: watch('receipt_time'),
          cash_customer_id: singleSOPaymentObj?.cusotmers?.cash_customer_id || singleSOPaymentObj?.customer_id,
          patient_id: singleSOPaymentObj?.patient_id,
          staff_id: singleSOPaymentObj?.staff_id,
          advance_amount: 0,
          receipt_amount: rAmt,
          allocated_amount: totalObj?.allowcated_amt - advanceTotal,
          unallocated_amount: totalObj?.unAllowcated_amt,
          payment_method: modeArr,
          bill_type: watch('bill_type') || 'Cash',
          account_paid_to: watch('account_paid_to')?.id,
          account_paid_from: watch('account_paid_from')?.id,
          comment: watch('comment'),
          term_conditions: watch('term_conditions'),
          service_order: soObj,
          activity_log: '',
          practitioners: docArr,
          customer_id: id ? singleSOPaymentObj?.customer_information?.id : singleSOPaymentObj?.cusotmers?.customer_id,
          customer_advance_account: '',
          general_ledger: generalGLObj,
        },
      };
      // console.log({ body });
      // return;

      if (rAmt === 0) {
        handleDirectPayment(advanceTotal, usedAdvance);
      } else {
        if (id) {
          if (type === 'Draft') {
            dispatch(ServiceOrderPaymentUpdateDraft(body))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setValue('comment', '');
                  setValue('term_conditions', '');
                  GetSinglePaymentWithId(id);
                } else {
                  dispatch(setPaymentLoading(false));
                }
              });
          } else {
            dispatch(ServiceOrderPaymentApprove(body))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) {
                  setValue('comment', '');
                  setValue('term_conditions', '');
                  navigate('/billing/receipts');
                }
                dispatch(setPaymentLoading(false));
              });
          }
        } else {
          dispatch(ServiceOrderPaymentDraft(body?.obj))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                setValue('comment', '');
                setValue('term_conditions', '');
                GetSinglePaymentWithId(data?.data?.id);
                navigate(`/billing/receipts/service-order-payment/${data?.data?.id}`);
              } else {
                dispatch(setPaymentLoading(false));
              }
            });
        }
      }
    }
  };

  const handleApprovedSave = () => {
    var newArr = [];
    SOPaymentModeJson?.map((i) => {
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
      <SOPaymentHeader watch={watch} tableData={tableData} />
      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SOTypeOfPayment control={control} watch={watch} />
          </Grid>
          <Grid item xs={12} md={6}>
            <SOPaymentFromTo watch={watch} control={control} />
          </Grid>
          {!viewOnly && (
            <Grid item xs={12}>
              <SOPaymentAdvance
                setValue={setValue}
                viewOnly={viewOnly}
                handlePatientAdvnaceAmt={handlePatientAdvnaceAmt}
                loading={loading}
                pId={singleSOPaymentObj?.patient_id}
                paymentTable={tableData}
                setPaymentTable={setTableData}
                totalObj={totalObj}
                setTotalObj={setTotalObj}
                watch={watch}
              />
            </Grid>
          )}
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Amount')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <SOPaymentTable
            control={control}
            watch={watch}
            setValue={setValue}
            tableData={tableData}
            setTableData={setTableData}
            totalObj={totalObj}
            setTotalObj={setTotalObj}
          />
          {!watch('receipt_amount') <= 0 && (
            <>
              <Grid item xs={12} md={6} lg={8} xl={9}></Grid>
              <Grid item xs={12} md={6} lg={4} xl={3}>
                <SONewPaymentMode handleAdded={handleAdded} />
              </Grid>
            </>
          )}

          {!viewOnly && (
            <Grid item xs={12} align="right">
              {!soPaymentStatus && billing_approve_payment?.add ? (
                <LoadingButton
                  loading={paymentLoading}
                  type="button"
                  disabled={!singleSOPaymentObj?.id}
                  width="9rem"
                  variant="contained"
                  onClick={() => handleServiceOrderPayment('Approved')}
                >
                  Save as Approve
                </LoadingButton>
              ) : (
                (soPaymentStatus || billing_draft_payment?.add) && (
                  <LoadingButton
                    loading={paymentLoading}
                    type="button"
                    width="9rem"
                    disabled={!singleSOPaymentObj?.id}
                    variant="contained"
                    onClick={() => handleServiceOrderPayment('Draft')}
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
            <SOPaymentAccountCollapse control={control} watch={watch} />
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

export default AddUpdateServiceOrderPayment;
