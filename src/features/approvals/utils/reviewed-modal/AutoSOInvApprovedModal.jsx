import React from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { DirectInvApprove, DirectSOApprove } from '../../config/ApprovalApi';
import { invoiceInsuranceItemsCalc } from 'src/utils/billingCalculations';
import { currentTime, getFixedAmount } from '../../../../constants/helper';
import moment from 'moment';

const AutoSOInvApprovedModal = ({ open, close, mainClose, aprlDate }) => {
  const dispatch = useDispatch();
  const { autoSOObj } = useSelector((state) => state.ApprovalSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const logedInBUObj = logedinBusinessunitList.length > 0 ? logedinBusinessunitList[0] : null;
  const aprDate = aprlDate ? moment(aprlDate) : null;
  const formattedAprDate = aprDate ? aprDate.format('DD-MM-YYYY') : '';

  const handleSelectedInvItems = (newArr) => {
    var soArr = [];
    newArr?.map((i) => {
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
      }
    });
    return { soArr };
  };

  const handlePairTo = (netAmt, customerObj, invFooterObj) => {
    var invType = '';
    var pairTo = '';
    if (customerObj?.bill_type === 'Credit') {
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
    } else if (customerObj?.bill_type === 'Insurance') {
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

  const handleAutoInvApprove = (invObj) => {
    var obj = invObj?.invoice_information || null;

    var customerObj = obj?.cusotmers?.find((i) => i?.bill_type === obj?.bill_type);
    var cashObj = obj?.cusotmers?.find((i) => i?.bill_type === 'Cash' || i?.actual_type === 'Cash') || '';
    var coInsMax = Number(obj?.visit_information?.patient_max_payable || 0) - Number(obj?.visit_payable || 0);
    var coInsPatientShare = Number(obj?.coinsurance_patient_share || 0);
    var idType = obj?.patient_information?.id_type || '';
    var coInsWithVat = 0;
    var netInsReceivable = 0;
    const {
      newArr,
      totalGrossAmount,
      totalDiscountAmount,
      totalBeforeVat,
      totalVatAmount,
      totalVatExmpt,
      totalQty,

      totalPatientShare,
      totalPatientVat,
      totalInsuranceReceivable,
      totalInsuranceReceivableVat,
    } = invoiceInsuranceItemsCalc(obj?.services, coInsPatientShare, coInsMax, idType);
    coInsWithVat = totalPatientShare + totalPatientVat - totalVatExmpt;
    netInsReceivable = totalInsuranceReceivable + totalInsuranceReceivableVat;
    var invFooterObj = {
      gross_amount: totalGrossAmount,
      discount_amount: totalDiscountAmount,
      before_vat: totalBeforeVat,
      vat: totalVatAmount,
      // cash_invoice_information
      citizen_vat_exemption: totalVatExmpt,
      net_amount: coInsWithVat,
      quantity: totalQty,
      co_insurance: totalPatientShare,
      co_insurance_with_vat: coInsWithVat,
      vat_on_co_insurance: totalPatientVat,
      // credit invoice info
      insurance_credit_receivable: totalInsuranceReceivable,
      vat_on_insurance_credit_receivable: totalInsuranceReceivableVat,
      citizen_vat_exemption_insurance_credit_receivable: 0,
      net_insurance_credit_receivable: netInsReceivable,
    };

    var advanceAmt = getFixedAmount(obj?.cash_invoice_information?.credit_applied) || 0;
    var netAmt = Number(invFooterObj?.net_amount)?.toFixed(2) || 0;
    var receiptAmt = getFixedAmount(obj?.cash_invoice_information?.receipt_amount) || 0;
    var totalReceived = receiptAmt + advanceAmt;
    var pendingAmt = netAmt - totalReceived;

    var staffSpIDs = [];
    var staffObjArr = [];
    obj?.practitioners?.map((i) => {
      staffSpIDs.push(i?.specialty_id);
      staffObjArr.push({
        staff_id: i?.staff_id,
        specialty_id: i?.specialty_id,
        sub_specialty_id: i?.sub_specialty_id,
        type: i?.type || '',
        amount: netAmt / obj?.practitioners?.length,
      });
    });
    const { invType, pairTo } = handlePairTo(netAmt, customerObj, invFooterObj);
    var pShare = Number(obj?.coinsurance_patient_share || 0);
    const { soArr } = handleSelectedInvItems(newArr);
    const body = {
      id: invObj?.data,
      obj: {
        appointment_id: '',
        patient_id: obj?.patient_id,
        staff_id: '',
        sub_specialty_id: '',
        patient_type: obj?.patient_information?.bill_type,
        patient_mrn: obj?.patient_information?.patient_mrn,
        invoice_date: formattedAprDate,
        invoice_time: currentTime(),
        business_unit_id: obj?.business_unit_id,
        is_so: true,
        is_appt: false,
        invoice_service: [],
        billing: [],
        cash_customer_id: cashObj?.customer_id || '',
        ins_credit_customer_id: customerObj?.customer_id || '',
        speciality_id: staffSpIDs?.toString() || '',
        comment: '',
        payment_method: [],
        activity_log: '',
        status: 'Approved',
        advance_use: [],
        //"type": "Appointment",
        section: 'Invoice',
        invoice_type: invType,
        visit_id: obj?.visit_information?.visit_id,
        pair_to: pairTo,
        practitioners: staffObjArr,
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
          paid_status: 'Unpaid',
          credit_id: '',
          insurance_id: obj?.insurance_company_id || '',
          policy_id: obj?.policy_id || '',
          class_id: obj?.class_id || '',
          co_insurance: invFooterObj?.co_insurance || 0,
          vat_on_co_insurance: invFooterObj?.vat_on_co_insurance || 0,
          coInsurance: pShare || 0, //patient share (%) applicable
          coInsuranceMax: invFooterObj?.co_insurance || 0, //patient share (amount) applicable
          insurance_credit_receivable: invFooterObj?.insurance_credit_receivable || 0,
          vat_on_insurance_credit_receivable: invFooterObj?.vat_on_insurance_credit_receivable || 0,
          citizen_vat_exemption_insurance_credit_receivable:
            invFooterObj?.citizen_vat_exemption_insurance_credit_receivable || 0,
          net_insurance_credit_receivable: invFooterObj?.net_insurance_credit_receivable || 0,
        },
        service_order_services: soArr,
      },
    };
    console.log({ body });
    // return;
    dispatch(DirectInvApprove(body))
      .unwrap()
      .then((res) => {
        console.log('res', res);
        mainClose();
      });
  };

  const handleSelectedItems = (billArr) => {
    var mainArr = [];
    billArr?.map((i) => {
      mainArr.push({
        ...i,
        id: i?.id,
        code: i?.nphies_code || i?.other_code,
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
        diagnosis: i?.diagnosis || [],
        allow_bulk: true,
        ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
        staff_id: `${i?.staff_id}` || '',
        bill_type: i?.bill_type || 'Insurance',
        appt_qty: i?.appt_qty || 0,
      });
    });

    return { mainArr };
  };

  const handleAutoSOApprove = () => {
    var staffArr = [];
    var staffSpIDs = [];
    var primaryDoc = '';
    autoSOObj?.practitioners?.forEach((secItem) => {
      staffSpIDs.push(secItem?.specialty_id?.id);
      staffArr.push({
        staff_id: secItem?.staff_id,
        specialty_id: secItem?.specialty_id,
        sub_specialty_id: secItem?.sub_specialty_id,
        type: secItem?.type || '',
      });
      if (secItem?.staff_type?.value === 'primary') {
        primaryDoc = secItem?.staff_id?.id;
      }
    });
    var insCustomer = autoSOObj?.insurance_customer_information || null;

    const { mainArr } = handleSelectedItems(autoSOObj?.bill_services);

    const body = {
      id: autoSOObj?.id,
      obj: {
        appointment_id: '',
        patient_id: autoSOObj?.patient_id,
        patient_type: 'Insurance',
        practitioners: staffArr,
        bill_type: autoSOObj?.bill_type,
        business_unit_id: autoSOObj?.business_unit_id,
        delivery_date: autoSOObj?.delivery_date,
        create_date: formattedAprDate,
        expiry_date: autoSOObj?.expiry_date,
        create_time: currentTime(),
        gross_amt: autoSOObj?.insFooterObj?.gross_amount,
        discount_amt: autoSOObj?.insFooterObj?.discount_amount,
        before_vat_amt: autoSOObj?.insFooterObj?.net_before_vat,
        vat_amt: autoSOObj?.insFooterObj?.tax,
        vat_exempt_amt: autoSOObj?.insFooterObj?.citizen_vat_exemption,
        grand_total: autoSOObj?.insFooterObj?.net_amount,
        quantity: autoSOObj?.insFooterObj?.quantity,
        service_type: autoSOObj?.service_type,
        so_type: autoSOObj?.so_type,
        paid_status: autoSOObj?.paid_status,
        pending_total: autoSOObj?.insFooterObj?.net_amount,
        paid_total: autoSOObj?.paid_total,
        so_section: autoSOObj?.so_section,
        cash_invoice_id: autoSOObj?.cash_so_information?.id || '',
        customer_id: '', // In service order approve time we are sending empty customer id
        cash_customer_id: autoSOObj?.cash_customer_information?.id,
        ins_credit_customer_id: insCustomer?.customer_id,
        cost_center_id: '',
        warehouses_id: '',
        primary_staff_id: primaryDoc,
        speciality_id: staffSpIDs?.toString() || '',
        inv_create: 'Yes',
        status: 'Approved',
        appt_class_id: autoSOObj?.appt_class_id, // if create servie order form appointment then pass Appointment ID
        so_information: {
          net_before_vat: autoSOObj?.insFooterObj?.net_before_vat,
          tax: autoSOObj?.insFooterObj?.tax,
          citizen_vat_exemption: autoSOObj?.insFooterObj?.citizen_vat_exemption,
          net_amount: autoSOObj?.insFooterObj?.net_amount,
          credit_applied: 0,
          receipt_amount: 0,
          pending_amount: autoSOObj?.insFooterObj?.net_amount,
          // patient obj
          co_insurance: autoSOObj?.insFooterObj?.co_insurance,
          vat_on_co_insurance: autoSOObj?.insFooterObj?.vat_on_co_insurance,
          // ins obj
          insurance_credit_receivable: autoSOObj?.insFooterObj?.insurance_receivable,
          vat_on_insurance_credit_receivable: autoSOObj?.insFooterObj?.vat_on_insurance_receivable,
          net_insurance_credit_receivable: autoSOObj?.insFooterObj?.net_insurance_receivable,
          coInsurance: insCustomer?.coinsurance_patient_share,
          coInsuranceMax: insCustomer?.coinsurance_maximum,
          policy_id: insCustomer?.policy_id,
          class_id: insCustomer?.class_id,
          insurance_id: insCustomer?.insurance_id,
          credit_by_id: '',
          credit_company_id: '',
          credit_id: '',
        },
        advance_use: 0,
        bill_services: mainArr,
        is_so: true,
        type: autoSOObj?.type || '', // if create servie order form appointment then pass Appointment
        activity_log: '',
        comment: '',
        allow_auto_bulk: logedInBUObj?.setting?.allow_auto_bulk,
        performa_invoice_id: autoSOObj?.insurance_so_information?.id || '',
      },
    };
    // console.log({ body });
    // return;
    dispatch(DirectSOApprove(body))
      .unwrap()
      .then((res) => {
        if (res?.data?.success) {
          console.log('res', res);
          handleAutoInvApprove(res?.data);
        } else {
          mainClose();
        }
      });
  };
  return (
    <>
      <MuiDialog close={close} open={open} title="" size="xs">
        <Grid container spacing={2} component="form" marginTop noValidate>
          <Grid item xs={12}>
            <Typography align="center">Do you want to auto-approve service order and invoice?</Typography>
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn
              text="No"
              variant="outlined"
              type="button"
              width="5rem"
              textSize="1rem"
              onClick={() => {
                close();
                mainClose();
              }}
            />
            <MuiSubmitBtn
              text="Yes"
              variant="contained"
              type="button"
              width="5rem"
              textSize="1rem"
              onClick={() => handleAutoSOApprove()}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AutoSOInvApprovedModal;
