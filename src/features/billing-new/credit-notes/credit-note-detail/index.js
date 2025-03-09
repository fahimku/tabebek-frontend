import { Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { currentTime, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
// import {
//   AppearDraftInv,
//   ApproveDraftCashInvoice,
//   CreateCashInvoice,
//   GetServiceOrderInvData,
//   InvDeliveryNotesItems,
//   UpdateDraftCashInvoice,
//   ViewInvoice,
// } from '../config/CashInvoiceApi';
import { toast } from 'react-toastify';
import moment from 'moment';
import { LoadingButton } from '@mui/lab';
import { t } from 'i18next';
import CNCustomer from './CNCustomer';
import CNPatient from './CNPatient';
import { handleCNStatus, setCNCustomers, setCNLoading, handleCNPkgServices } from '../config/CreditNoteSlice';
import { GetCreditNoteInvData } from '../config/CreditNoteApi';
import { handleSplitPaymentMode } from '../../payments/config/BillsPaymentSlice';
import CreditNoteAssignedItemTable from './CreditNoteAssignedItemTable';
import CashCNFooter from './CashCNFooter';

const CreditNoteDetails = () => {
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
      cost_center_id: '',
      receipt_amount: 0,
      advance_amount: 0,
    },
  });
  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { cnStatus, creditNoteData, selectedCNServices, iscnLoading, invFooterObj } = useSelector(
    (state) => state.CreditNoteSlice
  );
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

  const handleInvFromServiceOrder = () => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    reset();
    dispatch(handleCNStatus(true));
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

          const soArr = newObj?.services?.map((i) => i?.service_order_id);
          var isCashType = newObj?.services?.find((i) => i?.bill_type === 'Cash');

          if (newObj?.bill_type === 'Cash') {
            setValue('customer_id', newObj?.cusotmers && newObj?.cusotmers[0]);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                billType: 'Cash',
                c_id: pInfo?.country_id,
                billType: newObj?.bill_type,
                type: pInfo?.id_type,
              })
            );
          } else if (newObj?.bill_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === newObj?.bill_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                c_id: pInfo?.country_id,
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
              handleCNPkgServices({
                check: 'calc',
                c_id: pInfo?.country_id,
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax || 0,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }

          if (isCashType) {
            dispatch(setCNCustomers(newObj?.cusotmers));
          } else {
            dispatch(setCNCustomers(newObj?.cusotmers?.filter((i) => i?.bill_type !== 'Cash')));
          }
        }
      });
  };

  const handleCNFromInv = (id) => {
    dispatch(
      handleSplitPaymentMode({
        check: 'empty',
      })
    );
    reset();
    dispatch(handleCNStatus(true));
    dispatch(GetCreditNoteInvData(id))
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

          var isCashType = newObj?.services?.find((i) => i?.bill_type === 'Cash');

          if (pInfo?.bill_type === 'Cash') {
            setValue('customer_id', newObj?.cusotmers[0]);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                billType: 'Cash',
                c_id: pInfo?.country_id,
                type: pInfo?.id_type,
                billType: pInfo?.bill_type,
              })
            );
          } else if (pInfo?.bill_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === pInfo?.bill_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                c_id: pInfo?.country_id,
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
              handleCNPkgServices({
                check: 'calc',
                c_id: pInfo?.country_id,
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax || 0,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }

          if (isCashType) {
            dispatch(setCNCustomers(newObj?.cusotmers));
          } else {
            dispatch(setCNCustomers(newObj?.cusotmers?.filter((i) => i?.bill_type !== 'Cash')));
          }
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
              handleCNPkgServices({
                check: 'calc',
                billType: 'Cash',
                c_id: pInfo?.country_id,
                type: pInfo?.id_type,
                billType: newObj?.actual_type,
              })
            );
          } else if (newObj?.actual_type === 'Credit') {
            var customerObj = customerNewArr?.find((i) => i?.bill_type === newObj?.actual_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                c_id: pInfo?.country_id,
                type: pInfo?.id_type,
                billType: 'Credit',
                co_ins_max: newObj?.credit_customer_information?.maximum_payable,
                co_ins_patient_share: newObj?.credit_customer_information?.patient_share,
              })
            );
          } else if (newObj?.actual_type === 'Insurance') {
            var customerObj = customerNewArr?.find((i) => i?.bill_type === newObj?.actual_type);
            setValue('customer_id', customerObj);
            var coInsMax =
              Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                c_id: pInfo?.country_id,
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }

          if (isCashType) {
            dispatch(setCNCustomers(customerNewArr));
          } else {
            dispatch(setCNCustomers(customerNewArr?.filter((i) => i?.bill_type !== 'Cash')));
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
        } else {
          dispatch(setCNLoading(false));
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
          const pType = pInfo?.bill_type || '';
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

          if (pType === 'Cash') {
            setValue('customer_id', customerNewArr[0]);
          } else if (pType === 'Credit') {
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
          } else if (pType === 'Insurance') {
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

          var newArr = [];
          newObj?.services?.map((item) => {
            newArr.push({
              ...item,
              tax: item?.vat,
              vat: item?.vat_amount,
            });
          });

          dispatch(
            handleCNPkgServices({
              check: 'list',
              newList: newArr,
              newObj: fObj,
            })
          );
        }
      });
  };

  useEffect(() => {
    // if (state?.id && !state?.isAmend) {
    //   GetViewInv(state?.id);
    // }
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state.invId) {
      handleCNFromInv(state.invId);
    }
    // if (state?.section_type === 'Calendar') {
    //   handleInvFromAppt(state?.appointment_id, state?.patient_id);
    // } else if (state?.soId) {
    //   handleInvFromServiceOrder();
    // } else {
    //   if (viewOnly) {
    //     GetViewInv(id);
    //   } else {
    //     GetSingleDrftInv(id);
    //   }
    // }
  }, [state]);

  const handleSelectedInvItems = (netAmt) => {
    var soArr = [];
    var docArr = [];
    var invServiceArr = [];
    selectedCNServices?.map((i) => {
      var isDoc = creditNoteData?.practitioners?.find((j) => j?.staff_id == i?.staff_id);
      const isDup = docArr.find((i) => i?.staff_id == isDoc?.staff_id);
      if (isDoc?.staff_id && !isDup) {
        docArr.push({
          staff_id: isDoc?.staff_id,
          specialty_id: isDoc?.specialty_id,
          sub_specialty_id: isDoc?.sub_specialty_id,
          type: isDoc?.type || '',
          amount: netAmt / creditNoteData?.practitioners?.length,
        });
      }

      if (i?.service_order_id) {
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
    return { docArr, soArr, invServiceArr };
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

  const handleAddUpdateCreditNote = (type) => {
    var netAmt = Number(invFooterObj?.net_amount)?.toFixed(2) || 0;
    var receiptAmt = getFixedAmount(watch('receipt_amount')) || 0;
    var totalReceived = receiptAmt;
    var pendingAmt = netAmt - totalReceived;

    var expiryDate = null;
    var isDateExpired = false;
    if (watch('customer_id')?.bill_type === 'Insurance') {
      const currentDate = moment();
      if (isConfirm?.type === 2) {
        if (creditNoteData?.insurance_company_id != creditNoteData?.insurance_customer_information?.insurance_id) {
          expiryDate = creditNoteData?.policy_information?.expiry_date;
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
        } else if (creditNoteData?.policy_id != creditNoteData?.insurance_customer_information?.policy_id) {
          expiryDate = creditNoteData?.policy_information?.expiry_date;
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
        } else if (creditNoteData?.class_id != creditNoteData?.insurance_customer_information?.class_id) {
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
        expiryDate = creditNoteData?.insurance_customer_information?.expiry_date;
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

    if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else {
      var usedAdvance = [];
      const { docArr, soArr, invServiceArr } = handleSelectedInvItems(netAmt);

      // return;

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
        cashObj = creditNoteData?.cusotmers?.find((i) => i?.bill_type === 'Cash' || i?.actual_type === 'Cash') || '';
        insCreditObj = creditNoteData?.credit_customer_information;
        invType = 'Cash Credit';
        pType = 'Credit';
      }
      if (watch('customer_id')?.bill_type === 'Insurance') {
        cashObj = creditNoteData?.cusotmers?.find((i) => i?.bill_type === 'Cash' || i?.actual_type === 'Cash') || '';
        insCreditObj = watch('customer_id');
        invType = 'Cash Insurance';
        pType = 'Insurance';
      }

      var pShare = Number(creditNoteData?.coinsurance_patient_share || 0);
      var pMaxAmt =
        Number(creditNoteData?.visit_information?.patient_max_payable || 0) -
        Number(creditNoteData?.visit_payable || 0);

      var staffSpIDs = [];
      var staffObjArr = [];
      creditNoteData?.practitioners?.map((i) => {
        staffSpIDs.push(i?.specialty_id);
        staffObjArr.push({
          staff_id: i?.staff_id,
          specialty_id: i?.specialty_id,
          sub_specialty_id: i?.sub_specialty_id,
          type: i?.type || '',
          amount: netAmt / creditNoteData?.practitioners?.length,
        });
      });

      const body = {
        id,
        obj: {
          invoice_id: creditNoteData?.cash_invoice_information?.brach_invoice_id,
          cash_invoice_id: creditNoteData?.cash_invoice_information?.brach_invoice_id,
          appointment_id: '',
          patient_id: creditNoteData?.patient_id || creditNoteData?.patient_information?.id || '',
          patient_type: pType || '',
          patient_mrn: creditNoteData?.patient_information?.patient_mrn || '',
          invoice_date: getDateFormate(watch('invoice_date') || getToday()),
          invoice_time: watch('invoice_time'),
          business_unit_id: watch('business_unit_id')?.id || '',
          is_so: state?.soId ? true : false,
          is_appt: false,
          staff_id: creditNoteData?.staff_id || '',
          sub_specialty_id: creditNoteData?.sub_specialty_id || '',
          service_order_services: [],
          invoice_service: [],
          items: [],
          billing: [],
          cash_customer_id: cashObj?.customer_id || '',
          ins_credit_customer_id: insCreditObj?.customer_id || '',
          speciality_id: staffSpIDs?.toString() || '',
          invoice_information: {
            gross_amount: invFooterObj?.gross_amount || 0,
            discount_amount: invFooterObj?.discount_amount || 0,
            net_before_vat: invFooterObj?.before_vat || 0,
            tax: invFooterObj?.vat || 0,
            net_amount: getFixedAmount(netAmt) || 0,
            receipt_amount: receiptAmt || 0,
            pending_amount: getFixedAmount(pendingAmt) || 0,
            refund_amount: 0,
            citizen_vat_exemption: invFooterObj?.citizen_vat_exemption || 0,
            credit_applied: 0,
            credit_by_id: null,
            paid_status: '',
            credit_id: insCreditObj?.credit_id || '',
            insurance_id: creditNoteData?.insurance_company_id || '',
            policy_id: creditNoteData?.policy_id || '',
            class_id: creditNoteData?.class_id || '',
            co_insurance: pType === 'Cash' ? invFooterObj?.before_vat || 0 : invFooterObj?.co_insurance || 0,
            vat_on_co_insurance: pType === 'Cash' ? invFooterObj?.vat || 0 : invFooterObj?.vat_on_co_insurance || 0,
            coInsurance: pShare || 0, //patient share (%) applicable
            coInsuranceMax: pMaxAmt || 0, //patient share (amount) applicable
            insurance_credit_receivable: invFooterObj?.insurance_credit_receivable || 0,
            vat_on_insurance_credit_receivable: invFooterObj?.vat_on_insurance_credit_receivable || 0,
            citizen_vat_exemption_insurance_credit_receivable:
              invFooterObj?.citizen_vat_exemption_insurance_credit_receivable || 0,
            net_insurance_credit_receivable: invFooterObj?.net_insurance_credit_receivable || 0,
            refund_insurance_credit_receivable: 0,
          },
          comment: watch('comment') || '',
          activity_log: '',
          status: type,
          advance_use: usedAdvance,
          allow_bulk: logedInBUObj?.setting?.allow_bulk,
          type: state?.aptType || creditNoteData?.type,
          practitioners: state?.section_type === 'Calendar' || id ? staffObjArr : docArr,
          section: state?.inv_section || creditNoteData?.section || '',
          invoice_type: invType || '',
          origin_url: `${window.location.origin}/invoice/`,
        },
      };

      // console.log({ body, invFooterObj });

      // return;

      dispatch(setCNLoading(true));
      if (id) {
        if (type === 'Draft') {
          body.obj.appointment_id = creditNoteData?.appointment_information?.id || '';
          body.obj.is_so = creditNoteData?.is_so || '';
          body.obj.credit_invoice_id = creditNoteData?.credit_invoice_information?.id || '';
          body.obj.insurance_invoice_id = creditNoteData?.performa_invoice_information?.id || '';
          body.obj.visit_id = creditNoteData?.visit_information?.visit_id || '';
          // console.log({ body, invFooterObj });
          // return;
          dispatch(UpdateDraftCashInvoice(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                GetSingleDrftInv(id);
              } else {
                dispatch(setCNLoading(false));
              }
            });
        } else if (creditNoteData?.cash_invoice_information?.id) {
          const { invType, pairTo } = handlePairTo(netAmt);
          var soStatus = 'Unpaid';
          if (pendingAmt <= 0) soStatus = 'Paid';
          else if (pendingAmt >= netAmt) soStatus = 'Unpaid';
          else if (pendingAmt > 0 && pendingAmt < netAmt) soStatus = 'Partially Paid';
          body.obj.appointment_id = creditNoteData?.appointment_information?.id || '';
          body.obj.is_so = creditNoteData?.is_so || '';
          body.obj.invoice_information.paid_status = soStatus;
          body.obj.credit_invoice_id = creditNoteData?.credit_invoice_information?.id || '';
          body.obj.insurance_invoice_id = creditNoteData?.performa_invoice_information?.id || '';
          body.obj.invoice_type = invType;
          body.obj.pair_to = pairTo;
          body.obj.visit_id = creditNoteData?.visit_information?.visit_id || '';

          // approve
          dispatch(ApproveDraftCashInvoice(body))
            .unwrap()
            .then(({ data }) => {
              if (data?.success) {
                navigate('/billing/invoices');
              }
              dispatch(setCNLoading(false));
            });
        }
      } else {
        body.obj.appointment_id = creditNoteData?.appointment_id || '';
        // body.obj.visit_id = '';
        body.obj.visit_id = creditNoteData?.visit_information?.visit_id || '';
        if (state.isAmend) body.obj.invoice_parent_id = creditNoteData?.id || '';
        // console.log({ body });
        // return;
        dispatch(CreateCashInvoice(body?.obj))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              GetSingleDrftInv(data?.data?.id);
              navigate(`/billing/invoices/update-invoice/${data?.data?.id}`);
            } else {
              dispatch(setCNLoading(false));
            }
          });
      }
    }
  };

  const handleApprovedSave = () => {
    // dispatch(
    //   InvoiceDateTime({
    //     invoice_id: id,
    //     obj: {
    //       create_date: moment(watch('invoice_date')).format('DD-MM-YYYY'),
    //       create_time: watch('invoice_time'),
    //       comment: '',
    //     },
    //   })
    // );
  };

  const handleAdded = (value) => {
    dispatch(handleCNStatus(value));
  };

  console.log(watch('customer_id'));

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <CNPatient control={control} watch={watch} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CNCustomer control={control} watch={watch} />
        </Grid>
        <Grid item xs={12}>
          <CreditNoteAssignedItemTable setValue={setValue} watch={watch} />
        </Grid>
        {watch('customer_id')?.actual_type === 'Cash' && <CashCNFooter />}
        {/* Need to ask bagicha sir about type */}
        {/* {watch('customer_id')?.bill_type === 'Credit' && (
          <InvCreditFooter
            control={control}
            watch={watch}
            setValue={setValue}
            handleAdded={handleAdded}
          />
        )}
        {watch('customer_id')?.bill_type === 'Insurance' && (
          <InsuranceInvFooter
            control={control}
            watch={watch}
            setValue={setValue}
            handleAdded={handleAdded}
          />
        )} */}

        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!cnStatus && approve_invoice?.add ? (
              <LoadingButton
                loading={iscnLoading}
                type="button"
                disabled={selectedCNServices?.length === 0}
                width="9rem"
                variant="contained"
                onClick={() => handleAddUpdateCreditNote('Approved')}
              >
                {t('save_as_approve')}
              </LoadingButton>
            ) : (
              (cnStatus || draft_invoice?.add) && (
                <LoadingButton
                  loading={iscnLoading}
                  type="button"
                  disabled={selectedCNServices?.length === 0}
                  width="9rem"
                  variant="contained"
                  onClick={() => handleAddUpdateCreditNote('Draft')}
                >
                  {t('save_as_draft')}
                </LoadingButton>
              )
            )}
          </Grid>
        )}

        {/* {viewOnly && watch('show_time_date') && (
          <Grid item xs={12} align="right">
            <MuiSubmitBtn variant="contained" width="5rem" text={t('save')} onClick={() => handleApprovedSave()} />
          </Grid>
        )} */}
        {/* <Grid item xs={12}>
          <CashInvoiceAccountDimentions viewOnly={viewOnly} />
        </Grid> */}
        {/* <Grid item xs={12}>
          <CashInvoiceActivityLogs control={control} viewOnly={viewOnly} />
        </Grid> */}
      </Grid>
    </>
  );
};

export default CreditNoteDetails;
