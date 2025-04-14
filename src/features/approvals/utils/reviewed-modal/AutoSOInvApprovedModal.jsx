import React from 'react';
import { Grid, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import { DirectInvApprove, DirectSOApprove } from '../../config/ApprovalApi';
import { serviceOrderInsCalc } from '../../../billing-new/service-orders/insurance-service-order/utils';

const AutoSOInvApprovedModal = ({ open, close, mainClose }) => {
  const dispatch = useDispatch();
  const { autoSOObj } = useSelector((state) => state.ApprovalSlice);

  const handleSelectedItems = (billArr) => {
    var mainArr = [];
    mainArr?.map((i) => {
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
        diagnosis: diagArr || [],
        allow_bulk: true,
        ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
        staff_id: `${i?.staff_id}` || '',
        bill_type: i?.bill_type || 'Insurance',
      });
    });

    return { mainArr };
  };

  const handleAutoSOAnInvApprove = () => {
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

    var billArr = [];
    autoSOObj?.bill_services?.forEach((i) => {
      if (i?.type === 'Service') {
        billArr.push({
          ...i,
          discount: i?.implement_discount,
          discount_amount: i?.implement_discount_amount,
        });
      } else {
        var pArr = [];
        i?.services?.map((pItem) => {
          pArr.push({
            ...pItem,
            discount: pItem?.implement_discount,
            discount_amount: pItem?.implement_discount_amount,
          });
        });
        billArr.push({
          ...i,
          diagnosis: i?.services?.length > 0 ? i?.services[0]?.diagnosis : [],
          services: pArr,
        });
      }
    });
    var c_id = '';
    var coInsMax = autoSOObj?.insurance_customer_information?.coinsurance_maximum;
    var coInsPatientShare = autoSOObj?.insurance_customer_information?.coinsurance_patient_share;
    var type = autoSOObj?.patient_information?.id_type;

    const { newArr } = serviceOrderInsCalc(billArr, c_id, coInsPatientShare, coInsMax, type);
    const { mainArr } = handleSelectedItems(newArr);
    console.log({ mainArr });

    const body = {
      appointment_id: '',
      patient_id: autoSOObj?.patient_id,
      patient_type: 'Insurance',
      practitioners: staffArr,
      bill_type: autoSOObj?.bill_type,
      business_unit_id: autoSOObj?.business_unit_id,
      delivery_date: autoSOObj?.delivery_date,
      create_date: autoSOObj?.create_date,
      expiry_date: autoSOObj?.expiry_date,
      create_time: null,
      gross_amt: autoSOObj?.gross_amt,
      discount_amt: autoSOObj?.discount_amt,
      before_vat_amt: autoSOObj?.before_vat_amt,
      vat_amt: autoSOObj?.vat_amt,
      vat_exempt_amt: autoSOObj?.vat_exempt_amt,
      grand_total: autoSOObj?.grand_total,
      quantity: autoSOObj?.quantity,
      service_type: autoSOObj?.service_type,
      so_type: autoSOObj?.so_type,
      paid_status: autoSOObj?.paid_status,
      pending_total: autoSOObj?.pending_total,
      paid_total: autoSOObj?.paid_total,
      so_section: autoSOObj?.so_section,
      customer_id: '', // In service order approve time we are sending empty customer id
      cash_customer_id: autoSOObj?.cash_customer_information?.id,
      ins_credit_customer_id: insCustomer?.customer_id,
      cost_center_id: '',
      warehouses_id: '',
      primary_staff_id: primaryDoc,
      speciality_id: staffSpIDs?.toString() || '',
      inv_create: 'Yes',
      appt_class_id: autoSOObj?.appt_class_id, // if create servie order form appointment then pass Appointment ID
      so_information: {
        net_before_vat: autoSOObj?.before_vat_amt,
        tax: autoSOObj?.vat_amt,
        citizen_vat_exemption: 0,
        net_amount: autoSOObj?.grand_total,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: 0,
        insurance_credit_receivable: autoSOObj?.insurance_so_information?.insurance_receivable,
        vat_on_insurance_credit_receivable: autoSOObj?.insurance_so_information?.vat_on_insurance_receivable,
        net_insurance_credit_receivable: autoSOObj?.insurance_so_information?.net_insurance_receivable,
        coInsurance: insCustomer?.coinsurance_patient_share,
        coInsuranceMax: insCustomer?.coinsurance_maximum,
        policy_id: insCustomer?.policy_id,
        class_id: insCustomer?.class_id,
        insurance_id: insCustomer?.insurance_id,
        credit_by_id: '',
        credit_company_id: '',
        credit_id: '',
        co_insurance: autoSOObj?.cash_so_information?.co_insurance,
        vat_on_co_insurance: autoSOObj?.cash_so_information?.vat_on_co_insurance,
      },
      advance_use: 0,
      bill_services: mainArr,
      is_so: true,
      type: '', // if create servie order form appointment then pass Appointment
      activity_log: '',
      comment: '',
    };
    console.log({ body });
    // return;
    dispatch(DirectSOApprove(body))
      .unwrap()
      .then((res) => {
        console.log('res', res);

        // dispatch(DirectInvApprove(body))
        //   .unwrap()
        //   .then((res) => {
        //     console.log('res', res);
        //   });
      });
    // mainClose();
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
              onClick={() => handleAutoSOAnInvApprove()}
            />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

export default AutoSOInvApprovedModal;
