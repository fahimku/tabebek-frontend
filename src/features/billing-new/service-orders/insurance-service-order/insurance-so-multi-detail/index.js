import { Grid } from '@mui/material';
import React, { useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus, handleSOReset } from '../../config/ServiceOrderSlice';
import { useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import { toast } from 'react-toastify';
import moment from 'moment';
import { CreateInsSO, UpdateInsSO } from '../config/ServiceOrderInsuranceApi';
import { handleInsSOReset, handleInsSOSelectedItems, setInsSOLoading } from '../config/ServiceOrderInsuranceSlice';
import InsuranceSOFooterCalc from '../insurance-service-order-detail/InsuranceSOFooterCalc';
import { LoadingButton } from '@mui/lab';
import InsuranceAssignedItemsWithDocs from './InsuranceAssignedItemsWithDocs';
import { AmendCashServiceOrder } from '../../cash-service-order/config/CashServiceOrderApi';
import InvInfoModal from 'src/features/billing-new/components/InvInfoModal';

const InsuranceSOMultiDetail = ({ watch, handleInsSODraft, handleInsSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const {
    insDocsWithItems,
    insSOFooterObj,
    insSOObj,
    soInsLoading,
    insSOLogsArr,
    provisionalDiagnosisArr,
    aprGLen,
    ispendingApproval,
  } = useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { soPatient, serviceOrderStatus, cashCustomerObj } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  var isSaveDisable =
    !soPatient?.patient_id?.id || !insDocsWithItems[0]?.staff_id || !insDocsWithItems[0]?.srAndPkgList?.length > 0;

  const [infoData, setInfoData] = useState({
    ins: '',
    policy: '',
    class: '',
  });
  const [isConfirm, setIsConfirm] = useState({
    status: false,
    type: 2,
  });

  const handleSelectedItems = (selectedItem) => {
    var billArr = [];
    var mDia = [...provisionalDiagnosisArr];
    selectedItem?.srAndPkgList?.map((i) => {
      var diagArr = [];
      i?.diagnosis?.map((dItem) => {
        billArr = [...billArr];
        mDia = mDia?.filter((j) => j?.id !== dItem?.id);
        diagArr.push({
          diagnosis_id: dItem?.id,
          type: dItem?.type,
          section: 'Service',
        });
      });
      var servicePkgObj = {
        id: insSOObj?.status === 'Amend' ? i?.service_package_id : i?.id,
        code: i?.bill_type !== 'Insurance' ? i?.code : i?.nphies_code || i?.other_code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
        patient_referral_id: null,
        type: i?.type,
        english_description: i?.english_description,
        arabic_description: i?.arabic_description,
        classification: i?.classification_information?.name || i?.classification,
        sub_classification: i?.sub_classification_information?.name || i?.sub_classification,
        price: i?.price,
        gross_amount: i?.gross_amount,
        discount: i?.discount,
        discount_amount: i?.discount_amount,
        discount_type: i?.discount_type || '%',
        before_vat: i?.before_vat,
        vat: i?.vat_amount,
        vat_exemption: i?.vat_exemption,
        net_amount: i?.net_amount,
        service_duration: i?.service_duration,
        tax: i?.tax_information?.precentage || i?.tax || 0,
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        diagnosis: diagArr || [],
        allow_bulk: true,
        ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
        staff_id: `${selectedItem?.staff_id?.id}` || '',
        bill_type: i?.bill_type || 'Insurance',
      };
      if (i?.type === 'Service' || i?.type === 'Consultation') {
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
        servicePkgObj.type = 'Service';
        servicePkgObj.appt_qty = i?.appt_qty || 0;
        servicePkgObj.approval = i?.approval || '';
        servicePkgObj.approval_status = i?.approval_status || '';
        servicePkgObj.template_ids = i?.template_note_id || i?.template_ids;
      } else {
        var pkgPrice = 0;
        var pkgNetAmt = 0;
        var pkgGross = 0;
        var pkgBeforeVat = 0;
        var pkgDiscAmt = 0;
        var pkgVatExmpt = 0;
        var pkgVatAmt = 0;
        var pkgServices = [];
        var orderTypeList = i?.services?.map((sI) => {
          var innerServiceObj = {
            id: insSOObj?.status === 'Amend' ? sI?.service_package_id : sI?.id,
            code: sI?.code,
            order_item_id: sI?.order_item_id,
            service_order_id: sI?.service_order_id,
            nphies_code: sI?.nphies_code,
            other_code: sI?.other_code || '',
            service_type: sI?.service_type,
            english_description: sI?.english_description,
            patient_referral_id: null,
            arabic_description: sI?.arabic_description,
            classification: sI?.classification_information?.name || sI?.classification,
            sub_classification: sI?.sub_classification_information?.name || sI?.sub_classification,
            price: sI?.price,
            gross_amount: sI?.gross_amount,
            discount: sI?.discount,
            discount_amount: sI?.discount_amount,
            before_vat: sI?.before_vat,
            vat: sI?.vat_amount,
            vat_exemption: sI?.vat_exemption,
            net_amount: sI?.net_amount,
            service_duration: sI?.service_duration,
            tax: sI?.tax_information?.precentage || sI?.tax || 0,
            no_of_session: sI?.no_of_session || '',
            quantity: sI?.quantity,
            type: 'Service',
            approval: sI?.approval || '',
            approval_status: sI?.approval_status || '',
            allow_bulk: true,
            appt_qty: sI?.appt_qty || 0,
            discount_type: sI?.discount_type || '%',
            ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
            staff_id: `${selectedItem?.staff_id?.id}` || '',
            bill_type: i?.bill_type,
            diagnosis: diagArr || [],
            template_ids: sI?.template_note_id || sI?.template_ids,
          };

          pkgServices.push(innerServiceObj);

          pkgPrice += sI?.price;
          pkgNetAmt += sI?.net_amount;
          pkgGross += sI?.gross_amount;
          pkgBeforeVat += sI?.before_vat;
          pkgDiscAmt += sI?.discount_amount;
          pkgVatExmpt += sI?.vat_exemption;
          pkgVatAmt += sI?.vat;

          return sI?.service_type;
        });
        const uniqueArray = [...new Set(orderTypeList)];
        servicePkgObj.id = insSOObj?.status === 'Amend' ? i?.package_id : i?.id;
        servicePkgObj.order_package_id = i?.order_package_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.price = pkgPrice;
        servicePkgObj.net_amount = pkgNetAmt;
        servicePkgObj.gross_amount = pkgGross;
        servicePkgObj.before_vat = pkgBeforeVat;
        servicePkgObj.discount_amount = pkgDiscAmt;
        servicePkgObj.vat_exemption = pkgVatExmpt;
        servicePkgObj.vat = pkgVatAmt;
        servicePkgObj.services = pkgServices;
        servicePkgObj.start_date = i?.start_date || '';
        servicePkgObj.end_date = i?.end_date || '';
        servicePkgObj.service_type = uniqueArray?.toString();
        servicePkgObj.expiry_on = i?.expiry_on || '';
        servicePkgObj.expiry_days = i?.expiry_days || '';
      }
      billArr.push(servicePkgObj);
    });
    var mainOrderTypeList = billArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

    return { billArr, getUniqueOrderArr, mDia };
  };

  const handleInsSO = (type) => {
    const isEmptySec = insDocsWithItems?.find((i) => !i?.staff_id?.id || i?.srAndPkgList?.length === 0);
    const isDCode = provisionalDiagnosisArr?.length === 0;
    var expiryDate = null;
    var isDateExpired = false;
    const currentDate = moment();
    expiryDate = insSOObj?.insurance_customer_information?.expiry_date;
    isDateExpired = moment(expiryDate).isBefore(currentDate);
    if (isDateExpired) return toast.warn('Policy expired.');
    else if (isEmptySec) return toast.warn('Please fill section data.');
    else if (isDCode) return toast.warn('Please attach atleast one diagnosis.');
    else if (!watch('cheifComplaint')) return toast.warn('Please add chief Complaint.');
    else if (!watch('create_date')) return toast.warn('Please , select the create date');

    dispatch(setInsSOLoading(true));
    var staffArr = [];
    var staffSpIDs = [];
    var finalItemsArr = [];
    var finalUniqueArr = [];
    var finalMainDiagArr = [];
    var primaryDoc = '';
    insDocsWithItems?.forEach((secItem, index) => {
      var { billArr, getUniqueOrderArr, mDia } = handleSelectedItems(secItem);
      finalItemsArr = [...finalItemsArr, ...billArr];
      finalUniqueArr = [...finalUniqueArr, ...getUniqueOrderArr];
      finalMainDiagArr = [...finalMainDiagArr, ...mDia];
      staffSpIDs.push(secItem?.specialty_id?.id);
      staffArr.push({
        staff_id: secItem?.staff_id?.id,
        specialty_id: secItem?.specialty_id?.id,
        sub_specialty_id: secItem?.sub_specialty_id?.id,
        type: secItem?.staff_type?.value || '',
      });
      if (secItem?.staff_type?.value === 'primary') {
        primaryDoc = secItem?.staff_id?.id;
      }
    });
    var mDiagArr = [];
    finalMainDiagArr?.map((dItem) => {
      mDiagArr.push({
        diagnosis_id: dItem?.id,
        type: dItem?.type,
        section: 'Global',
      });
    });

    const body = {
      appointment_id: '',
      performa_invoice_id: insSOObj?.insurance_so_information?.id || '',
      patient_id: soPatient?.patient_id?.id || '',
      patient_type: 'Insurance',
      practitioners: staffArr,
      bill_type: 'Insurance',
      business_unit_id: logedInBUObj?.id || '',
      patient_referral: null,
      comment: watch('comment') || '',
      term_conditions: watch('term_conditions') || '',
      delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
      create_date: moment(watch('create_date')).format('DD-MM-YYYY') || '',
      expiry_date: watch('expiry_date') ? moment(watch('expiry_date')).format('DD-MM-YYYY') : '',
      create_time: watch('create_time'),
      allow_bulk: logedInBUObj?.setting?.allow_bulk,
      gross_amt: insSOFooterObj?.gross_amount,
      discount_amt: insSOFooterObj?.discount_amount,
      before_vat_amt: insSOFooterObj?.net_before_vat,
      vat_amt: insSOFooterObj?.tax,
      vat_exempt_amt: insSOFooterObj?.citizen_vat_exemption,
      grand_total: insSOFooterObj?.net_amount,
      quantity: insSOFooterObj?.quantity,
      service_type: finalUniqueArr?.toString() || '',
      so_type: 'Cash Insurance',
      paid_status: 'Unpaid',
      pending_total: insSOFooterObj?.net_amount,
      paid_total: 0,
      so_section: staffArr?.length > 1 ? 'Group' : 'Single',
      cash_customer_id: cashCustomerObj?.id || '',
      ins_credit_customer_id: selectedPatientInsurance?.customer_id,
      diagnosis: mDiagArr,
      chief_complaints: [
        {
          chief_complaint: watch('cheifComplaint'),
          type: '',
        },
      ],
      so_information: {
        net_before_vat: insSOFooterObj?.net_before_vat,
        tax: insSOFooterObj?.tax,
        citizen_vat_exemption: insSOFooterObj?.citizen_vat_exemption,
        net_amount: insSOFooterObj?.net_amount,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: insSOFooterObj?.net_amount,
        // patient obj
        co_insurance: insSOFooterObj?.co_insurance,
        vat_on_co_insurance: insSOFooterObj?.vat_on_co_insurance,
        // ins obj
        insurance_credit_receivable: insSOFooterObj?.insurance_receivable,
        vat_on_insurance_credit_receivable: insSOFooterObj?.vat_on_insurance_receivable,
        net_insurance_credit_receivable: insSOFooterObj?.net_insurance_receivable,
        coInsurance: selectedPatientInsurance?.coinsurance_patient_share,
        coInsuranceMax: selectedPatientInsurance?.coinsurance_maximum,
        insurance_id: selectedPatientInsurance?.insurance_id,
        policy_id: selectedPatientInsurance?.policy_id,
        class_id: selectedPatientInsurance?.class_id,
        credit_by_id: '',
        credit_company_id: '',
        credit_id: '',
      },
      advance_use: 0,
      bill_services: finalItemsArr,
      status: type,
    };
    // console.log(body, 'body');
    // return;
    if (insSOObj?.id && state?.isAmendSO) {
      const amendBody = {
        id: id || insSOObj?.id,
        obj: {
          ...body,
          master_order_id: id || insSOObj?.id,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: insSOObj?.appt_class_id || '',
          type: insSOObj?.type || '',
          activity_log: [],
          cash_invoice_id: insSOObj?.cash_so_information?.id || '',
        },
      };
      dispatch(AmendCashServiceOrder(amendBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleServiceOrderStatus(false));
            dispatch(handleInsSOReset());
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
              },
            });
            handleInsSODraft(data?.data);
          } else {
            dispatch(setInsSOLoading(false));
          }
        });
    } else if (id) {
      if (isConfirm?.type === 2) {
        if (insSOObj?.insurance_company_id != insSOObj?.insurance_customer_information?.insurance_id) {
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
        } else if (insSOObj?.policy_id != insSOObj?.insurance_customer_information?.policy_id) {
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
        } else if (insSOObj?.class_id != insSOObj?.insurance_customer_information?.class_id) {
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
        setIsConfirm({
          status: false,
          type: 2,
        });
      }
      const updateBody = {
        id: id || insSOObj?.id,
        obj: {
          ...body,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: insSOObj?.appt_class_id || '',
          type: insSOObj?.type || '',
          activity_log: insSOLogsArr,
          ins_credit_customer_id: selectedPatientInsurance?.customer_id || '',
          cash_invoice_id: insSOObj?.cash_so_information?.id || '',
          customer_id: insSOObj?.cash_customer?.id || watch('cash_customer')?.id || '',
          speciality_id: staffSpIDs?.toString() || '',
          primary_staff_id: primaryDoc || '',
          allow_auto_bulk: logedInBUObj?.setting?.allow_auto_bulk,
          inv_create: 'No',
        },
      };
      // console.log({ updateBody });
      // return;
      dispatch(UpdateInsSO(updateBody))
        .unwrap()
        .then(({ data }) => {
          dispatch(handleServiceOrderStatus(false));

          if (data?.success) {
            if (type === 'Draft') {
              handleInsSODraft(id);
            } else {
              dispatch(
                handleInsSOSelectedItems({
                  check: 'empty',
                })
              );
              dispatch(handleInsSOReset());
              dispatch(handleSOReset());
              handleInsSOView(id);
              navigate(`/billing/view-service-order/${id}`, {
                state: {
                  isView: true,
                },
              });
            }
          }
        });
    } else {
      const createBody = {
        ...body,
        is_so: true,
      };
      dispatch(CreateInsSO(createBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleServiceOrderStatus(false));

            dispatch(handleInsSOReset());
            handleInsSODraft(data?.data);
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
              },
            });
          } else {
            dispatch(setInsSOLoading(false));
          }
        });
    }
  };

  const handleAdded = (value) => {
    dispatch(handleServiceOrderStatus(value));
  };

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Items')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12}>
        <InsuranceAssignedItemsWithDocs handleInsSOView={handleInsSOView} />
      </Grid>
      <InsuranceSOFooterCalc insSOFooterObj={insSOFooterObj} />
      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add ? (
            <LoadingButton
              loading={soInsLoading}
              type="button"
              disabled={isSaveDisable || ispendingApproval}
              width="9rem"
              variant="contained"
              onClick={() => handleInsSO('Approved')}
            >
              Save as Approve
            </LoadingButton>
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <LoadingButton
                loading={soInsLoading}
                type="button"
                disabled={isSaveDisable}
                width="9rem"
                variant="contained"
                onClick={() => handleInsSO('Draft')}
              >
                Save as Draft
              </LoadingButton>
            )
          )}
        </Grid>
      )}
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
    </>
  );
};

export default InsuranceSOMultiDetail;

export const insSingleFooterCalc = (singleObj) => {
  var availed_amt = 0;
  var balance_sess = 0;
  var balance_amt = 0;
  var availed_sess = 0;
  var creditNoteQty = 0;
  var discInvArr = [];
  var amtnew = '';
  var inv_availed_amt = 0;
  var pTotal = parseFloat(singleObj?.invoice_receipt || 0);
  var netTotal = parseFloat(singleObj?.cash_so_information?.net_amount || 0);

  var soRecipt =
    parseFloat(singleObj?.cash_so_information?.credit_applied) +
    parseFloat(singleObj?.cash_so_information?.receipt_amount);
  var recPaid = pTotal + soRecipt;
  var value1 = netTotal - recPaid;
  var pendingTotal = recPaid >= netTotal ? 0 : value1;

  singleObj?.bill_services?.map((item) => {
    if (item?.type === 'Service') {
      creditNoteQty += Number(item?.credit_note_qty || 0);
      var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
      // availed amount=> based on appointment invoice qty
      // const singleAvailAmt = Number(item?.consume_quantity || 0) - Number(item?.credit_note_qty || 0); changed when issue came in bela -12 availed qty
      const singleAvailAmt = Number(item?.consume_quantity || 0);
      availed_sess += singleAvailAmt;
      availed_amt += singleAvailAmt * singlePrice;
      // for patient balance => based on invoice (no link with appointment koi laan dan ni)
      var inv_availed_sess = Number(item?.inv_quantity || 0) - Number(item?.credit_note_qty || 0);
      inv_availed_amt += inv_availed_sess * singlePrice;

      if (Number(item?.inv_quantity || 0) > 0 && item?.discount > 0) discInvArr.push(1);
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          creditNoteQty += Number(innerItem?.credit_note_qty || 0);
          var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
          // availed amount=> based on appointment invoice qty
          // const singleAvailAmt = Number(innerItem?.consume_quantity || 0) - Number(innerItem?.credit_note_qty || 0);changed when issue came in bela -12 availed qty
          const singleAvailAmt = Number(innerItem?.consume_quantity || 0);
          availed_sess += singleAvailAmt;
          availed_amt += singleAvailAmt * singlePrice || 0;
          // for patient balance => based on invoice (no link with appointment koi laan dan ni)
          var inv_availed_sess = Number(innerItem?.inv_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
          inv_availed_amt += inv_availed_sess * singlePrice || 0;
          if (Number(innerItem?.inv_quantity || 0) > 0 && innerItem?.discount > 0) discInvArr.push(1);
        });
    }
  });
  balance_amt = parseFloat(singleObj?.grand_total) - availed_amt;
  var isDiscInv = discInvArr?.length > 0;
  var bValue = singleObj?.quantity - parseFloat(availed_sess) || 0;
  // console.log({
  //   balance_amt,
  //   availed_amt,
  //   gtoala: singleObj?.grand_total,
  //   inv_availed_amt,
  //   recPaid,
  // });

  if (recPaid >= inv_availed_amt) {
    var pAmt = recPaid - inv_availed_amt;
    amtnew = pAmt > 0 ? `(${pAmt})` : '-';
  } else {
    var pAmt = parseFloat(inv_availed_amt) - recPaid;
    amtnew = pAmt > 0 ? `${pAmt}` : '-';
  }

  if (bValue > creditNoteQty) balance_sess = bValue - creditNoteQty;
  else balance_sess = creditNoteQty - bValue;
  return {
    availed_sess,
    availed_amt,
    balance_amt,
    amtnew,
    pendingTotal,
    recPaid,
    isDiscInv,
    balance_sess,
    creditNoteQty,
  };
};
