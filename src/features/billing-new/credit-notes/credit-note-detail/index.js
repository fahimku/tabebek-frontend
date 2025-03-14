import { Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { currentTime, getDateFormate, getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import { LoadingButton } from '@mui/lab';
import { t } from 'i18next';
import CNCustomer from './CNCustomer';
import CNPatient from './CNPatient';
import { handleCNStatus, setCNCustomers, setCNLoading, handleCNPkgServices } from '../config/CreditNoteSlice';
import {
  ApproveDraftCreditNote,
  CreateCreditNote,
  GetCreditNoteInvData,
  UpdateDraftCreditNote,
  ViewSingleCreditNote,
} from '../config/CreditNoteApi';
import { handleSplitPaymentMode } from '../../payments/config/BillsPaymentSlice';
import CreditNoteAssignedItemTable from './CreditNoteAssignedItemTable';
import CashCNFooter from './CashCNFooter';
import CNActivityLogs from './CNActivityLogs';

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
  const { cnStatus, creditNoteData, selectedCNServices, iscnLoading, cnFooterObj } = useSelector(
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
          var buInfo = newObj?.business_unit_information || null;

          setValue('patient_id', pName);
          setValue('bill_type', newObj?.bill_type || newObj?.actual_type);
          setValue('patient_gender', pInfo?.gender);
          setValue('patient_IqamaID', pInfo?.iqama_id_no);
          setValue('patient_advance_amount', pInfo?.advance_amount);
          setValue('due_amount', pInfo?.due_amount);
          setValue('patient_country', pInfo?.country_information?.name);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', buInfo || '');

          if (newObj?.actual_type === 'Cash') {
            setValue('customer_id', newObj?.cusotmers[0]);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                billType: 'Cash',
                type: pInfo?.id_type,
                billType: newObj?.actual_type,
              })
            );
          } else if (newObj?.actual_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === pInfo?.bill_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Credit',
                co_ins_max: newObj?.credit_customer_information?.maximum_payable,
                co_ins_patient_share: newObj?.credit_customer_information?.patient_share,
              })
            );
          } else if (newObj?.actual_type === 'Insurance') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.actual_type === pInfo?.bill_type);
            setValue('customer_id', customerObj);
            var coInsMax =
              Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax || 0,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }
          dispatch(setCNCustomers(newObj?.cusotmers));
        }
      });
  };

  const GetSingleDrftCN = (id) => {
    reset();
    dispatch(ViewSingleCreditNote(id))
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
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', newObj?.business_unit_information || '');

          if (newObj?.actual_type === 'Cash') {
            setValue('customer_id', newObj?.cusotmers[0]);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                billType: 'Cash',
                type: pInfo?.id_type,
                billType: newObj?.actual_type,
              })
            );
          } else if (newObj?.actual_type === 'Credit') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === newObj?.actual_type);
            setValue('customer_id', customerObj);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Credit',
                co_ins_max: newObj?.credit_customer_information?.maximum_payable,
                co_ins_patient_share: newObj?.credit_customer_information?.patient_share,
              })
            );
          } else if (newObj?.actual_type === 'Insurance') {
            var customerObj = newObj?.cusotmers?.find((i) => i?.bill_type === newObj?.actual_type);
            setValue('customer_id', customerObj);
            var coInsMax =
              Number(newObj?.visit_information?.patient_max_payable || 0) - Number(newObj?.visit_payable || 0);
            dispatch(
              handleCNPkgServices({
                check: 'calc',
                type: pInfo?.id_type,
                billType: 'Insurance',
                co_ins_max: coInsMax,
                co_ins_patient_share: Number(newObj?.coinsurance_patient_share || 0),
              })
            );
          }

          dispatch(setCNCustomers(newObj?.cusotmers));
          dispatch(setCNLoading(false));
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
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.invId) {
      handleCNFromInv(state?.invId);
    } else {
      if (viewOnly && id) {
        // GetViewInv(id);
      }
      if (id) {
        GetSingleDrftCN(id);
      }
    }
  }, [state]);

  const handleSelectedCNItems = () => {
    var cnServiceArr = [];
    selectedCNServices?.map((i) => {
      if (i?.service_type === 'Service') {
        cnServiceArr.push({
          id: i?.id,
          order_item_id: i?.order_item_id || '',
          service_id: i?.service_id,
          type: i?.type,
          code: i?.code,
          approval_id: i?.approval_id || '',
          nphies_code: i?.nphies_code || '',
          other_code: i?.other_code || '',
          english_description: i?.english_description,
          arabic_description: i?.arabic_description,
          classification: i?.classification,
          sub_classification: i?.sub_classification_information?.name,
          service_type: i?.service_type,
          quantity: i?.quantity,
          price: i?.price,
          gross_amount: i?.gross_amount,
          discount: i?.discount || 0,
          discount_amount: i?.discount_amount || 0,
          discount_type: i?.discount_type,
          before_vat: i?.before_vat,
          patient_share: i?.before_vat,
          vat: i?.vat,
          vat_amount: i?.vat_amount,
          vat_exemption: i?.vat_exemption,
          net_amount: i?.net_amount,
          service_duration: i?.service_duration,
          no_of_session: i?.no_of_session,
          approval: 'No',
          approval_status: false,
          staff_id: i?.staff_id || '',
          delivery_note_id: i?.delivery_note_id || '', // this will come when invoice create from appt seciton [bagicha sir]
          ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
          credit_insurance_share: i?.credit_insurance_share || 0,
          patient_vat_amount: i?.patient_vat_amount || 0,
          net_patient_share: i?.net_patient_share || 0,
          ins_credit_vat_amount: i?.ins_credit_vat_amount || 0,
          net_ins_credit_share: i?.net_ins_credit_share || 0,
        });
      }
    });
    return { cnServiceArr };
  };

  const handlePairTo = (netAmt) => {
    var invType = '';
    var pairTo = '';
    if (watch('customer_id')?.bill_type === 'Credit') {
      if (netAmt > 0) {
        invType = 'Cash Credit';
        pairTo = '3';
      } else if (netAmt > 0 && cnFooterObj?.insurance_credit_receivable == 0) {
        invType = 'Cash';
        pairTo = '1';
      } else if (netAmt == 0 && cnFooterObj?.insurance_credit_receivable > 0) {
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

  const handleCreditAmtCalc = () => {
    var netAmt = parseFloat(cnFooterObj?.net_amount || 0);
    const cashInvInfo = creditNoteData?.cash_invoice_information;
    var receiptAmt = parseFloat(cashInvInfo?.receipt_amount || 0);
    var advanceAmt = parseFloat(cashInvInfo?.credit_applied || 0);
    var pendingAmt = parseFloat(cashInvInfo?.pending_amount || 0);
    var refundAmt = 0;
    if (pendingAmt >= netAmt) {
      pendingAmt = netAmt;
      receiptAmt = 0;
      advanceAmt = 0;
      refundAmt = 0;
    } else {
      var unSettledAmt = netAmt;
      if (pendingAmt > 0) {
        unSettledAmt = netAmt - pendingAmt;
        if (receiptAmt >= unSettledAmt) {
          receiptAmt = unSettledAmt;
          advanceAmt = 0;
          refundAmt = receiptAmt + advanceAmt;
        } else {
          unSettledAmt = unSettledAmt - receiptAmt;
          if (advanceAmt >= unSettledAmt) {
            advanceAmt = unSettledAmt;
          } else {
            unSettledAmt = unSettledAmt - advanceAmt;
            if (unSettledAmt > 0) toast.error('calculation error.');
          }
          refundAmt = receiptAmt + advanceAmt;
        }
      }
    }
    return { receiptAmt, advanceAmt, pendingAmt, refundAmt };
  };

  const handleAddUpdateCreditNote = (type) => {
    var netAmt = parseFloat(cnFooterObj?.net_amount || 0);

    const { cnServiceArr } = handleSelectedCNItems();

    var cashObj = null;
    var insCreditObj = null;
    var pType = '';
    if (watch('customer_id')?.actual_type === 'Cash') {
      cashObj = watch('customer_id');
      insCreditObj = null;
      pType = 'Cash';
    }
    if (watch('customer_id')?.actual_type === 'Credit') {
      cashObj = null;
      insCreditObj = watch('customer_id');
      pType = 'Credit';
    }
    if (watch('customer_id')?.actual_type === 'Insurance') {
      cashObj = null;
      insCreditObj = watch('customer_id');
      pType = 'Insurance';
    }

    var pShare = Number(creditNoteData?.coinsurance_patient_share || 0);
    var pMaxAmt =
      Number(creditNoteData?.visit_information?.patient_max_payable || 0) - Number(creditNoteData?.visit_payable || 0);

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
        invoice_id: '',
        cash_invoice_id: '',
        credit_invoice_id: '',
        insurance_invoice_id: '',
        appointment_id: '',
        patient_id: creditNoteData?.patient_id || creditNoteData?.patient_information?.id || '',
        patient_type: pType || '',
        patient_mrn: creditNoteData?.patient_information?.patient_mrn || '',
        invoice_date: getDateFormate(watch('invoice_date') || getToday()),
        invoice_time: watch('invoice_time'),
        business_unit_id: watch('business_unit_id')?.id || '',
        is_so: false,
        is_appt: false,
        service_order_services: [],
        invoice_service: [],
        billing: [],
        items: cnServiceArr,
        cash_customer_id: cashObj?.customer_id || '',
        ins_credit_customer_id: insCreditObj?.customer_id || '',
        speciality_id: staffSpIDs?.toString() || '',
        invoice_information: {
          gross_amount: cnFooterObj?.gross_amount || 0,
          discount_amount: cnFooterObj?.discount_amount || 0,
          net_before_vat: cnFooterObj?.before_vat || 0,
          tax: cnFooterObj?.vat || 0,
          net_amount: netAmt || 0,
          receipt_amount: 0,
          credit_applied: 0,
          refund_amount: 0,
          pending_amount: 0,
          citizen_vat_exemption: cnFooterObj?.citizen_vat_exemption || 0,
          credit_by_id: null,
          paid_status: '',
          credit_id: insCreditObj?.credit_id || '',
          insurance_id: creditNoteData?.insurance_company_id || '',
          policy_id: creditNoteData?.policy_id || '',
          class_id: creditNoteData?.class_id || '',
          co_insurance: pType === 'Cash' ? cnFooterObj?.before_vat || 0 : cnFooterObj?.co_insurance || 0,
          vat_on_co_insurance: pType === 'Cash' ? cnFooterObj?.vat || 0 : cnFooterObj?.vat_on_co_insurance || 0,
          coInsurance: pShare || 0, //patient share (%) applicable
          coInsuranceMax: pMaxAmt || 0, //patient share (amount) applicable
          insurance_credit_receivable: cnFooterObj?.insurance_credit_receivable || 0,
          vat_on_insurance_credit_receivable: cnFooterObj?.vat_on_insurance_credit_receivable || 0,
          citizen_vat_exemption_insurance_credit_receivable:
            cnFooterObj?.citizen_vat_exemption_insurance_credit_receivable || 0,
          net_insurance_credit_receivable: cnFooterObj?.net_insurance_credit_receivable || 0,
          refund_insurance_credit_receivable: 0,
        },
        comment: watch('comment') || '',
        activity_log: '',
        practitioners: staffObjArr,
        section: 'Credit Note' || '',
        invoice_type: creditNoteData?.invoice_type || '',
      },
    };

    // console.log({ body, cnFooterObj });

    // return;

    dispatch(setCNLoading(true));
    if (id) {
      if (type === 'Draft') {
        const { receiptAmt, advanceAmt, pendingAmt, refundAmt } = handleCreditAmtCalc();
        const pInvInfo = creditNoteData?.parent_invoice_information;
        body.obj.invoice_id = pInvInfo?.id || '';
        body.obj.cash_invoice_id = pInvInfo?.cash_invoice_information?.id || '';
        body.obj.credit_invoice_id = pInvInfo?.credit_invoice_information?.id || '';
        body.obj.insurance_invoice_id = pInvInfo?.performa_invoice_information?.id || '';
        body.obj.appointment_id = creditNoteData?.appointment_information?.id || '';
        body.obj.visit_id = creditNoteData?.visit_information?.visit_id || '';
        body.obj.is_so = creditNoteData?.is_so || false;
        body.obj.is_appt = creditNoteData?.is_appt || false;
        body.obj.invoice_information.receipt_amount = receiptAmt;
        body.obj.invoice_information.credit_applied = advanceAmt;
        body.obj.invoice_information.refund_amount = refundAmt;
        body.obj.invoice_information.pending_amount = pendingAmt;
        body.obj.status = type || '';
        // console.log({ body, cnFooterObj });
        // return;
        dispatch(UpdateDraftCreditNote(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              GetSingleDrftCN(id);
            } else {
              dispatch(setCNLoading(false));
            }
          });
      }
      if (type === 'Approved') {
        const { invType, pairTo } = handlePairTo(netAmt);
        const { receiptAmt, advanceAmt, pendingAmt, refundAmt } = handleCreditAmtCalc();
        const pInvInfo = creditNoteData?.parent_invoice_information;
        body.obj.invoice_id = pInvInfo?.id || '';
        body.obj.cash_invoice_id = pInvInfo?.cash_invoice_information?.id || '';
        body.obj.credit_invoice_id = pInvInfo?.credit_invoice_information?.id || '';
        body.obj.insurance_invoice_id = pInvInfo?.performa_invoice_information?.id || '';
        body.obj.appointment_id = creditNoteData?.appointment_information?.id || '';
        body.obj.visit_id = creditNoteData?.visit_information?.visit_id || '';
        body.obj.is_so = creditNoteData?.is_so || false;
        body.obj.is_appt = creditNoteData?.is_appt || false;
        body.obj.invoice_information.receipt_amount = receiptAmt;
        body.obj.invoice_information.credit_applied = advanceAmt;
        body.obj.invoice_information.refund_amount = refundAmt;
        body.obj.invoice_information.pending_amount = pendingAmt;
        body.obj.status = type || '';
        body.obj.invoice_information.paid_status = 'Unpaid';
        body.obj.invoice_type = invType;
        body.obj.pair_to = '1';

        // approve
        // console.log({ body });
        // return;
        dispatch(ApproveDraftCreditNote(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              navigate('/billing/invoices');
            }
            dispatch(setCNLoading(false));
          });
      }
    } else {
      const { receiptAmt, advanceAmt, pendingAmt, refundAmt } = handleCreditAmtCalc();
      body.obj.invoice_id = creditNoteData?.id || '';
      body.obj.cash_invoice_id = creditNoteData?.cash_invoice_information?.id || '';
      body.obj.credit_invoice_id = creditNoteData?.credit_invoice_information?.id || '';
      body.obj.insurance_invoice_id = creditNoteData?.performa_invoice_information?.id || '';
      body.obj.appointment_id = creditNoteData?.appointment_id || '';
      body.obj.visit_id = creditNoteData?.visit_information?.visit_id || '';
      body.obj.is_so = creditNoteData?.is_so || false;
      body.obj.is_appt = creditNoteData?.is_appt || false;
      body.obj.invoice_information.receipt_amount = receiptAmt;
      body.obj.invoice_information.credit_applied = advanceAmt;
      body.obj.invoice_information.refund_amount = refundAmt;
      body.obj.invoice_information.pending_amount = pendingAmt;
      // console.log({ body });
      // return;

      dispatch(CreateCreditNote(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            GetSingleDrftCN(data?.data?.id);
            navigate(`/billing/credit-note/update-credit-note/${data?.data?.id}`);
          } else {
            dispatch(setCNLoading(false));
          }
        });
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
        {/* {watch('customer_id')?.actual_type === 'Credit' && (
          <InvCreditFooter
            control={control}
            watch={watch}
            setValue={setValue}
            handleAdded={handleAdded}
          />
        )}*/}
        {/* {watch('customer_id')?.actual_type === 'Insurance' && (
          <InsuranceInvFooter control={control} watch={watch} setValue={setValue} handleAdded={handleAdded} />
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
        <Grid item xs={12}>
          <CNActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
    </>
  );
};

export default CreditNoteDetails;

// cash receipt amount
// if (pendingAmt >= netAmt) {
//   pendingAmt = netAmt;
//   fRecAmt = 0;
//   fAdvanceAmt = 0;
//   fRefundAmt = 0;
// } else {
//   var unSettledAmt = netAmt;
//   if (pendingAmt > 0) {
//     unSettledAmt = netAmt - pendingAmt;
//     if (unSettledAmt >= fRecAmt) {
//       fRecAmt = fRecAmt;
//       fAdvanceAmt = unSettledAmt - fRecAmt;
//     } else {
//       fRecAmt = unSettledAmt;
//       fAdvanceAmt = 0;
//     }
//   }
// }
