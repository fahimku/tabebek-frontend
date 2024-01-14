import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  CircularProgress,
  Grid,
  MenuItem,
  TableCell,
  TableRow,
  Typography,
} from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiDatePicker from 'src/components/form/MuiDatePicker';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import {
  CreateDraftReceipt,
  CreateReceiptFromInvoice,
  GetSearchPatients,
  PendingInvoiceBills,
  ReceiptApprove,
  ReceiptCustomers,
  ReceiptDraft,
  SingleReceipt,
} from '../../../config/BillingApi';
import {
  handleAllCheckBox,
  handleInvActivityLogs,
  handleNewReceipt,
  handleReceiptCalculations,
  handleReceiptStatus,
} from '../../../config/BillingSlice';
import { toast } from 'react-toastify';
import { currentTime, debounceFunc, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import MuiSelect from 'src/components/form/MuiSelect';
import SplitPaymentModal from '../SplitPaymentModal';
import ReceiptActivityLogs from '../ReceiptActivityLogs';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PatientViewOnReceipt from '../PatientViewOnReceipt';
import PermissionsGate from 'src/routes/permissions/PermissionsGate';
import { paymentMethodsList } from 'src/services/shared/SharedObjects';
import { TableTextField } from 'src/features/Inventory/styles';

const AddUpdateSimpleReceipt = ({ setIsAdvanceReceipt }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const patientRef = useRef();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      create_advance_receipt: false,
      patient_id: '',
      receipt_amount: 0,
      use_credit: 0,
      payment_method: '',
      payment_transaction_id: '',
      receipt_invoice: [],
      staff_id: '',
      show_time_date: false,
      posting_date: getToday(),
      posting_time: currentTime(),
      customer_id: '',
      sp_1: '',
      sp_1_amt: '',
      sp_2: '',
      sp_2_amt: '',
      receiptComment: '',
    },
  });

  const {
    searchPatientList,
    receiptCustomersList,
    pendingInvoiceList,
    pendingInvoiceCheckedLength,
    pendingTotal,
    isLoop,
    receiptStatus,
    singleReceiptObj,
    invActivityLogArr,
  } = useSelector((state) => state.BillingSlice);
  const { singlePackageServicesList } = useSelector((state) => state.AppointmentSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_draft_payment, billing_approve_payment, billing_date_time_payment } = roleHasPermissionList;
  // console.log(singleReceiptObj);

  const [showSplitModal, setShowSplitModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectAll, setSelectAll] = useState(false);

  useEffect(() => {
    dispatch(
      handleReceiptCalculations({
        check: 'emptyTable',
      })
    );
    if (receiptCustomersList?.length === 0) {
      dispatch(ReceiptCustomers());
    }
    if (state?.isInvoiceReceipt) {
      dispatch(CreateReceiptFromInvoice(state?.invId))
        .unwrap()
        .then(({ data: { data } }) => {
          var dateSplit = data?.create_date?.split(' ');

          patientRef.current = data?.patient_information;
          setValue('patient_id', data?.patient_information);
          setValue('customer_id', data?.customer_information);
          setValue('posting_date', dateSplit ? dateSplit[0] : getToday());
          setValue('posting_time', dateSplit ? dateSplit[1] : currentTime());
          setValue('receipt_amount', data?.receipt_amount || 0);
          setValue('payment_method', data?.payment_method || '');
          setValue('payment_transaction_id', data?.payment_transaction_id);
          setValue('use_credit', data?.advance_amount || 0);
          setValue('sp_1', data?.split_payment_method_one);
          setValue('sp_1_amt', data?.split_payment_method_one_amount || 0);
          setValue('sp_2', data?.split_payment_method_two);
          setValue('sp_2_amt', data?.split_payment_method_two_amount || 0);
          // setIsAdvanceReceipt(data?.create_advance_receipt);

          dispatch(
            handleReceiptCalculations({
              check: 'checkedLength',
            })
          );
        });
    } else if (id) {
      dispatch(SingleReceipt(id))
        .unwrap()
        .then(({ data: { data } }) => {
          var dateSplit = data?.create_date?.split(' ');

          patientRef.current = data?.patient_information;
          setValue('patient_id', data?.patient_information);
          setValue('customer_id', data?.customer_information);
          setValue('posting_date', dateSplit[0]);
          setValue('posting_time', dateSplit[1]);
          setValue('receipt_amount', data?.receipt_amount);
          setValue('payment_method', data?.payment_method || '');
          setValue('payment_transaction_id', data?.payment_transaction_id);
          setValue('use_credit', data?.advance_amount);
          setValue('sp_1', data?.split_payment_method_one);
          setValue('sp_1_amt', data?.split_payment_method_one_amount);
          setValue('sp_2', data?.split_payment_method_two);
          setValue('sp_2_amt', data?.split_payment_method_two_amount);
          setIsAdvanceReceipt(data?.create_advance_receipt);

          dispatch(
            handleReceiptCalculations({
              check: 'checkedLength',
            })
          );

          const isTrue = data?.receipt_invoice?.every((item) => item?.checkbox_status);
          if (isTrue) {
            setSelectAll(true);
          }
        });
    } else {
      if (!state?.isInvoiceReceipt) {
        dispatch(handleNewReceipt());
      }
      const update = () => {
        setValue('posting_time', currentTime());
      };
      update();
      const intervalId = setInterval(update, 60000);
      return () => {
        clearInterval(intervalId);
      };
    }
  }, []);

  const handleChangeToDraftStatus = () => dispatch(handleReceiptStatus(true));

  useEffect(() => {
    if (pendingInvoiceCheckedLength?.length === 0) {
      setValue('receipt_amount', 0);
    }
  }, [pendingInvoiceCheckedLength]);

  //  call debounce callback for search
  const handlePatientSearch = React.useCallback(
    debounceFunc(() => {
      if (patientRef.current) {
        setLoading(true);
        return dispatch(
          GetSearchPatients({
            search: patientRef.current,
          })
        )
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              setLoading(false);
            }
          });
      }
    }, 1000),
    []
  );

  const handleCalc = (pValue, cValue) => {
    if (pValue?.id || cValue?.id) {
      dispatch(
        PendingInvoiceBills({
          patient_id: pValue?.id || '',
          customer_id: cValue ? [cValue?.id] : [],
        })
      )
        .unwrap()
        .then(({ data }) => {
          setValue('receipt_amount', 0);
          setSelectAll(false);

          dispatch(
            handleReceiptCalculations({
              check: 'pending',
            })
          );
          dispatch(
            handleReceiptCalculations({
              check: 'paidamount',
              paidAmount: getFixedAmount(data?.total_rows),
              creditAmount: watch('use_credit'),
            })
          );
          dispatch(
            handleReceiptCalculations({
              check: 'checkedLength',
            })
          );
        });
    } else {
      dispatch(
        handleReceiptCalculations({
          check: 'emptyTable',
        })
      );
      setValue('receipt_amount', 0);
    }
  };

  const handlePatient = (newValue) => {
    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `patient_Name_id`,
          newLog: `Patient changed from ${singleReceiptObj?.patient_information?.first_name || ''} to ${
            newValue?.first_name || ''
          }.`,
        })
      );
    }
    handleChangeToDraftStatus();
    handleCalc(newValue, watch('customer_id'));
  };

  const handleCustomers = (newValue) => {
    handleChangeToDraftStatus();

    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `customer_Name_id`,
          newLog: `Customer changed from ${singleReceiptObj?.customer_information?.name || ''} to ${
            newValue?.name || ''
          }.`,
        })
      );
    }
    handleCalc(watch('patient_id'), newValue);
  };

  const handleReceiptAmount = (newValue) => {
    var x = 0;

    // console.log(newValue, pendingTotal, watch('use_credit'), parseFloat(watch('use_credit')));

    var y = pendingTotal - parseFloat(watch('use_credit'));
    if (newValue >= 0 && newValue < y) {
      x = newValue >= 0 ? newValue : 0;
    } else {
      x = y >= 0 ? y : 0;
    }
    setValue('receipt_amount', newValue);
    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `receipt_Name_id`,
          newLog: `Receipt Amount changed from ${singleReceiptObj?.receipt_amount || ''} to ${newValue || ''}`,
        })
      );
    }
    if (watch('payment_method') === 'Split Payment') {
      setValue('payment_method', '');
      setValue('sp_1', '');
      setValue('sp_1_amt', '');
      setValue('sp_2', '');
      setValue('sp_2_amt', '');
    }
    handleChangeToDraftStatus();

    dispatch(
      handleReceiptCalculations({
        check: 'paidamount',
        paidAmount: newValue,
        creditAmount: watch('use_credit'),
      })
    );
  };

  const handleUseCredit = (newValue) => {
    var x = 0;
    var y = pendingTotal - parseFloat(watch('receipt_amount'));
    if (newValue >= 0 && newValue < y) {
      x = newValue >= 0 ? newValue : 0;
    } else {
      x = y >= 0 ? y : 0;
    }

    setValue('use_credit', x);
    handleChangeToDraftStatus();
    dispatch(
      handleReceiptCalculations({
        check: 'paidamount',
        paidAmount: watch('receipt_amount'),
        creditAmount: x,
      })
    );
  };

  const handleCheckBoxStatus = (newValue, index) => {
    dispatch(
      handleReceiptCalculations({
        check: 'checked',
        index,
        value: newValue,
      })
    );
    dispatch(
      handleReceiptCalculations({
        check: 'pending',
      })
    );
    dispatch(
      handleReceiptCalculations({
        check: 'checkedLength',
      })
    );
    dispatch(
      handleReceiptCalculations({
        check: 'paidamount',
        paidAmount: watch('receipt_amount'),
        creditAmount: watch('use_credit'),
      })
    );

    if (watch('payment_method') === 'Split Payment') {
      setValue('payment_method', '');
      setValue('sp_1', '');
      setValue('sp_1_amt', '');
      setValue('sp_2', '');
      setValue('sp_2_amt', '');
    }
    handleChangeToDraftStatus();

    if (!newValue) {
      setSelectAll(false);
    } else {
      if (pendingInvoiceList?.length === 1) {
        setSelectAll(true);
      } else {
        const isTrue = pendingInvoiceList?.some((item) => item?.checkbox_status);
        if (isTrue) {
          setSelectAll(true);
        } else {
          setValue('receipt_amount', 0);
          setSelectAll(false);
        }
      }
    }
  };

  const handleAddUpdateReceipt = (data) => {
    var newArr = [];
    var activity_log = [];

    invActivityLogArr?.map((item) => {
      activity_log.push(item?.newLog);
    });

    pendingInvoiceList?.map((item) => {
      if (item?.checkbox_status && (item?.paid_amount > 0 || item?.advance_amount > 0)) {
        newArr.push({
          cash_invoice_id: item?.cash_invoice_id,
          brach_invoice_id: item?.brach_invoice_id,
          advance_amount: item?.advance_amount,
          paid_amount: item?.paid_amount,
          patient_id: item?.patient_id,
          appointment_id: item?.appointment_id,
          insurance_credit_id: item?.coinsurance_by_id,
        });
      }
    });
    var totalAmt = Number(watch('receipt_amount')) + Number(watch('use_credit'));
    // console.log(totalAmt, isLoop);

    const body = {
      id,
      obj: {
        create_advance_receipt: false,
        patient_id: watch('patient_id')?.id || '',
        receipt_amount: watch('receipt_amount'),
        advance_amount: watch('use_credit'),
        payment_method: watch('payment_method'),
        payment_transaction_id: watch('payment_transaction_id') || '',
        split_payment_method_one: watch('sp_1') || '',
        split_payment_method_one_amount: watch('sp_1_amt') || '',
        split_payment_method_two: watch('sp_2') || '',
        split_payment_method_two_amount: watch('sp_2_amt') || '',
        staff_id: watch('staff_id') || '',
        receipt_invoice: newArr,
        advance_service: singlePackageServicesList || [],
        receipt_date: getDateFormate(new Date(watch('posting_date'))) || '',
        receipt_time: watch('posting_time') || '',
        customer_id: watch('customer_id')?.id || '',

        bill_type: watch('patient_id')?.bill_type || '',
        comment: watch('receiptComment') || '',
        activity_log: activity_log,
        allocated_amount: '',
        unallocated_amount: totalAmt > isLoop ? totalAmt - isLoop : 0,
      },
    };

    if (totalAmt <= 0) toast.warn('Please add some amount from use credit or receipt amount.');
    else if (pendingInvoiceCheckedLength?.length === 0) toast.warn('Please select at least one service.');
    // else if (totalAmt > isLoop) toast.warn('Please adjust your receipt amount.');
    else if (!watch('payment_method') && Number(watch('receipt_amount')) !== 0) toast.warn('Select payment method.');
    else if (
      watch('payment_method') !== 'Cash' &&
      !watch('payment_transaction_id') &&
      Number(watch('receipt_amount')) !== 0
    )
      toast.warn('Please add payment reference.');
    else if (id) {
      dispatch(ReceiptDraft(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) handleReset();
        });
    } else {
      dispatch(CreateDraftReceipt(body.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) handleReset();
        });
    }
  };

  const handleReceiptApprove = () => {
    const body = {
      approveIds: [
        {
          receipt_id: id,
          create_advance_receipt: false,
        },
      ],
    };
    dispatch(ReceiptApprove(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) handleReset();
      });
  };

  const handleReset = () => {
    dispatch(
      handleReceiptCalculations({
        check: 'pending',
      })
    );
    setValue('receipt_amount', 0);
    dispatch(
      handleReceiptCalculations({
        check: 'emptyTable',
      })
    );
    dispatch(
      handleInvActivityLogs({
        check: 'stash',
      })
    );
    navigate('/billings/3');
    reset();
  };

  const handleCheckBoxAll = (newValue) => {
    setSelectAll(newValue);
    if (!newValue) {
      setValue('receipt_amount', 0);
    }
    dispatch(
      handleAllCheckBox({
        value: newValue,
      })
    );
    dispatch(
      handleReceiptCalculations({
        check: 'pending',
      })
    );
    dispatch(
      handleReceiptCalculations({
        check: 'checkedLength',
      })
    );
    handleChangeToDraftStatus();
    dispatch(
      handleReceiptCalculations({
        check: 'paidamount',
        paidAmount: watch('receipt_amount'),
        creditAmount: watch('use_credit'),
      })
    );
  };

  const handlePaymentType = (newValue) => {
    handleChangeToDraftStatus();
    if (id) {
      dispatch(
        handleInvActivityLogs({
          check: 'addUpdate',
          id: `payment_method_Name_id`,
          newLog: `Payment Method changed from ${singleReceiptObj?.payment_method || ''} to ${newValue || ''}`,
        })
      );
    }
    if (newValue === 'Cash') setValue('payment_transaction_id', '');
    if (newValue === 'Split Payment') setShowSplitModal(true);
  };

  const handleTablePaidAmount = (e, index, item) => {
    const val = parseFloat(e.target.value) || 0;
    const pendingAmt = parseFloat(item?.pending_amount);
    const receiptAmt = parseFloat(watch('receipt_amount'));
    const advanceAmt = parseFloat(watch('use_credit'));

    if (val <= pendingAmt) {
      dispatch(
        handleReceiptCalculations({
          check: 'tablePaidAmt',
          index,
          value: val,
        })
      );
      var allocatedSum = 0;
      pendingInvoiceList?.forEach((i, index1) => {
        var amt = index === index1 ? val : parseFloat(i?.total_paid_amount);
        allocatedSum = allocatedSum + amt;
      });
      if (allocatedSum > receiptAmt) {
        if (advanceAmt > 0 && allocatedSum > advanceAmt) {
          if (allocatedSum - advanceAmt < advanceAmt) {
            setValue('use_credit', getFixedAmount(advanceAmt - (allocatedSum - advanceAmt)));
          } else {
            setValue('receipt_amount', getFixedAmount(allocatedSum - advanceAmt));
          }
        } else {
          setValue('receipt_amount', getFixedAmount(allocatedSum));
        }
      }
    } else {
      toast.warn('please add less than Outstanding Amount.');
    }
  };

  const selectAllCheckBox = (
    <Box
      sx={{
        textAlign: 'center',
      }}
    >
      <MuiCheckBox disabled={viewOnly} value={selectAll} changehandler={(newValue) => handleCheckBoxAll(newValue)} />
    </Box>
  );

  const receiptsHeadTitle = [
    selectAllCheckBox,
    'Invoice No.',
    'Patient',
    'Business Unit',
    'Doctor',
    'Grand Amount',
    'Outstanding Amount',
    // 'Draft Amount',
    'Allocated Amount',
  ];

  return (
    <>
      <Grid
        container
        spacing={2}
        component="form"
        noValidate
        onSubmit={handleSubmit((data) => handleAddUpdateReceipt(data))}
      >
        <Grid item xs={12} md={7}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                ref={patientRef}
                name="patient_id"
                disabled={viewOnly}
                label={t('patient_name')}
                isOptionEqualToValue={(option, value) => option?.id === value?.id}
                placeholder="Search patient by name/ MRN/ Phone/ ID"
                list={searchPatientList || []}
                getOptionLabel={(option) => option?.name || ''}
                onInputChange={(newValue) => {
                  patientRef.current = newValue;
                }}
                changehandler={(newValue) => handlePatient(newValue)}
                handleKeyDown={(e) => handlePatientSearch(e)}
                endIcon={loading && <CircularProgress color="inherit" size={20} />}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiAutoComplete
                name="customer_id"
                label={t('Customers')}
                disabled={viewOnly}
                placeholder="Select Customer"
                list={receiptCustomersList}
                getOptionLabel={(option) => option?.name || ''}
                changehandler={(newValue) => handleCustomers(newValue)}
                onOpen={() => {
                  if (receiptCustomersList?.length === 0) {
                    dispatch(ReceiptCustomers());
                  }
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>

            <PermissionsGate access={billing_date_time_payment?.add}>
              <Grid item xs={12}>
                <MuiCheckBox
                  name="show_time_date"
                  disabled={viewOnly}
                  label="Edit date and time?"
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              </Grid>
            </PermissionsGate>

            <Grid item xs={12} md={6}>
              <MuiDatePicker
                name="posting_date"
                label={t('Date')}
                readOnly={!watch('show_time_date') || viewOnly}
                inputFormat="dd-MM-yyyy"
                handleChange={() => {
                  if (id) {
                    dispatch(
                      handleInvActivityLogs({
                        check: 'addUpdate',
                        id: `date_Name_id`,
                        newLog: `Created Date changed from ${
                          singleReceiptObj?.create_date ? getDateFormate(new Date(singleReceiptObj?.create_date)) : ''
                        } to ${getDateFormate(newValue) || ''}`,
                      })
                    );
                  }
                  handleChangeToDraftStatus();
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="posting_time"
                label={t('Time')}
                type="time"
                disabled={!watch('show_time_date') || viewOnly}
                required={false}
                changehandler={() => {
                  if (id) {
                    dispatch(
                      handleInvActivityLogs({
                        check: 'addUpdate',
                        id: `time_Name_id`,
                        newLog: `Created Time changed from ${singleReceiptObj?.receipt_time || ''} to ${
                          newValue || ''
                        }`,
                      })
                    );
                  }
                  handleChangeToDraftStatus();
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="receipt_amount"
                label={t('Amount')}
                type="number"
                disabled={pendingInvoiceCheckedLength?.length === 0 || viewOnly}
                required={false}
                changehandler={(newValue) => handleReceiptAmount(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="use_credit"
                label={t('Use Credit')}
                type="number"
                disabled={true}
                // disabled={(watch('patient_id')?.advance_balance <= 0 && watch('patient_id')?.id) || viewOnly}
                required={false}
                changehandler={(newValue) => handleUseCredit(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiSelect
                name="payment_method"
                label={t('Payment Method')}
                disabled={
                  (pendingInvoiceCheckedLength?.length === 0 &&
                    (!watch('patient_id')?.id || !watch('customer_id')?.id)) ||
                  viewOnly
                }
                isRequired={false}
                changeHandler={(newValue) => handlePaymentType(newValue)}
                control={control}
                rules={{
                  required: false,
                }}
              >
                <MenuItem value="">Choose</MenuItem>
                {paymentMethodsList?.map((item) => (
                  <MenuItem value={item} onClick={(e) => handlePaymentType(e.target.innerText)}>
                    {t(item)}
                  </MenuItem>
                ))}
              </MuiSelect>
            </Grid>
            <Grid item xs={12} md={6}>
              <MuiTextField
                name="payment_transaction_id"
                label={t('Reference Id')}
                disabled={viewOnly}
                required={false}
                changehandler={(newValue) => {
                  if (id) {
                    dispatch(
                      handleInvActivityLogs({
                        check: 'addUpdate',
                        id: `payment_transaction_Name_id`,
                        newLog: `Reference ID changed from ${singleReceiptObj?.payment_transaction_id || ''} to ${
                          newValue || ''
                        }`,
                      })
                    );
                  }
                  if (watch('payment_method') !== 'Cash') {
                    setValue('payment_transaction_id', newValue?.trim());
                  } else {
                    setValue('payment_transaction_id', '');
                  }
                  handleChangeToDraftStatus();
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid>
          </Grid>
        </Grid>
        <Grid item xs={12} md={5}>
          <PatientViewOnReceipt viewObj={watch('patient_id')} selectedCustomer={watch('customer_id')} />
        </Grid>
        {/* {console.log(pendingInvoiceList)} */}
        <Grid item xs={12}>
          {pendingInvoiceList?.length !== 0 ? (
            <MuiTable headlist={receiptsHeadTitle}>
              {pendingInvoiceList?.map((item, index) => {
                var buInfo = JSON.parse(item?.invoice_log_information?.business_unit_info);
                return (
                  <TableRow key={item?.id}>
                    <TableCell align="center">
                      <MuiCheckBox
                        value={item?.checkbox_status}
                        disabled={viewOnly}
                        changehandler={(newValue) => handleCheckBoxStatus(newValue, index)}
                      />
                    </TableCell>
                    <TableCell>{item?.invoice_number}</TableCell>
                    <TableCell>{`${item?.patient_information?.patient_mrn} - ${item?.patient_information?.first_name} ${item?.patient_information?.family_name}`}</TableCell>
                    <TableCell>{buInfo?.name}</TableCell>
                    <TableCell>{item?.invoice_log_information?.practitioner_info}</TableCell>
                    <TableCell>{item?.net_amount}</TableCell>
                    <TableCell>{item?.pending_amount}</TableCell>
                    {/* <TableCell>{item?.draft_amount}</TableCell> */}
                    {/* <TableCell>{getFixedAmount(item?.total_paid_amount)}</TableCell> */}
                    <TableCell>
                      <TableTextField
                        size="small"
                        type="number"
                        value={item?.total_paid_amount}
                        onChange={(e) => handleTablePaidAmount(e, index, item)}
                      />
                    </TableCell>
                  </TableRow>
                );
              })}
            </MuiTable>
          ) : (
            <NoData value={t('invoices')} />
          )}
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!receiptStatus && billing_approve_payment?.add && id ? (
              <MuiSubmitBtn
                type="button"
                variant="contained"
                width="9rem"
                disabled={
                  pendingInvoiceCheckedLength?.length === 0 && (!watch('patient_id')?.id || !watch('customer_id')?.id)
                }
                text="Save as approve"
                onClick={() => handleReceiptApprove()}
              />
            ) : (
              (receiptStatus || billing_draft_payment?.add) && (
                <MuiSubmitBtn
                  type="submit"
                  variant="contained"
                  width="9rem"
                  disabled={
                    pendingInvoiceCheckedLength?.length === 0 && (!watch('patient_id')?.id || !watch('customer_id')?.id)
                  }
                  text="save as draft"
                />
              )
            )}
            {/* <MuiSubmitBtn type="button" text="Cancel" onClick={() => navigate('/billings/3')} /> */}
          </Grid>
        )}

        <Grid item xs={12}>
          <Accordion>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <Typography>Comments & Logs</Typography>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="receiptComment"
                label={t('Comment')}
                disabled={viewOnly}
                rows={3}
                multiline={true}
                changehandler={(newValue) => {
                  handleChangeToDraftStatus();
                  setValue('receiptComment', newValue);
                }}
              />
              <ReceiptActivityLogs />
            </AccordionDetails>
          </Accordion>
        </Grid>
      </Grid>
      {showSplitModal && (
        <SplitPaymentModal
          rValue={parseFloat(watch('receipt_amount'))}
          showValue={watch}
          changMethod={setValue}
          open={showSplitModal}
          close={() => setShowSplitModal(false)}
        />
      )}
    </>
  );
};

export default AddUpdateSimpleReceipt;
