import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { GetapptSos } from '../config/AddUpdateApptApi';
import BillingServicesPackagesModal from './appt-items-side-modal';
import ApptBillingNewServicesPackages from './appt-assigned-items/ApptBillingNewServicesPackages';
import InsApptSideModal from './insurance-appt-side-modal';
import CreditApptSideModal from './credit-appt-side-modal';
import { t } from 'i18next';
import { CreateCashServiceOrder } from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderApi';
import moment from 'moment';
import { GetCashCustomers } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';
import ApptSOTable from './appt-assigned-items/ApptSOTable';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleBillPackageService } from '../config/AddUpdateApptSlice';
import { isExpiryOrNotActive } from 'src/constants/helper';

const ApptBilling = ({ watch, viewOnly, clinical }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const {
    singlePackageServicesList,
    apptSoList,
    cheifComplaintList,
    icdCodeList,
    apptModalDetails,
    singleApptData,
    apptCalcFooter,
  } = useSelector((state) => state.AddUpdateApptSlice);
  const { cashCustomerObj, soPatient } = useSelector((state) => state?.ServiceOrderSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { appointment_services } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];

  const pType = apptModalDetails?.patient_type;

  const [show, setShow] = useState(false);
  const [insShow, setInsShow] = useState(false);
  const [creditShow, setCreditShow] = useState(false);

  const referralInformation =
    apptModalDetails.patient_type === 'Cash' ? apptModalDetails?.patient_id?.referred_by_information : null;
  const expiryOrInActive = referralInformation?.id && isExpiryOrNotActive(referralInformation);

  // console.log({ singleApptData });
  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (apptModalDetails?.patient_type === 'Cash' && !cashCustomerObj?.id) {
      dispatch(GetCashCustomers());
    }
    if (apptSoList?.length === 0) {
      dispatch(GetapptSos(singleApptData?.id));
    }
    if (singleApptData?.id && cheifComplaintList?.length === 0 && icdCodeList?.length === 0) {
      // setLoading(true);
      // dispatch(GetCodeAndComplaints(singleApptData?.id));
      // .then(() => {
      //   setLoading(false);
      // });
    }
  }, []);

  const handleAddserviceBtn = () => {
    if (pType === 'Insurance') {
      // setInsShow(true);
      setShow(true);
      // if (cheifComplaintList?.length !== 0 && icdCodeList?.length !== 0) {
      // } else {
      //   toast.warn('Please first fill above data...!');
      // }
    } else if (pType === 'Credit') {
      // setCreditShow(true);
      setShow(true);
    } else if (pType === 'Cash') {
      setShow(true);
    } else {
      console.log('something went wrong.');
    }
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
        patient_referral_id: expiryOrInActive ? null : referralInformation?.id || null,
        tax: i?.tax_information?.precentage || i?.tax || '',
        discount_type: i?.discount_type || '%',
        approval: 'No',
        approval_status: false,
        allow_bulk: true,
        ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
        staff_id: apptModalDetails?.staff_id?.id || '',
        bill_type: i?.bill_type,
      };

      if (i?.type === 'Service') {
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
        servicePkgObj.allow_bulk = true;
        servicePkgObj.appt_qty = i?.appt_qty || 0;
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
            approval: 'No',
            patient_referral_id: expiryOrInActive ? null : referralInformation?.id || null,
            approval_status: false,
            allow_bulk: true,
            appt_qty: sI?.appt_qty || 0,
            discount_type: sI?.discount_type || '%',
            ins_credit_vat_exempt: sI?.ins_credit_vat_exempt || 0,
            staff_id: apptModalDetails?.staff_id?.id || '',
            bill_type: sI?.bill_type,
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
    var soType = apptModalDetails?.patient_type === 'Cash' ? 'Cash' : 'Cash Credit';
    var pShare = 0;
    if (apptModalDetails?.patient_type === 'Cash') {
      soType = 'Cash';
      pShare = 0;
    } else if (apptModalDetails?.patient_type === 'Credit') {
      soType = 'Cash Credit';
      pShare = selectedPatientCredit?.patient_share;
    }
    const staffObj = {
      staff_id: clinical ? singleApptData?.staff_id?.id : apptModalDetails?.staff_id?.id,
      specialty_id: clinical ? singleApptData?.speciality_information?.id : apptModalDetails?.speciality_id?.id,
      sub_specialty_id:
        (clinical ? singleApptData?.sub_specialty_id?.id :apptModalDetails?.speciality_id?.sub_specialities?.length > 0 &&
          apptModalDetails?.speciality_id?.sub_specialities[0]?.id) ||
        '',
      type: apptModalDetails?.staff_type?.value || '',
    };
    const body = {
      appointment_id: singleApptData?.id,
      patient_id: clinical ? singleApptData?.patient_id : apptModalDetails?.patient_id?.id,
      patient_type: apptModalDetails?.patient_type,
      practitioners: [staffObj],
      bill_type: apptModalDetails?.patient_type,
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
      gross_amt: '',
      create_date: moment(apptModalDetails?.date).format('DD-MM-YYYY'),
      delivery_date: moment(apptModalDetails?.date).format('DD-MM-YYYY'),
      create_time: apptModalDetails?.start_time || '',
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
      ins_credit_customer_id: selectedPatientCredit?.customer_id || '',
      expiry_date: '',
      so_information: {
        net_before_vat: apptCalcFooter?.net_before_vat,
        tax: apptCalcFooter?.tax || 0,
        citizen_vat_exemption: apptCalcFooter?.citizen_vat_exemption,
        net_amount: apptCalcFooter?.net_amount,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: apptCalcFooter?.net_amount,

        // credit obj
        citizen_vat_exemption_insurance_credit_receivable: apptCalcFooter?.vat_exmpt_ins_credit_receivable || '',
        insurance_credit_receivable: apptCalcFooter?.insurance_credit_receivable || '',
        vat_on_insurance_credit_receivable: apptCalcFooter?.vat_on_insurance_credit_receivable || '',
        net_insurance_credit_receivable: apptCalcFooter?.net_insurance_credit_receivable || '',
        coInsurance: pShare || '',
        coInsuranceMax: selectedPatientCredit?.maximum_payable || '',
        credit_id: selectedPatientCredit?.credit_id || '',
        policy_id: '',
        class_id: '',
        insurance_id: '',
        credit_by_id: '',
        credit_company_id: '',
        co_insurance: apptCalcFooter?.co_insurance || '',
        vat_on_co_insurance: apptCalcFooter?.vat_on_co_insurance || '',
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
          dispatch(GetapptSos(singleApptData?.id));
        }
        
      });
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2} marginTop={0}>
        {/* <Grid item xs={12} md={6}>
          {appointment_chief_complaints?.view && <BillingCheifComplaint dataloading={loading} />}
        </Grid>
        <Grid item xs={12} md={6}>
          {appointment_diagnosis_code?.view && <BillingDiagnosisCode dataloading={loading} />}
        </Grid> */}
        <Grid item xs={12} display="flex" justifyContent="flex-end" alignItems="end">
          {appointment_services?.view && appointment_services?.add && !viewOnly && (
            <MuiSubmitBtn
              text={t('add_item')}
              variant="contained"
              type="button"
              // width="7rem"
              height="2.3rem"
              startIcon={<AddIcon />}
              onClick={() => handleAddserviceBtn()}
            />
          )}
        </Grid>
        {singlePackageServicesList?.length > 0 && (
          <>
            <Grid item xs={12}>
              <TitleWrapper>
                <HeadTitle>New Items:</HeadTitle>
              </TitleWrapper>
              {appointment_services?.view && <ApptBillingNewServicesPackages billType={pType} />}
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
          pType={pType}
          c_id={apptModalDetails?.patient_id?.country_id}
          p_gender={apptModalDetails?.patient_id?.gender}
          docArr={[apptModalDetails?.staff_id?.id]}
          isAdded={handleAdded}
          clinical={clinical}
        />
      )}
      {insShow && (
        <InsApptSideModal open={insShow} close={() => setInsShow(false)} pType={pType} isAdded={handleAdded} />
      )}
      {creditShow && (
        <CreditApptSideModal open={creditShow} close={() => setCreditShow(false)} pType={pType} isAdded={handleAdded} />
      )}

      {/* {isServiceOrderOpen && (
        <MoveToServiceOrderModal
          open={isServiceOrderOpen}
          close={() => setServiceOrderOpen(false)}
          newApt={newApt}
          type={watch('patient_type')}
          reset={handleReset}
        />
      )}
      {isApprovalOpen && (
        <MoveToApprovalModal
          open={isApprovalOpen}
          close={() => setApprovalOpen(false)}
          type={watch('patient_type')}
          reset={handleReset}
        />
      )} */}
    </>
  );
};

export default ApptBilling;
