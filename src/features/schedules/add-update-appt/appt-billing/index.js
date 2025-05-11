import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetapptSos } from '../config/AddUpdateApptApi';
import BillingServicesPackagesModal from './appt-items-side-modal';
import ApptBillingNewServicesPackages from './appt-assigned-items/ApptBillingNewServicesPackages';
import { t } from 'i18next';
import { CreateCashServiceOrder } from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderApi';
import moment from 'moment';
import { GetCashCustomers } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';
import ApptSOTable from './appt-assigned-items/ApptSOTable';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleBillPackageService } from '../config/AddUpdateApptSlice';
import { isExpiryOrNotActive } from 'src/constants/helper';
import { provider_types } from 'src/services/shared/SharedObjects';

const ApptBilling = ({ apptRelatedObj, viewOnly }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { singlePackageServicesList, apptSoList, apptModalDetails, apptCalcFooter } = useSelector(
    (state) => state.AddUpdateApptSlice
  );
  const { cashCustomerObj } = useSelector((state) => state?.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { appointment_services } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];

  const [show, setShow] = useState(false);

  const expiryOrInActive = apptRelatedObj?.referralInfo?.id && isExpiryOrNotActive(apptRelatedObj?.referralInfo);

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (
      // apptRelatedObj?.pType === 'Cash' &&
      !cashCustomerObj?.id
    ) {
      dispatch(GetCashCustomers());
    }
    // if (apptSoList?.length === 0) {
    dispatch(GetapptSos(apptRelatedObj?.apptID));
    // }
  }, []);

  const handleAddserviceBtn = () => {
    setShow(true);
  };

  const handleAdded = (value) => {
    console.log(value);
  };

  const handleSelectedItems = () => {
    var billArr = [];
    singlePackageServicesList?.map((i) => {
      var servicePkgObj = {
        ...i,
        id: i?.id,
        other_code: i?.other_code || '',
        classification: i?.classification_information?.name || i?.classification,
        sub_classification: i?.sub_classification_information?.name || i?.sub_classification,
        vat: i?.vat_amount,
        patient_referral_id: expiryOrInActive ? null : apptRelatedObj?.referralInfo?.id || null,
        tax: i?.tax_information?.precentage || i?.tax || '',
        discount_type: i?.discount_type || '%',
        approval: i?.approval || '',
        approval_status: i?.approval_status || '',
        allow_bulk: true,
        ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
        staff_id: apptRelatedObj?.staffId || '',
        bill_type: i?.bill_type,
      };

      if (i?.type === 'Service') {
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
        servicePkgObj.allow_bulk = true;
        servicePkgObj.appt_qty = i?.appt_qty || 0;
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
            ...sI,
            other_code: sI?.other_code || '',
            classification: sI?.classification_information?.name || sI?.classification,
            sub_classification: sI?.sub_classification_information?.name || sI?.sub_classification,
            vat: sI?.vat_amount,
            tax: sI?.tax_information?.precentage || sI?.tax,
            approval: sI?.approval || '',
            patient_referral_id: expiryOrInActive ? null : apptRelatedObj?.referralInfo?.id || null,
            approval_status: sI?.approval_status || '',
            allow_bulk: true,
            appt_qty: sI?.appt_qty || 0,
            discount_type: sI?.discount_type || '%',
            ins_credit_vat_exempt: sI?.ins_credit_vat_exempt || 0,
            staff_id: apptRelatedObj?.staffId || '',
            bill_type: sI?.bill_type,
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
        servicePkgObj.id = i?.id;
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
      }

      billArr.push(servicePkgObj);
    });
    var mainOrderTypeList = billArr?.map((sI) => sI?.service_type);
    const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

    return { billArr, getUniqueOrderArr };
  };

  // console.log({ apptModalDetails });

  const handleBilling = () => {
    var { billArr, getUniqueOrderArr } = handleSelectedItems();
    var soType = '';
    var pShare = 0;
    var pMaxPay = 0;
    var insCreditCustomerID = '';
    if (apptRelatedObj?.pType === 'Cash') {
      soType = 'Cash';
      pShare = 0;
      pMaxPay = 0;
    } else if (apptRelatedObj?.pType === 'Credit') {
      soType = 'Cash Credit';
      pShare = apptRelatedObj?.pCreditInfo?.patient_share;
      pMaxPay = apptRelatedObj?.pCreditInfo?.maximum_payable;
      insCreditCustomerID = apptRelatedObj?.pCreditInfo?.customer_id;
    } else if (apptRelatedObj?.pType === 'Insurance') {
      soType = 'Cash Insurance';
      pShare = apptRelatedObj?.pInsInfo?.coinsurance_patient_share;
      pMaxPay = apptRelatedObj?.pInsInfo?.coinsurance_maximum;
      insCreditCustomerID = apptRelatedObj?.pInsInfo?.customer_id;
    }
    const staffObj = {
      staff_id: apptRelatedObj?.staffId,
      specialty_id: apptRelatedObj?.spID,
      sub_specialty_id: apptRelatedObj?.subSpId,
      type: provider_types?.length > 0 ? provider_types[0]?.value : '',
    };
    const body = {
      appointment_id: apptRelatedObj?.apptID || '',
      patient_id: apptRelatedObj?.pObj?.id,
      patient_type: apptRelatedObj?.pType,
      practitioners: [staffObj],
      bill_type: apptRelatedObj?.pType,
      patient_referral:
        expiryOrInActive === false || expiryOrInActive !== undefined
          ? {
              id: apptModalDetails?.patient_id?.referred_by_information?.id,
              commission: apptModalDetails?.patient_id?.referred_by_information?.commission,
              commission_type: apptModalDetails?.patient_id?.referred_by_information?.commission_type,
            }
          : null,
      business_unit_id: logedInBUObj?.id,
      comment: '',
      create_date: apptRelatedObj?.apptDate ? moment(apptRelatedObj?.apptDate).format('DD-MM-YYYY') : '',
      delivery_date: apptRelatedObj?.apptDate ? moment(apptRelatedObj?.apptDate).format('DD-MM-YYYY') : '',
      create_time: apptRelatedObj?.apptTime || '',
      allow_bulk: logedInBUObj?.setting?.allow_bulk,
      gross_amt: apptCalcFooter?.gross_amount,
      discount_amt: apptCalcFooter?.discount_amount,
      before_vat_amt: apptCalcFooter?.net_before_vat,
      vat_amt: apptCalcFooter?.tax || 0,
      vat_exempt_amt: apptCalcFooter?.citizen_vat_exemption,
      grand_total: apptCalcFooter?.net_amount,
      quantity: apptCalcFooter?.quantity,
      service_type: getUniqueOrderArr?.toString(),
      so_type: soType,
      paid_status: 'Unpaid',
      pending_total: apptCalcFooter?.net_amount,
      paid_total: 0,
      credit_invoice_id: '', //singleCreditSOObj?.creidt_so_information?.id,
      so_section: 'Single',
      cash_customer_id: cashCustomerObj?.id || '', //singleCreditSOObj?.cash_customer_information?.id
      ins_credit_customer_id: insCreditCustomerID || '',
      expiry_date: '',
      so_information: {
        net_before_vat: apptCalcFooter?.net_before_vat,
        tax: apptCalcFooter?.tax || 0,
        citizen_vat_exemption: apptCalcFooter?.citizen_vat_exemption,
        net_amount: apptCalcFooter?.net_amount,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: apptCalcFooter?.net_amount,
        // patient obj
        co_insurance: apptCalcFooter?.co_insurance || '',
        vat_on_co_insurance: apptCalcFooter?.vat_on_co_insurance || '',

        // credit obj
        insurance_credit_receivable: apptCalcFooter?.insurance_credit_receivable || '',
        vat_on_insurance_credit_receivable: apptCalcFooter?.vat_on_insurance_credit_receivable || '',
        citizen_vat_exemption_insurance_credit_receivable: apptCalcFooter?.vat_exmpt_ins_credit_receivable || '',
        net_insurance_credit_receivable: apptCalcFooter?.net_insurance_credit_receivable || '',
        coInsurance: pShare || '',
        coInsuranceMax: pMaxPay || 0,
        credit_id: apptRelatedObj?.pCreditInfo?.credit_id || '',
        insurance_id: apptRelatedObj?.pType === 'Insurance' ? apptRelatedObj?.pInsInfo?.insurance_id : '',
        policy_id: apptRelatedObj?.pType === 'Insurance' ? apptRelatedObj?.pInsInfo?.policy_id : '',
        class_id: apptRelatedObj?.pType === 'Insurance' ? apptRelatedObj?.pInsInfo?.class_id : '',
        credit_by_id: '',
        credit_company_id: '',
      },
      advance_use: 0,
      bill_services: billArr,
      is_so: false,
    };
    // return;
    dispatch(CreateCashServiceOrder(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(
            handleBillPackageService({
              check: 'empty',
            })
          );
          dispatch(GetapptSos(apptRelatedObj?.apptID));
        }
      });
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        <Grid item xs={12} display="flex" justifyContent="flex-end" alignItems="end">
          {/* {appointment_services?.add && viewOnly && ( */}
          <MuiSubmitBtn
            text={t('add_item')}
            variant="contained"
            type="button"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddserviceBtn()}
          />
          {/* )} */}
        </Grid>
        {singlePackageServicesList?.length > 0 && (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>New Items:</HeadTitle>
              </TitleWrapper>
              {appointment_services?.view && <ApptBillingNewServicesPackages billType={apptRelatedObj?.pType} />}
            </Grid>
            <Grid item xs={12} textAlign="right">
              <Button
                variant="outlined"
                type="button"
                sx={{
                  width: '6rem',
                  height: '2.2rem',
                }}
                onClick={() => handleBilling()}
              >
                {t('save')}
              </Button>
            </Grid>
          </>
        )}
        {apptSoList?.length > 0 && (
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>Linked Orders:</HeadTitle>
            </TitleWrapper>
            <ApptSOTable />
          </Grid>
        )}
      </Grid>
      {show && (
        <BillingServicesPackagesModal
          open={show}
          close={() => setShow(false)}
          apptRelatedObj={apptRelatedObj}
          isAdded={handleAdded}
        />
      )}
    </>
  );
};

export default ApptBilling;
