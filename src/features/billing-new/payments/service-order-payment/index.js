import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SOPaymentAccountCollapse from './SOPaymentAccountCollapse';
import SOPaymentTable from './SOPaymentTable';
import {
  GetDraftSOPayment,
  GetPatientAdvancePayments,
  GetSingeSOPayment,
  PaymentDateTime,
  ServiceOrderPaymentApprove,
  ServiceOrderPaymentDraft,
  ServiceOrderPaymentUpdateDraft,
  ServiceOrderPaymentView,
} from '../config/BillsPaymentApi';
import SOTypeOfPayment from './SOTypeOfPayment';
import SOPaymentMode from './SOPaymentMode';
import SOPaymentFromTo from './SOPaymentFromTo';
import { currentTime, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import SOPaymentActivityLogs from './SOPaymentActivityLogs';
import {
  handlePaymentReset,
  handleSOPaymentAdvance,
  handleSOPaymentStatus,
  handleSplitPaymentMode,
} from '../config/BillsPaymentSlice';
import { RandomGeneratedCode } from 'src/services/shared/SharedApi';
import SOPaymentAdvance from './SOPaymentAdvance';
import moment from 'moment';

const AddUpdateServiceOrderPayment = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const patientRef = useRef();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, setValue, watch } = useForm({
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
  const { singleSOPaymentObj, soPaymentStatus, splitPaymentJson, patientAdvncPaymentList } = useSelector(
    (state) => state?.BillsPaymentSlice
  );
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_approve_payment } = roleHasPermissionList;

  const [loading, setLoading] = useState(false);
  const [tableData, setTableData] = useState([]);
  const [totalObj, setTotalObj] = useState({
    allowcated_amt: 0,
    unAllowcated_amt: 0,
    diff_amt: 0,
  });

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
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.draft_number);
          // setValue('payment_mode_id', dObj?.payment_mode_information);
          setValue('payment_transaction_id', dObj?.payment_transaction_id);
          setValue('receipt_date', dObj?.create_date);
          // setValue('receipt_time', dObj?.payment_transaction_id);
          setValue('receipt_amount', Number(getFixedAmount(dObj?.receipt_amount)).toString());
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('patient_id', dObj?.patient_information);
          setValue('staff_id', dObj?.staff_information);
          setValue('account_paid_to', dObj?.account_paid_to_information);
          setValue('account_paid_from', dObj?.account_paid_from_information);
          setValue('party_type', 'Customer');
          setValue(
            'party_name',
            `${dObj?.customer_information?.customer_code || ''} - ${dObj?.customer_information?.name || ''}`
          );
          setValue('party_bank_account', dObj?.customer_information?.bank_account_number);
          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: Number(getFixedAmount(i?.amount)).toString(),
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );

          var arr = [];
          var totalValue = {
            allowcated_amt: 0,
            unAllowcated_amt: 0,
            diff_amt: 0,
          };

          var needToSaveObj = {
            type: 'Service Order',
            name: '',
            grand_total: 0,
            pending_amount: 0,
            allocated: 0,
          };

          dObj?.service_order?.map((item) => {
            needToSaveObj.name = item?.order_number;
            needToSaveObj.grand_total = item?.grand_total;
            needToSaveObj.pending_amount = item?.pending_total;
            if (dObj?.receipt_amount > item?.pending_total) {
              needToSaveObj.allocated = item?.pending_total;

              totalValue.allowcated_amt = item?.pending_total;
              totalValue.unAllowcated_amt = dObj?.receipt_amount - item?.pending_total;
            } else {
              needToSaveObj.allocated = item?.paid_amount;
              totalValue.allowcated_amt = dObj?.allocated_amount;
              totalValue.unAllowcated_amt = dObj?.unallocated_amount;
            }
            arr.push(needToSaveObj);
          });

          setTableData(arr);
          setTotalObj(totalValue);

          dispatch(
            GetPatientAdvancePayments({
              patient_id: dObj?.patient_information?.id,
              branch_receipt_id: id,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dObj?.service_order?.forEach((item, index) => {
                  const indx = data?.data?.findIndex((i) => i?.id === item?.id);
                  if (data?.data[indx]?.id) {
                    dispatch(
                      handleSOPaymentAdvance({
                        check: 'list',
                        newList: [data?.data[indx]],
                      })
                    );
                  }
                });
              }
            });
        }
      });
  };

  const GetViewObj = (id) => {
    dispatch(ServiceOrderPaymentView(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const dObj = data?.data;
          setValue('draft_number', dObj?.receipt_number);
          // setValue('payment_mode_id', dObj?.payment_mode_information);
          setValue('payment_transaction_id', dObj?.payment_transaction_id);
          setValue('receipt_date', dObj?.create_date);
          // setValue('receipt_time', dObj?.payment_transaction_id);
          setValue('receipt_amount', Number(getFixedAmount(dObj?.receipt_amount)).toString());
          setValue('business_unit_id', dObj?.business_unit_information?.name);
          setValue('patient_id', dObj?.patient_information);
          setValue('staff_id', dObj?.staff_information);
          setValue('account_paid_to', dObj?.account_paid_to_information);
          setValue('account_paid_from', dObj?.account_paid_from_information);
          setValue('party_type', 'Customer');
          setValue(
            'party_name',
            `${dObj?.customer_information?.customer_code || ''} - ${dObj?.customer_information?.name || ''}`
          );
          setValue('party_bank_account', dObj?.customer_information?.bank_account_number);

          var pArr = [];
          dObj?.payment_method?.map((i) => {
            pArr.push({
              id: i?.id,
              mode_of_payment: i?.mode_information,
              amount: Number(getFixedAmount(i?.amount)).toString(),
              trans_id: i?.payment_transaction_id,
            });
          });
          dispatch(
            handleSplitPaymentMode({
              check: 'list',
              newArr: pArr,
            })
          );

          var arr = [];
          var totalValue = {
            allowcated_amt: 0,
            unAllowcated_amt: 0,
            diff_amt: 0,
          };

          var needToSaveObj = {
            type: 'Service Order',
            name: '',
            grand_total: 0,
            pending_amount: 0,
            allocated: 0,
          };

          dObj?.service_order?.map((item) => {
            needToSaveObj.name = item?.service_order_information?.order_number;
            needToSaveObj.grand_total = item?.service_order_information?.grand_total;
            needToSaveObj.pending_amount = item?.service_order_information?.pending_total;
            if (dObj?.receipt_amount > item?.service_order_information?.pending_total) {
              needToSaveObj.allocated = item?.service_order_information?.pending_total;

              totalValue.allowcated_amt = item?.service_order_information?.pending_total;
              totalValue.unAllowcated_amt = dObj?.receipt_amount - item?.service_order_information?.pending_total;
            } else {
              needToSaveObj.allocated = item?.paid_amount;
              totalValue.allowcated_amt = dObj?.allocated_amount;
              totalValue.unAllowcated_amt = dObj?.unallocated_amount;
            }
            arr.push(needToSaveObj);
          });

          setTableData(arr);
          setTotalObj(totalValue);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.id) {
      dispatch(handlePaymentReset());
      dispatch(GetSingeSOPayment(state?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dObj = data?.data;
            setValue('business_unit_id', dObj?.business_unit_information?.name);
            setValue('patient_id', dObj?.patient_information);
            setValue('staff_id', dObj?.staff_information);
            setValue('account_paid_from', dObj?.cusotmers?.cash_account_information);
            setValue('party_name', 'Customer');
            setValue(
              'party_type',
              `${dObj?.cusotmers?.cash_customer_information?.customer_code || ''} - ${
                dObj?.cusotmers?.cash_customer_information?.name || ''
              }`
            );
            setValue('party_bank_account', dObj?.cusotmers?.cash_customer_information?.bank_account_number);
            setTableData([
              {
                type: 'Service Order',
                name: dObj?.order_number,
                grand_total: dObj?.grand_total,
                pending_amount: dObj?.pending_total,
                allocated: dObj?.pending_total,
              },
            ]);
            setValue('receipt_amount', Number(getFixedAmount(dObj?.pending_total)).toString());
            dispatch(
              handleSplitPaymentMode({
                check: 'update',
                name: 'amount',
                index: 0,
                newValue: dObj?.pending_total,
              })
            );
            setTotalObj({
              allowcated_amt: dObj?.pending_total,
              unAllowcated_amt: 0,
              diff_amt: 0,
            });
            dispatch(RandomGeneratedCode('receipt_draft_number'))
              .unwrap()
              .then(({ data }) => {
                if (data?.success) setValue('draft_number', data?.data?.code);
              });
          }
        });
    } else {
      if (viewOnly) {
        GetViewObj(id);
      } else {
        GetSinglePaymentWithId(id);
      }
    }
  }, []);

  const handleServiceOrderPayment = (type) => {
    var usedAdvance = [];
    var soArr = [];
    patientAdvncPaymentList?.map((item) => {
      if (item?.allocate_amount > 0) {
        usedAdvance.push({
          id: item?.id,
          branch_receipt_id: item?.branch_receipt_id,
          allocate_amount: parseFloat(item?.allocate_amount),
          section: item?.section,
        });
      }
    });
    const advanceTotal = patientAdvncPaymentList?.reduce((a, object) => {
      return a + parseFloat(object?.allocate_amount);
    }, 0);
    var rAmt = parseFloat(watch('receipt_amount') || 0);
    var totalPaidAmt = rAmt + advanceTotal;
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    // var isDuplicate = false;
    var valueArr = splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || i?.amount <= 0 || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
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

    if (totalPaidAmt <= 0) toast.warn('Paid amount should not be empty.');
    else if (totalObj?.diff_amt > 0) toast.warn('Difference should be 0.');
    else if (isFilled?.length > 0 && rAmt > 0) toast.warn('Payment mode fields should not be empty.');
    // else if (isDuplicate) toast.warn('Duplicate mode of payment.');
    else if (modeAmtSum !== rAmt) toast.warn('Payment mode amount incorrect.');
    // else if (!watch('account_paid_to') && !watch('account_paid_from')) toast.warn('please select account.');
    else {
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
          allocated_amount: totalObj?.allowcated_amt,
          unallocated_amount: totalObj?.unAllowcated_amt,
          payment_method: modeArr,
          bill_type: watch('bill_type'),
          account_paid_to: watch('account_paid_to')?.id,
          account_paid_from: watch('account_paid_from')?.id,
          comment: watch('comment'),
          service_order: soArr,
          activity_log: '',
          advance_use: usedAdvance,
        },
      };

      if (id) {
        tableData?.map((item) => {
          soArr.push({
            service_order_id: singleSOPaymentObj?.service_order[0]?.id,
            paid_amount: totalObj?.allowcated_amt,
            paid_status: item?.allocated === item?.pending_amount ? 'Paid' : 'Partially Paid',
          });
        });
        body.obj.service_order = soArr;
        if (type === 'Draft') {
          dispatch(ServiceOrderPaymentUpdateDraft(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                if (billing_approve_payment?.add) {
                  dispatch(handleSOPaymentStatus(false));
                } else {
                  dispatch(handleSOPaymentStatus(true));
                }
                GetSinglePaymentWithId(id);
              }
            });
        } else {
          dispatch(ServiceOrderPaymentApprove(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(handlePaymentReset());
                dispatch(handleSOPaymentStatus(false));
                navigate('/billing');
              }
            });
        }
      } else {
        tableData?.map((item) => {
          soArr.push({
            service_order_id: singleSOPaymentObj?.id,
            paid_amount: totalObj?.allowcated_amt,
            paid_status: item?.allocated === item?.pending_amount ? 'Paid' : 'Partially Paid',
          });
        });
        body.obj.service_order = soArr;
        dispatch(ServiceOrderPaymentDraft(body?.obj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (billing_approve_payment?.add) {
                dispatch(handleSOPaymentStatus(false));
              } else {
                dispatch(handleSOPaymentStatus(true));
              }
              GetSinglePaymentWithId(data?.data?.id);
              navigate(`/billing/receipts/service-order-payment/${data?.data?.id}`);
            }
          });
      }
    }
  };

  const handleAdded = (value) => {
    dispatch(handleSOPaymentStatus(value));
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

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/billing" />
          {id ? t('Update Payment') : t('New Payment')}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SOTypeOfPayment control={control} watch={watch} />
          </Grid>
          <Grid item xs={12} md={6}>
            <SOPaymentMode handleAdded={handleAdded} />
          </Grid>
          <Grid item xs={12} md={6}>
            <SOPaymentFromTo watch={watch} control={control} />
          </Grid>
          <Grid item xs={12}>
            <SOPaymentAccountCollapse control={control} watch={watch} />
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
          {!viewOnly && (
            <Grid item xs={12} align="right">
              {!soPaymentStatus && billing_approve_payment?.add && id ? (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  disabled={!singleSOPaymentObj?.id}
                  text="Save as approve"
                  onClick={() => handleServiceOrderPayment('Approved')}
                />
              ) : (
                (soPaymentStatus || billing_draft_payment?.add) && (
                  <MuiSubmitBtn
                    variant="contained"
                    width="9rem"
                    text="save as draft"
                    onClick={() => handleServiceOrderPayment('Draft')}
                  />
                )
              )}
            </Grid>
          )}
          {viewOnly && (
            <Grid item xs={12} align="right">
              <MuiSubmitBtn variant="contained" width="9rem" text="save" onClick={() => handleApprovedSave()} />
            </Grid>
          )}
          <Grid item xs={12}>
            <SOPaymentActivityLogs control={control} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateServiceOrderPayment;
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
