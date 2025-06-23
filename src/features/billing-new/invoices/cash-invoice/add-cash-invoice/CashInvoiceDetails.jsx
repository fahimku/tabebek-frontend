import { Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import AddCashInvoiceAssignedItemTable from './AddCashInvoiceAssignedItemTable';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddCashInvoiceFooter from './AddCashInvoiceFooter';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { currentTime, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import CashInvoiceAccountDimentions from '../CashInvoiceAccountDimentions';
import CashInvoiceActivityLogs from '../CashInvoiceActivityLogs';
import {
  AppearDraftInv,
  ApproveDraftCashInvoice,
  CreateCashInvoice,
  GetCIAdvancePayments,
  GetInvBranchWarehouse,
  GetServiceOrderInvData,
  InvDeliveryNotesItems,
  UpdateDraftCashInvoice,
  ViewInvoice,
} from '../config/CashInvoiceApi';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import CashInvoicePatient from './CashInvoicePatient';
import CashInvoiceCustomer from './CashInvoiceCustomer';
import {
  emptyInvLogs,
  handleCIAdvance,
  handleCashInvoiceStatus,
  handleInvGE,
  handleInvPkgServices,
  setInvCustomers,
  setInvLoading,
} from '../config/CashInvoiceSlice';
import CashInvoiceAdvancePayment from './CashInvoiceAdvancePayment';
import { toast } from 'react-toastify';
import { InvoiceDateTime } from '../../config/InvoiceApi';
import { handlePaymentGE, handleSplitPaymentMode } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import moment from 'moment';
import { LoadingButton } from '@mui/lab';
import { t } from 'i18next';
import InvCreditFooter from './InvCreditFooter';
import InsuranceInvFooter from './InsuranceInvFooter';
import InvInfoModal from 'src/features/billing-new/components/InvInfoModal';
import QtyCheckModal from 'src/features/billing-new/components/QtyCheckModal';
import { v4 as uuidv4 } from 'uuid';
import InvoiceGeneralEntryCollapse from '../invoice-general-entry/InvoiceGeneralEntryCollapse';
import PaymentGeneralEntryCollapse from 'src/features/billing-new/payments/components/payment-general-entry/PaymentGeneralEntryCollapse';
import { GetpaymentAccs } from 'src/features/billing-new/payments/config/BillsPaymentApi';
import { prepareDataWithGroupTitlesAndSummary } from 'src/features/billing-new/payments/service-order-payment';
import TermsAndConditionsDropdown from 'src/components/ui/TermsAndConditionsDropdown';

const CashInvoiceDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, reset, setValue, watch } = useForm({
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
      term_conditions: '',
      cost_center_id: '',
      default_warehouse_id: '',
      receipt_amount: 0,
      advance_amount: 0,
    },
  });
  const { splitPaymentJson, paymentAccLsit, paymentGEList } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const {
    cashInvoiceStatus,
    ciAdvancePaymentsList,
    SOInvData,
    selectedInvServices,
    isInvLoading,
    invFooterObj,
    invLedger,
  } = useSelector((state) => state.CashInvoiceSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList[0];

  const [infoData, setInfoData] = useState({
    ins: '',
    policy: '',
    class: '',
  });
  const [isConfirm, setIsConfirm] = useState({
    status: false,
    type: 2,
  });
  const [openQtyBox, setOpenQtyBox] = useState(false);
  const [qtyBoxData, setQtyBoxData] = useState([]);

  const processLedgerEntries = (lgArr) => {
    const ledgerEntries = [];
    var totalDebit = 0;
    var totalCredit = 0;

    // Process ledger entries
    dispatch(GetpaymentAccs())
      .unwrap()
      .then(({ data: accountData }) => {
        if (accountData?.success) {
          lgArr?.map((entry, index) => {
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
          if (totalDebit > 0 || totalCredit > 0) {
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
          }
          dispatch(handlePaymentGE({ check: 'list', listArr: ledgerEntries }));
        }
      });
  };

  const handleInvFromServiceOrder = () => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    dispatch(handlePaymentGE({ check: 'list', listArr: [] }));
    reset();
    dispatch(handleCashInvoiceStatus(true));
    dispatch(
      GetServiceOrderInvData({
        id: state?.soId,
        secType: state?.inv_section,
      })
    )
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const pInfo = newObj?.patient_information;
          var pName = `${pInfo?.patient_mrn || ''} ${
            pInfo?.first_name || ''
          } ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`;
          // var aprlDate = newObj?.approval_information[0]?.approval_date;
          setValue('patient_id', pName);
          setValue('bill_type', newObj?.bill_type);
          // if (aprlDate) setValue('invoice_date', aprlDate);
          setValue('patient_gender', pInfo?.gender);
          setValue('patient_IqamaID', pInfo?.iqama_id_no);
          setValue('patient_advance_amount', pInfo?.advance_amount);
          setValue('due_amount', pInfo?.due_amount);
          setValue('patient_country', pInfo?.country_information?.name);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', newObj?.business_unit_information || '');
          if (newObj?.business_unit_information?.id) {
            dispatch(GetInvBranchWarehouse(newObj?.business_unit_information?.id));
          }

          const soArr = newObj?.services?.map((i) => i?.service_order_id);
          var isCashType = newObj?.services?.find((i) => i?.bill_type === 'Cash');

          if (newObj?.bill_type === 'Cash') {
            setValue('customer_id', newObj?.cusotmers && newObj?.cusotmers[0]);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                billType: 'Cash',
                billType: newObj?.bill_type,
                type: pInfo?.id_type,
              })
            );
          } else if (newObj?.bill_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === newObj?.bill_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                billType: 'Credit',
                type: pInfo?.id_type,
                co_ins_max: newObj?.credit_customer_information?.maximum_payable,
                co_ins_patient_share: newObj?.credit_customer_information?.patient_share,
              })
            );
          } else if (newObj?.bill_type === 'Insurance') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === newObj?.bill_type);
            setValue('customer_id', customerObj);
            var coInsMax =
              Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax || 0,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }

          if (isCashType) {
            dispatch(setInvCustomers(newObj?.cusotmers));
          } else {
            dispatch(setInvCustomers(newObj?.cusotmers?.filter((i) => i?.bill_type !== 'Cash')));
          }

          dispatch(
            GetCIAdvancePayments({
              patient_id: newObj?.patient_id,
              service_order_id: soArr,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                var newArr = [];
                const { footerObj } = cashItemsCalculation(newObj?.services, pInfo?.id_type);
                var netAmt = parseFloat(footerObj?.net_amount) || 0;
                data?.data?.map((item) => {
                  const indx = soArr?.findIndex((i) => i === item?.service_order_id);
                  if (indx > -1) {
                    Object.freeze(item);
                    var newValue = { ...item };
                    var pendingAmt = parseFloat(newValue?.unallocated_amount || 0);
                    if (netAmt >= pendingAmt) {
                      newValue.allocate_amount = pendingAmt;
                      netAmt = netAmt - pendingAmt;
                    } else {
                      newValue.allocate_amount = netAmt;
                      netAmt = 0;
                    }
                    newArr.push(newValue);
                  } else {
                    newArr.push(item);
                  }
                });

                dispatch(
                  handleCIAdvance({
                    check: 'list',
                    newList: newArr,
                  })
                );
              }
            });
        }
      });
  };

  const handleInvFromAppt = (apptId, pId) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    reset();
    dispatch(handleCashInvoiceStatus(true));
    const body = {
      patient_id: pId,
      appointment_id: apptId,
      business_unit_id: logedInBUObj?.id,
    };
    dispatch(InvDeliveryNotesItems(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const pInfo = newObj?.patient_information;
          var pName = `${pInfo?.patient_mrn || ''} ${
            pInfo?.first_name || ''
          } ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`;
          setValue('patient_id', pName);
          setValue('bill_type', newObj?.bill_type || newObj?.actual_type);
          setValue('patient_gender', pInfo?.gender);
          setValue('patient_IqamaID', pInfo?.iqama_id_no);
          setValue('patient_advance_amount', pInfo?.advance_amount);
          setValue('due_amount', pInfo?.due_amount);
          setValue('patient_country', pInfo?.country_information?.name);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', newObj?.business_unit_information || '');

          const soArr = newObj?.services?.map((i) => i?.service_order_id);
          var isCashType = newObj?.services?.find((i) => i?.bill_type === 'Cash');

          if (pInfo?.bill_type === 'Cash') {
            setValue('customer_id', newObj?.cusotmers[0]);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                billType: 'Cash',
                type: pInfo?.id_type,
                billType: pInfo?.bill_type,
              })
            );
          } else if (pInfo?.bill_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === pInfo?.bill_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Credit',
                co_ins_max: newObj?.credit_customer_information?.maximum_payable,
                co_ins_patient_share: newObj?.credit_customer_information?.patient_share,
              })
            );
          } else if (pInfo?.bill_type === 'Insurance') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === pInfo?.bill_type);
            setValue('customer_id', customerObj);
            var coInsMax =
              Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax || 0,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }

          if (isCashType) {
            dispatch(setInvCustomers(newObj?.cusotmers));
          } else {
            dispatch(setInvCustomers(newObj?.cusotmers?.filter((i) => i?.bill_type !== 'Cash')));
          }

          dispatch(
            GetCIAdvancePayments({
              patient_id: pInfo?.id || '',
              service_order_id: soArr,
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                var newArr = [];
                const { footerObj } = cashItemsCalculation(newObj?.services, pInfo?.id_type); //ACC. TO BILL_TYPE
                var netAmt = parseFloat(footerObj?.net_amount) || 0;
                data?.data?.map((item) => {
                  const indx = soArr?.findIndex((i) => i === item?.service_order_id);
                  if (indx > -1) {
                    Object.freeze(item);
                    var newValue = { ...item };
                    var pendingAmt = parseFloat(newValue?.unallocated_amount || 0);
                    if (netAmt >= pendingAmt) {
                      newValue.allocate_amount = pendingAmt;
                      netAmt = netAmt - pendingAmt;
                    } else {
                      newValue.allocate_amount = netAmt;
                      netAmt = 0;
                    }
                    newArr.push(newValue);
                  } else {
                    newArr.push(item);
                  }
                });

                dispatch(
                  handleCIAdvance({
                    check: 'list',
                    newList: newArr,
                  })
                );
              }
            });
        }
      });
  };

  const GetSingleDrftInv = (id) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    reset();
    dispatch(AppearDraftInv(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const pInfo = newObj?.patient_information;
          var pName = `${pInfo?.patient_mrn || ''} ${
            pInfo?.first_name || ''
          } ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`;
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          setValue('patient_id', pName);
          setValue('bill_type', pInfo?.bill_type);
          setValue('patient_gender', pInfo?.gender);
          setValue('patient_IqamaID', pInfo?.iqama_id_no);
          setValue('patient_advance_amount', pInfo?.advance_amount);
          setValue('due_amount', pInfo?.due_amount);
          setValue('patient_country', pInfo?.country_information?.name);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', newObj?.business_unit_information || '');

          var geList = [];
          newObj?.general_ledger?.ledger?.forEach((pItem) => {
            var newObj = {
              ...pItem,
              account_id: pItem?.account_information || null,
            };
            geList.push(newObj);
          });
          dispatch(
            handleInvGE({
              check: 'list',
              newValue: geList,
            })
          );

          if (newObj?.business_unit_information?.id) {
            dispatch(GetInvBranchWarehouse(newObj?.business_unit_information?.id));
          }

          const soArr = newObj?.services?.map((i) => i?.service_order_id);
          var isCashType = newObj?.services?.find((i) => i?.bill_type === 'Cash');
          var customerNewArr = newObj?.cusotmers?.map((i) => {
            return {
              ...i,
              bill_type: i?.actual_type,
            };
          });

          if (newObj?.actual_type === 'Cash') {
            setValue('customer_id', customerNewArr[0]);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                billType: 'Cash',
                type: pInfo?.id_type,
                id,
              })
            );
          } else if (newObj?.actual_type === 'Credit') {
            var customerObj = customerNewArr?.find((i) => i?.bill_type === newObj?.actual_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Credit',
                co_ins_max: newObj?.credit_customer_information?.maximum_payable,
                co_ins_patient_share: newObj?.credit_customer_information?.patient_share,
                id,
              })
            );
          } else if (newObj?.actual_type === 'Insurance') {
            var customerObj = customerNewArr?.find((i) => i?.bill_type === newObj?.actual_type);
            setValue('customer_id', customerObj);
            var coInsMax =
              Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
            dispatch(
              handleInvPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
                id,
              })
            );
          }

          if (isCashType) {
            dispatch(setInvCustomers(customerNewArr));
          } else {
            dispatch(setInvCustomers(customerNewArr?.filter((i) => i?.bill_type !== 'Cash')));
          }

          var pArr = [];
          newObj?.payment_method?.map((i) => {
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
          processLedgerEntries(newObj?.payment_general_ledger?.ledger);

          // for loading advance payments
          dispatch(
            GetCIAdvancePayments({
              patient_id: newObj?.patient_id || '',
              invoice_id: id || '',
              service_order_id: soArr || '',
            })
          )
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                var newArr = [];
                data?.data?.map((i) => {
                  const fItem = newObj?.advance_use?.find((j) => j?.from_id == i?.id && j?.from_section == i?.section);
                  if (fItem) {
                    newArr.push({
                      ...i,
                      settle_id: fItem?.settle_id,
                      allocate_amount: fItem?.amount,
                    });
                  } else {
                    newArr.push(i);
                  }
                });

                dispatch(
                  handleCIAdvance({
                    check: 'list',
                    newList: newArr,
                  })
                );
              }
              if (state?.isAmend) dispatch(emptyInvLogs());
              dispatch(setInvLoading(false));
              if (approve_invoice?.add && !state?.isAmend) {
                dispatch(handleCashInvoiceStatus(false));
              } else {
                dispatch(handleCashInvoiceStatus(true));
              }
            });
        } else {
          dispatch(setInvLoading(false));
        }
      });
  };

  const GetViewInv = (id) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    reset();
    dispatch(ViewInvoice(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const buInfo = JSON.parse(newObj?.invoice_information?.business_unit_info || null);
          const pInfo = newObj?.patient_information;
          var pName = `${pInfo?.patient_mrn || ''} ${
            pInfo?.first_name || ''
          } ${pInfo?.middle_name || ''} ${pInfo?.family_name || ''}`;
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          const invType = newObj?.actual_type || '';
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          setValue('patient_id', pName);
          setValue('bill_type', newObj?.bill_type || newObj?.actual_type);
          setValue('patient_gender', pInfo?.gender);
          setValue('patient_IqamaID', pInfo?.iqama_id_no);
          setValue('patient_advance_amount', pInfo?.advance_amount);
          setValue('due_amount', pInfo?.due_amount);
          setValue('patient_country', pInfo?.country_information?.name);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('advance_amount', newObj?.cash_invoice_information?.credit_applied || 0);
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', buInfo || '');

          var pArr = [];
          newObj?.payment_method?.map((i) => {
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

          var customerNewArr = newObj?.cusotmers?.map((i) => ({
            ...i,
            bill_type: i?.actual_type,
          }));
          var fObj = {
            gross_amount: newObj?.gross_amount,
            discount_amount: newObj?.discount_amount,
            before_vat: newObj?.net_before_vat,
            vat: newObj?.tax,
            // cash_invoice_information
            citizen_vat_exemption: newObj?.cash_invoice_information?.citizen_vat_exemption,
            net_amount: newObj?.cash_invoice_information?.net_amount,
            co_insurance_with_vat: newObj?.cash_invoice_information?.net_amount,
            co_insurance: newObj?.cash_invoice_information?.co_insurance,
            vat_on_co_insurance: newObj?.cash_invoice_information?.vat_on_co_insurance,
            // credit invoice info
            insurance_credit_receivable: 0,
            vat_on_insurance_credit_receivable: 0,
            citizen_vat_exemption_insurance_credit_receivable: 0,
            net_insurance_credit_receivable: 0,
          };

          if (invType === 'Cash') {
            setValue('customer_id', customerNewArr[0]);
          } else if (invType === 'Credit') {
            var customerObj = customerNewArr?.find((i) => i?.bill_type === 'Credit');
            setValue('customer_id', customerObj);
            fObj = {
              ...fObj,
              insurance_credit_receivable: newObj?.credit_invoice_information?.credit_receivable || 0,
              vat_on_insurance_credit_receivable: newObj?.credit_invoice_information?.vat_on_credit_receivable || 0,
              citizen_vat_exemption_insurance_credit_receivable:
                newObj?.credit_invoice_information?.vat_exemption_credit_receivable,
              net_insurance_credit_receivable: newObj?.credit_invoice_information?.net_credit_receivable || 0,
            };
          } else if (invType === 'Insurance') {
            var customerObj = customerNewArr?.find((i) => i?.bill_type === 'Insurance');
            setValue('customer_id', customerObj);
            fObj = {
              ...fObj,
              insurance_credit_receivable: newObj?.performa_invoice_information?.insurance_receivable || 0,
              vat_on_insurance_credit_receivable:
                newObj?.performa_invoice_information?.vat_on_insurance_receivable || 0,
              net_insurance_credit_receivable: newObj?.performa_invoice_information?.net_insurance_receivable || 0,
            };
          }

          var combineArr = [...newObj?.services, ...newObj?.products];
          var newArr = [];
          combineArr?.map((item) => {
            newArr.push({
              ...item,
              type: item?.warehouse_information?.id ? 'Product' : 'Service',
              warehouse_id: item?.warehouse_information,
              vat_exemption: item?.warehouse_information?.id ? item?.patient_vat_exempt : item?.vat_exemption,
              tax: item?.vat,
              vat: item?.vat_amount,
            });
          });
          const lgArr = prepareDataWithGroupTitlesAndSummary(newObj?.general_ledger);

          dispatch(
            handleInvPkgServices({
              check: 'list',
              newList: newArr,
              newObj: fObj,
              ledgerList: lgArr,
            })
          );
        }
      });
  };

  useEffect(() => {
    if (paymentAccLsit?.length === 0) {
      dispatch(GetpaymentAccs());
    }
    if (state?.id && !state?.isAmend) {
      GetViewInv(state?.id);
    }
    // if (state?.isAmend && state?.id) {
    //   GetSingleDrftInv(state?.id);
    // }
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.section_type === 'Calendar') {
      handleInvFromAppt(state?.appointment_id, state?.patient_id);
    } else if (state?.soId) {
      handleInvFromServiceOrder();
    } else {
      if (viewOnly) {
        GetViewInv(id);
      } else {
        GetSingleDrftInv(id);
      }
    }
  }, [state]);

  const handleSelectedInvItems = (netAmt) => {
    var soArr = [];
    var docArr = [];
    var invServiceArr = [];
    var itemArr = [];
    var WHqty = [];
    var stockLGArr = [];
    selectedInvServices?.map((i, index) => {
      var isDoc = SOInvData?.practitioners?.find((j) => j?.staff_id == i?.staff_id);
      const isDup = docArr.find((i) => i?.staff_id == isDoc?.staff_id);
      if (isDoc?.staff_id && !isDup) {
        docArr.push({
          staff_id: isDoc?.staff_id,
          specialty_id: isDoc?.specialty_id,
          sub_specialty_id: isDoc?.sub_specialty_id,
          type: isDoc?.type || '',
          amount: netAmt / SOInvData?.practitioners?.length,
        });
      }

      if (i?.service_order_id) {
        if (i?.type === 'Product') {
          var convRate = Number(i?.conversion) || 0;
          var stockQty = Number(i?.quantity) * convRate;
          var balanceValue = stockQty * Number(i?.stock_ledger_price || 0);
          if (i?.quantity > i?.warehouse_id?.product_quantity) WHqty?.push(i);
          itemArr.push({
            id: i?.product_id ? i?.id : '',
            service_order_id: i?.service_order_id,
            warehouse_id: i?.warehouse_id?.warehouse_id,
            so_product_id: i?.id,
            product_id: i?.product_id ? i?.product_id : i?.id,
            patient_referral_id: i?.patient_referral_id,
            approval_id: i?.approval_id,
            code: i?.code,
            product_sku: i?.product_sku,
            product_name: i?.product_name,
            other_name: i?.other_name,
            generic_name: i?.generic_name,
            description: i?.description,
            sfda_code: i?.sfda_code,
            valuation_method: i?.valuation_method,
            barcode: i?.barcode,
            category_id: i?.category_id,
            unit_type_id: i?.unit_type_id,
            tax_id: i?.tax_id,
            price: i?.price,
            quantity: i?.quantity,
            conversion: convRate,
            stock_quantity: stockQty,
            gross_amount: i?.gross_amount,
            discount: i?.discount,
            discount_amount: i?.discount_amount,
            discount_type: i?.discount_type || '%',
            before_vat: i?.before_vat,
            patient_share: i?.before_vat,
            patient_vat: i?.patient_vat_amount || 0,
            patient_vat_exempt: i?.vat_exemption,
            net_patient_share: i?.net_patient_share || 0,
            credit_insurance_share: i?.credit_insurance_share || 0,
            credit_insurance_vat: i?.ins_credit_vat_amount || 0,
            credit_insurance_vat_exempt: i?.ins_credit_vat_exempt || 0,
            net_credit_insurance_share: i?.net_ins_credit_share || 0,
            vat: i?.tax || i?.tax_information?.precentage,
            vat_amount: i?.vat,
            vat_exemption: i?.vat_exemption,
            ins_credit_vat_exempt: '',
            net_amount: i?.net_amount,
            staff_id: i?.staff_id,
            patient_referral: i?.patient_referral,
            approval: 'No',
            approval_status: 'Not Required',
            lab_status: 'Not Required',
            bill_type: 'Cash',
            type: 'Product',
            delivery_note_id: '',
          });
          stockLGArr.push({
            description: null,
            source_warehouse_id: null,
            target_warehouse_id: i?.warehouse_id?.warehouse_id,
            reference_id: i?.product_id ? i?.product_id : i?.id,
            reference_section: 'Product',
            unit_of_measure_id: i?.unit_type_id, // UOM
            stock_quantity: -i?.quantity, //
            conversion: convRate, //filter-product->unit_types->number
            quantity: -stockQty, // stock_quantity * conversion
            valuation_method: i?.valuation_method,
            in_qty: 0,
            out_qty: 0,
            incoming_rate: i?.stock_ledger_price,
            balance_value: balanceValue, // stock_quantity * incoming_rate
            cost_center_id: null,
          });
        } else {
          soArr.push({
            ...i,
            delivery_note_id: i?.delivery_note_id || '',
            patient_share: i?.patient_share || 0,
            patient_vat_amount: i?.patient_vat_amount || 0,
            net_patient_share: i?.net_patient_share || 0,
            credit_insurance_share: i?.credit_insurance_share || 0,
            ins_credit_vat_amount: i?.ins_credit_vat_amount || 0,
            ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
            net_ins_credit_share: i?.net_ins_credit_share || 0,
          });
        }
      } else {
        if (i?.service_type === 'Service') {
          invServiceArr.push({
            id: i?.id,
            type: i?.type,
            code: i?.code,
            invoice_item_id: i?.invoice_item_id || '',
            approval_id: i?.approval_id || '',
            nphies_code: i?.nphies_code || '',
            other_code: i?.other_code || '',
            english_description: i?.english_description,
            arabic_description: i?.arabic_description,
            classification: i?.classification_information?.name,
            sub_classification: i?.sub_classification_information?.name,
            service_type: i?.service_type,
            quantity: i?.quantity,
            price: i?.price,
            gross_amount: i?.gross_amount,
            discount: i?.discount || 0,
            discount_amount: i?.discount_amount || 0,
            before_vat: i?.before_vat,
            patient_share: i?.before_vat,
            vat: i?.vat,
            vat_exemption: i?.vat_exemption,
            net_amount: i?.net_amount,
            tax: i?.tax || 0,
            service_duration: i?.service_duration,
            no_of_session: i?.no_of_session,
            approval: 'No',
            approval_status: false,
            bulk_status: i?.bulk_status,
            allow_bulk: i?.inventory_setting_information?.bulk_status || false,
            staff_id: i?.staff_id,
            delivery_note_id: i?.delivery_note_id || '', // this will come when invoice create from appt seciton [bagicha sir]
            ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
            credit_insurance_share: i?.credit_insurance_share || 0,
            approval_information: i?.approval_information,
            patient_vat_amount: i?.patient_vat_amount || 0,
            net_patient_share: i?.net_patient_share || 0,
            ins_credit_vat_amount: i?.ins_credit_vat_amount || 0,
            net_ins_credit_share: i?.net_ins_credit_share || 0,
          });
        }
      }
    });
    return { docArr, soArr, invServiceArr, itemArr, WHqty, stockLGArr };
  };

  const handlePairTo = (netAmt) => {
    var invType = '';
    var pairTo = '';
    if (watch('customer_id')?.bill_type === 'Credit') {
      if (netAmt > 0) {
        invType = 'Cash Credit';
        pairTo = '3';
      } else if (netAmt > 0 && invFooterObj?.insurance_credit_receivable == 0) {
        invType = 'Cash';
        pairTo = '1';
      } else if (netAmt == 0 && invFooterObj?.insurance_credit_receivable > 0) {
        invType = 'Credit Performa';
        pairTo = '2';
      } else {
        invType = 'Cash Credit';
        pairTo = '3';
      }
    } else if (watch('customer_id')?.bill_type === 'Insurance') {
      if (netAmt > 0) {
        invType = 'Cash Insurance';
        pairTo = '3';
      } else if (netAmt <= 0) {
        invType = 'Insurance Performa';
        pairTo = '2';
      } else {
        invType = 'Cash Insurance';
        pairTo = '3';
      }
    } else {
      invType = 'Cash';
      pairTo = '1';
    }

    return { invType, pairTo };
  };

  // console.log({ cust: SOInvData?.cusotmers });

  const handleCreateCashInvoice = (type) => {
    var advanceAmt = getFixedAmount(watch('advance_amount')) || 0;
    var netAmt = Number(invFooterObj?.net_amount)?.toFixed(2) || 0;
    var receiptAmt = getFixedAmount(watch('receipt_amount')) || 0;
    var diffAmt = netAmt - receiptAmt;
    var totalReceived = receiptAmt + advanceAmt;
    var pendingAmt = netAmt - totalReceived;

    var expiryDate = null;
    var isDateExpired = false;
    if (watch('customer_id')?.bill_type === 'Insurance') {
      const currentDate = moment();
      if (isConfirm?.type === 2) {
        if (SOInvData?.insurance_company_id != SOInvData?.insurance_customer_information?.insurance_id) {
          expiryDate = SOInvData?.policy_information?.expiry_date;
          isDateExpired = moment(expiryDate).isBefore(currentDate);
          if (isDateExpired) return toast.warn('Policy expired.');
          setInfoData({
            ...infoData,
            ins: 'Insurance Company',
            policy: 'Policy',
            class: 'Class',
          });
          setIsConfirm({
            status: true,
            type: 1,
          });
          return;
        } else if (SOInvData?.policy_id != SOInvData?.insurance_customer_information?.policy_id) {
          expiryDate = SOInvData?.policy_information?.expiry_date;
          isDateExpired = moment(expiryDate).isBefore(currentDate);
          if (isDateExpired) return toast.warn('Policy expired.');
          setInfoData({
            ...infoData,
            policy: 'Policy',
            class: 'Class',
          });
          setIsConfirm({
            status: true,
            type: 1,
          });
          return;
        } else if (SOInvData?.class_id != SOInvData?.insurance_customer_information?.class_id) {
          setInfoData({
            ...infoData,
            class: 'Class',
          });
          setIsConfirm({
            status: true,
            type: 1,
          });
          return;
        }
      } else {
        expiryDate = SOInvData?.insurance_customer_information?.expiry_date;
        isDateExpired = moment(expiryDate).isBefore(currentDate);
        if (isDateExpired) return toast.warn('Policy expired.');
        setIsConfirm({
          status: false,
          type: 2,
        });
      }
    }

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
      return i.mode_of_payment?.mode;
    });

    if (diffAmt < advanceAmt) toast.warn('Please adjust your advance amount.');
    else if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else {
      var usedAdvance = [];
      const { docArr, soArr, invServiceArr, itemArr, WHqty, stockLGArr } = handleSelectedInvItems(netAmt);
      // console.log({ soArr, invServiceArr, itemArr });
      // return;

      if (WHqty?.length > 0) {
        setQtyBoxData(WHqty);
        setOpenQtyBox(true);
        return;
      }

      const ledgerArr = [];
      var lgArr = SOInvData?.general_ledger?.ledger;
      if (invLedger?.length > 0) {
        invLedger?.forEach((item, index) => {
          ledgerArr.push({
            ...item,
            id: id && lgArr?.length > 0 ? lgArr[index]?.id : '',
            account_id: item?.account_id?.id,
          });
        });
      }
      // console.log({ ledgerArr });
      // return;

      ciAdvancePaymentsList?.map((item) => {
        var allocateAmt = Number(item?.allocate_amount || 0);
        if (allocateAmt > 0) {
          usedAdvance.push({
            id: item?.id,
            settle_id: item?.settle_id,
            branch_receipt_id: item?.branch_receipt_id || '',
            brach_invoice_id: item?.brach_invoice_id || '',
            allocate_amount: allocateAmt,
            section: item?.section,
          });
        }
      });

      var jlArr = [];
      var cashObj = '';
      var insCreditObj = '';
      var invType = '';
      var pType = '';
      if (watch('customer_id')?.bill_type === 'Cash') {
        cashObj = watch('customer_id');
        insCreditObj = '';
        invType = 'Cash';
        pType = 'Cash';
      }
      if (watch('customer_id')?.bill_type === 'Credit') {
        cashObj = SOInvData?.cusotmers?.find((i) => i?.bill_type === 'Cash' || i?.actual_type === 'Cash') || '';
        insCreditObj = SOInvData?.credit_customer_information;
        invType = 'Cash Credit';
        pType = 'Credit';
      }
      if (watch('customer_id')?.bill_type === 'Insurance') {
        cashObj = SOInvData?.cusotmers?.find((i) => i?.bill_type === 'Cash' || i?.actual_type === 'Cash') || '';
        insCreditObj = watch('customer_id');
        invType = 'Cash Insurance';
        pType = 'Insurance';
      }

      var pShare = Number(SOInvData?.coinsurance_patient_share || 0);

      var staffSpIDs = [];
      var staffObjArr = [];
      SOInvData?.practitioners?.map((i) => {
        staffSpIDs.push(i?.specialty_id);
        staffObjArr.push({
          staff_id: i?.staff_id,
          specialty_id: i?.specialty_id,
          sub_specialty_id: i?.sub_specialty_id,
          type: i?.type || '',
          amount: netAmt / SOInvData?.practitioners?.length,
        });
      });
      if (paymentGEList?.length > 0) {
        paymentGEList?.map((i, index) => {
          if (i?.account_id?.value !== 'Total') {
            var lgArr = SOInvData?.payment_general_ledger?.ledger;
            var paryId = '';
            var partyType = '';
            var referenceSec = '';
            var referenceId = '';
            if (i?.ref_index === 9999) {
              referenceSec = '';
              referenceId = '';
              partyType = 'Customer';
              if (id) {
                paryId = watch('customer_id')?.id || watch('customer_id')?.customer_id;
              } else {
                paryId = watch('customer_id')?.id || watch('customer_id')?.customer_id;
              }
            } else {
              paryId = '';
              partyType = '';
              referenceSec = 'Mode Of Payment';
              referenceId = i?.reference_id;
            }
            jlArr.push({
              id: id && lgArr?.length > 0 ? lgArr[index]?.id : '',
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
      }
      // console.log({ jlArr });
      // return;
      const stockGLObj =
        stockLGArr?.length > 0
          ? {
              id: id && SOInvData?.stock_ledger ? SOInvData?.stock_ledger?.id : '',
              uuid: id && SOInvData?.stock_ledger ? SOInvData?.stock_ledger?.uuid : uuidv4(),
              ledger: stockLGArr,
            }
          : null;
      const generalGLObj =
        ledgerArr?.length > 0
          ? {
              id: id && SOInvData?.general_ledger ? SOInvData?.general_ledger?.id : '',
              uuid: id && SOInvData?.general_ledger ? SOInvData?.general_ledger?.uuid : uuidv4(),
              against_voucher: [],
              ledger: ledgerArr,
            }
          : null;
      const paymentGLObj =
        jlArr?.length > 0
          ? {
              id: id && SOInvData?.payment_general_ledger ? SOInvData?.payment_general_ledger?.id : '',
              uuid: id && SOInvData?.payment_general_ledger ? SOInvData?.payment_general_ledger?.uuid : uuidv4(),
              against_voucher: [],
              ledger: jlArr,
            }
          : null;

      const body = {
        id,
        obj: {
          appointment_id: '',
          patient_id: SOInvData?.patient_id || SOInvData?.patient_information?.id || '',
          staff_id: SOInvData?.staff_id || '',
          sub_specialty_id: SOInvData?.sub_specialty_id || '',
          patient_type: pType || '',
          patient_mrn: SOInvData?.patient_information?.patient_mrn || '',
          invoice_date: getDateFormate(watch('invoice_date') || getToday()),
          invoice_time: watch('invoice_time'),
          business_unit_id: watch('business_unit_id')?.id || '',
          is_so: state?.soId ? true : false,
          is_appt: false,
          service_order_services: soArr,
          invoice_service: invServiceArr,
          billing: [],
          cash_customer_id: cashObj?.customer_id || '',
          ins_credit_customer_id: insCreditObj?.customer_id || '',
          cash_invoice_id: SOInvData?.cash_invoice_information?.id,
          speciality_id: staffSpIDs?.toString() || '',
          invoice_information: {
            gross_amount: invFooterObj?.gross_amount || 0,
            discount_amount: invFooterObj?.discount_amount || 0,
            net_before_vat: invFooterObj?.before_vat || 0,
            tax: invFooterObj?.vat || 0,
            net_amount: getFixedAmount(netAmt) || 0,
            receipt_amount: receiptAmt || 0,
            pending_amount: getFixedAmount(pendingAmt) || 0,
            citizen_vat_exemption: invFooterObj?.citizen_vat_exemption || 0,
            credit_applied: advanceAmt || 0,
            credit_by_id: null,
            paid_status: '',
            credit_id: insCreditObj?.credit_id || '',
            insurance_id: SOInvData?.insurance_company_id || '',
            policy_id: SOInvData?.policy_id || '',
            class_id: SOInvData?.class_id || '',
            co_insurance: pType === 'Cash' ? invFooterObj?.before_vat || 0 : invFooterObj?.co_insurance || 0,
            vat_on_co_insurance: pType === 'Cash' ? invFooterObj?.vat || 0 : invFooterObj?.vat_on_co_insurance || 0,
            coInsurance: pShare || 0, //patient share (%) applicable
            coInsuranceMax: invFooterObj?.co_insurance || 0, //patient share (amount) applicable
            insurance_credit_receivable: invFooterObj?.insurance_credit_receivable || 0,
            vat_on_insurance_credit_receivable: invFooterObj?.vat_on_insurance_credit_receivable || 0,
            citizen_vat_exemption_insurance_credit_receivable:
              invFooterObj?.citizen_vat_exemption_insurance_credit_receivable || 0,
            net_insurance_credit_receivable: invFooterObj?.net_insurance_credit_receivable || 0,
          },
          comment: watch('comment') || '',
          term_conditions: watch('term_conditions'),
          payment_method: modeArr,
          activity_log: '',
          status: type,
          advance_use: usedAdvance,
          allow_bulk: logedInBUObj?.setting?.allow_bulk,
          type: state?.aptType || SOInvData?.type,
          practitioners: state?.section_type === 'Calendar' || id ? staffObjArr : docArr,
          section: state?.inv_section || SOInvData?.section || '',
          invoice_type: invType || '',
          origin_url: `${window.location.origin}/invoice/`,
          default_warehouse_id: watch('default_warehouse_id')?.id || '',
          service_order_product: itemArr,
          stock_ledger: stockGLObj,
          general_ledger: generalGLObj,
          payment_general_ledger: paymentGLObj,
        },
      };

      // console.log({ body, invFooterObj });

      // return;

      dispatch(setInvLoading(true));
      if (id) {
        if (type === 'Draft') {
          body.obj.appointment_id = SOInvData?.appointment_information?.id || '';
          body.obj.is_so = SOInvData?.is_so || '';
          body.obj.credit_invoice_id = SOInvData?.credit_invoice_information?.id || '';
          body.obj.performa_invoice_id = SOInvData?.performa_invoice_information?.id || '';
          body.obj.visit_id = SOInvData?.visit_information?.visit_id || '';
          // console.log({ body, invFooterObj });
          // return;
          dispatch(UpdateDraftCashInvoice(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                GetSingleDrftInv(id);
              } else {
                dispatch(setInvLoading(false));
              }
            });
        } else if (SOInvData?.cash_invoice_information?.id) {
          const { invType, pairTo } = handlePairTo(netAmt);
          var soStatus = 'Unpaid';
          if (pendingAmt <= 0) soStatus = 'Paid';
          else if (pendingAmt >= netAmt) soStatus = 'Unpaid';
          else if (pendingAmt > 0 && pendingAmt < netAmt) soStatus = 'Partially Paid';
          body.obj.appointment_id = SOInvData?.appointment_information?.id || '';
          body.obj.is_so = SOInvData?.is_so || '';
          body.obj.invoice_information.paid_status = soStatus;
          body.obj.credit_invoice_id = SOInvData?.credit_invoice_information?.id || '';
          body.obj.performa_invoice_id = SOInvData?.performa_invoice_information?.id || '';
          body.obj.invoice_type = invType;
          body.obj.pair_to = pairTo;
          body.obj.visit_id = SOInvData?.visit_information?.visit_id || '';

          // approve
          dispatch(ApproveDraftCashInvoice(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                dispatch(handlePaymentGE({ check: 'list', listArr: [] }));
                handleReset();
                navigate('/billing/invoices');
              }
              dispatch(setInvLoading(false));
            });
        }
      } else {
        body.obj.appointment_id = SOInvData?.appointment_id || '';
        // body.obj.visit_id = '';
        body.obj.visit_id = SOInvData?.visit_information?.visit_id || '';
        if (state.isAmend) body.obj.invoice_parent_id = SOInvData?.id || '';
        // console.log({ body });
        // return;
        dispatch(CreateCashInvoice(body?.obj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              GetSingleDrftInv(data?.data?.id);
              navigate(`/billing/invoices/update-invoice/${data?.data?.id}`);
            } else {
              dispatch(setInvLoading(false));
            }
          });
      }
    }
  };

  const handleApprovedSave = () => {
    dispatch(
      InvoiceDateTime({
        invoice_id: id,
        obj: {
          create_date: moment(watch('invoice_date')).format('DD-MM-YYYY'),
          create_time: watch('invoice_time'),
          comment: '',
        },
      })
    );
  };

  const handleReset = () => {
    dispatch(handleCIAdvance());
  };

  const handleAdded = (value) => {
    dispatch(handleCashInvoiceStatus(value));
  };

  const handleReceiptAmt = (newValue) => {
    if (newValue < 0) return;
    dispatch(handleCashInvoiceStatus(true));
    // inputValue={Number(getFixedAmount(row?.amount)).toString()}
    var netAmt = Number(invFooterObj?.net_amount)?.toFixed(2);
    if (Number(newValue) > Number(netAmt)) setValue('receipt_amount', netAmt);
    else setValue('receipt_amount', newValue);
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <CashInvoicePatient control={control} watch={watch} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CashInvoiceCustomer control={control} watch={watch} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12}>
            <CashInvoiceAdvancePayment />
          </Grid>
        )}
        {state?.section_type === 'Calendar' && SOInvData?.services[0]?.package_information?.code && (
          <Grid item xs={12}>
            <HeadTitle>
              {`${t('pkg')} - ${SOInvData?.services[0]?.package_information?.code || ''} [ ${
                SOInvData?.services[0]?.package_information?.english_description || ''
              } ]`}
            </HeadTitle>
          </Grid>
        )}
        <Grid item xs={12}>
          <AddCashInvoiceAssignedItemTable setValue={setValue} watch={watch} />
        </Grid>
        {watch('customer_id')?.bill_type === 'Cash' && (
          <AddCashInvoiceFooter
            control={control}
            watch={watch}
            setValue={setValue}
            handleAdded={handleAdded}
            handleReceiptAmt={handleReceiptAmt}
          />
        )}
        {watch('customer_id')?.bill_type === 'Credit' && (
          <InvCreditFooter
            control={control}
            watch={watch}
            setValue={setValue}
            handleAdded={handleAdded}
            handleReceiptAmt={handleReceiptAmt}
          />
        )}
        {watch('customer_id')?.bill_type === 'Insurance' && (
          <InsuranceInvFooter
            control={control}
            watch={watch}
            setValue={setValue}
            handleAdded={handleAdded}
            handleReceiptAmt={handleReceiptAmt}
          />
        )}

        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!cashInvoiceStatus && approve_invoice?.add ? (
              <LoadingButton
                loading={isInvLoading}
                type="button"
                disabled={selectedInvServices?.length === 0}
                width="9rem"
                variant="contained"
                onClick={() => handleCreateCashInvoice('Approved')}
              >
                {t('save_as_approve')}
              </LoadingButton>
            ) : (
              (cashInvoiceStatus || draft_invoice?.add) && (
                <LoadingButton
                  loading={isInvLoading}
                  type="button"
                  disabled={selectedInvServices?.length === 0}
                  width="9rem"
                  variant="contained"
                  onClick={() => handleCreateCashInvoice('Draft')}
                >
                  {t('save_as_draft')}
                </LoadingButton>
              )
            )}
          </Grid>
        )}

        {viewOnly && watch('show_time_date') && (
          <Grid item xs={12} align="right">
            <MuiSubmitBtn variant="contained" width="5rem" text={t('save')} onClick={() => handleApprovedSave()} />
          </Grid>
        )}
        <Grid item xs={12}>
          <InvoiceGeneralEntryCollapse />
        </Grid>
        {paymentGEList?.length > 0 && (
          <Grid item xs={12}>
            <PaymentGeneralEntryCollapse />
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
          <CashInvoiceAccountDimentions viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12}>
          <CashInvoiceActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
      {/* {show && (
        <BillingServicesPackagesModal
          open={show}
          close={() => setShow(false)}
          pType={SOInvData?.patient_type}
          isAdded={handleAdded}
        />
      )} */}
      <InvInfoModal
        open={isConfirm?.status}
        close={() =>
          setIsConfirm({
            status: false,
            type: 1,
          })
        }
        data={infoData}
        title="Below information changed in patient file:"
      />
      <QtyCheckModal
        open={openQtyBox}
        close={() => setOpenQtyBox(false)}
        data={qtyBoxData}
        title="Insufficient Stock"
      />
    </>
  );
};

export default CashInvoiceDetails;
