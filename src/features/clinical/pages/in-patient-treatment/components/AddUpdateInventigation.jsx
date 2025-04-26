import React, { useEffect, useRef, useState } from 'react';
import { Button, Grid, Box, Tab, Tabs } from '@mui/material';
import SelectedPatientService from './utils/patientServiceUtils/SelectedPatientService';
import ServicesPackagesSideModal from './utils/patientServiceUtils/ServicesPackagesSideModal';
import { useSelector } from 'react-redux';
import { CreateCashServiceOrder } from 'src/features/billing-new/service-orders/cash-service-order/config/CashServiceOrderApi';
import { t } from 'i18next';
import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { useDispatch } from 'react-redux';
import { useLocation } from 'react-router-dom';
import moment from 'moment';
import { GetCashCustomers } from 'src/features/billing-new/service-orders/config/ServiceOrderApi';
import { TabPanel } from 'src/components/ui/TabPanel';
import { tabBox } from 'src/services/shared/sharedStyle';
import { useForm } from 'react-hook-form';
import ApptBilling from 'src/features/schedules/add-update-appt/appt-billing';
import ApptMyPackages from 'src/features/schedules/add-update-appt/appt-my-packages';
import { ViewSingleAppt } from 'src/features/schedules/add-update-appt/config/AddUpdateApptApi';

const AddUpdateInventigation = ({ setIsDraft, disabledStatus }) => {
  const dispatch = useDispatch();
  const fetchRef = useRef(false);
  const { hash, pathname } = useLocation();
  const aptId = pathname?.split('/')[3];
  const patientId = pathname?.split('/')[4];
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { SingleAptClinicObj, selectedServicesAndPackages } = useSelector((state) => state.ClinicalSlice);
  const logedInBUObj = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0];
  const [customerID, setCustomerID] = useState('');

  const { apptModalDetails, singleApptData, apptModal, calSlotObj, aptViewFrom, apptStatusList, apptServiceTypeList } = useSelector((state) => state.AddUpdateApptSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);
   const {
     appointment,
     appointment_invoice,
     appointment_receipt,
     appointment_billing,
     appointment_activity_log,
     appointment_information,
     patient_creditor_information,
     patient_insurance_information,
   } = roleHasPermissionList;
  const [select, setSelect] = useState(0);

  const { handleSubmit, control, reset, setValue, watch, getValues, formState, setError, clearErrors } = useForm({
      
  });  
  
  const statusObj = apptStatusList?.find((i) => i?.id == singleApptData?.appointment_status);
  let isapptEdit = !appointment_information?.edit || statusObj?.no_edit;

  console.log(apptModalDetails,"apptModalDetails");
  console.log(singleApptData,"singleApptData");
  

  useEffect(() => {
    // if (fetchRef.current) return;
    // fetchRef.current = true;
    // dispatch(GetCashCustomers())
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //       setCustomerID(data?.data);
    //     }
    //   });
    dispatch(ViewSingleAppt(aptId));
  }, []);

  // const handleClinicalBills = () => {
  //   var sArr = [];
  //   var grandQty = 0;
  //   var grandGross = 0;
  //   var grandDiscAmt = 0;
  //   var grandBeforeVatAmt = 0;
  //   var grandVatAmt = 0;
  //   var grandVatExmptAmt = 0;
  //   var grandTotal = 0;
  //   selectedServicesAndPackages?.map((i) => {
  //     if (i.status == 'Approved') {
  //       return;
  //     }
  //     var taxCountryId = i?.tax_information?.exclude_nationality
  //       ?.split(',')
  //       ?.find((x) => x == SingleAptClinicObj?.country_id);
  //     var servicePkgObj = { ...i };
  //     var iPrice = parseFloat(i?.price) || 0;
  //     var iQty = parseFloat(i?.quantity) || 0;
  //     var iDisc = parseFloat(i?.discount) || 0;
  //     // var iDiscAmt = parseFloat(i?.discount_amount);
  //     var iTax = parseFloat(i?.tax_information?.precentage) || 0;

  //     var sGrossAmt = getGrossAmount(iQty, iPrice);
  //     var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
  //     var sNetBeforeVat = sGrossAmt - sDiscAmt;
  //     var sVatAmt = (sNetBeforeVat / 100) * iTax;
  //     var sVatExmpt = taxCountryId ? sVatAmt : 0;
  //     var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

  //     var servicePkgObj = {
  //       id: i?.id,
  //       code: i?.code,
  //       nphies_code: i?.nphies_code,
  //       other_code: i?.other_code || '',
  //       service_type: i?.service_type,
  //       english_description: i?.english_description,
  //       arabic_description: i?.arabic_description,
  //       classification: i?.classification_information?.name,
  //       sub_classification: i?.sub_classification_information?.name,
  //       price: i?.price,
  //       gross_amount: sGrossAmt,
  //       discount: i?.discount,
  //       discount_amount: sDiscAmt,
  //       before_vat: sNetBeforeVat,
  //       vat: sVatAmt,
  //       vat_exemption: sVatExmpt,
  //       net_amount: sNetAmt,
  //       service_duration: i?.service_duration || '',
  //       tax: i?.tax_information?.precentage || '',
  //       no_of_session: i?.no_of_session || '',
  //       discount_type: i?.discount_type || '%',
  //       quantity: i?.quantity,
  //       type: i?.type || '',
  //       approval: 'No',
  //       approval_status: false,
  //       ins_credit_vat_exempt: '',
  //       allow_bulk: i?.inventory_setting_information?.allow_bulk || false,
  //       staff_id: SingleAptClinicObj?.staff_id,
  //       bill_type: 'Cash',
  //     };
  //     if (i?.type === 'Service') {
  //       servicePkgObj.service_type = i?.service_type;
  //       grandQty += i?.quantity;
  //       grandGross += sGrossAmt;
  //       grandDiscAmt += sDiscAmt;
  //       grandBeforeVatAmt += sNetBeforeVat;
  //       grandVatAmt += sVatAmt;
  //       grandVatExmptAmt += sVatExmpt;
  //       grandTotal += sNetAmt;
  //     } else {
  //       var pkgPrice = 0;
  //       var pkgNetAmt = 0;
  //       var pkgGross = 0;
  //       var pkgBeforeVat = 0;
  //       var pkgDiscAmt = 0;
  //       var pkgVatExmpt = 0;
  //       var pkgVatAmt = 0;
  //       var pkgServices = [];
  //       var orderTypeList = i?.services?.map((sI) => {
  //         var taxCountryId = sI?.tax_information?.exclude_nationality
  //           ?.split(',')
  //           ?.find((x) => x == SingleAptClinicObj?.country_id);
  //         var sIPrice = parseFloat(sI?.price);
  //         var sIQty = parseFloat(sI?.quantity);
  //         var sIDisc = parseFloat(sI?.discount);
  //         var iTax = parseFloat(sI?.tax_information?.precentage);

  //         var newQty = iQty * sIQty;
  //         var newGrossAmount = getGrossAmount(newQty, sIPrice);
  //         var newDiscAmt = getDiscountAmount(sIDisc, newQty, sIPrice);
  //         // var newDiscAmt = iQty * sI?.discount_amount;
  //         var newBeforeVat = newGrossAmount - newDiscAmt;
  //         var newVatAmount = (newBeforeVat / 100) * iTax;
  //         var newVatExmpt = taxCountryId ? newVatAmount : 0;
  //         var newNetAmt = newBeforeVat + newVatAmount - newVatExmpt;

  //         var innerServiceObj = {
  //           id: sI?.id,
  //           code: sI?.code,
  //           nphies_code: sI?.nphies_code,
  //           other_code: sI?.other_code || '',
  //           service_type: sI?.service_type,
  //           english_description: sI?.english_description,
  //           arabic_description: sI?.arabic_description,
  //           classification: sI?.classification_information?.name,
  //           sub_classification: sI?.sub_classification_information?.name,
  //           price: sIPrice,
  //           gross_amount: newGrossAmount,
  //           discount: sI?.discount,
  //           discount_amount: newDiscAmt,
  //           before_vat: newBeforeVat,
  //           vat: newVatAmount,
  //           vat_exemption: newVatExmpt,
  //           net_amount: newNetAmt,
  //           service_duration: sI?.service_duration || '',
  //           tax: sI?.tax_information?.precentage || '',
  //           no_of_session: sI?.no_of_session || '',
  //           quantity: newQty,
  //           type: sI?.type || '',
  //           discount_type: sI?.discount_type || '%',
  //           approval: 'No',
  //           approval_status: false,
  //           ins_credit_vat_exempt: '',
  //           allow_bulk: sI?.inventory_setting_information?.allow_bulk || false,
  //           staff_id: SingleAptClinicObj?.staff_id,
  //           bill_type: 'Cash',
  //         };

  //         pkgServices.push(innerServiceObj);

  //         pkgPrice += sIPrice;
  //         pkgNetAmt += newNetAmt;
  //         pkgGross += newGrossAmount;
  //         pkgBeforeVat += newBeforeVat;
  //         pkgDiscAmt += newDiscAmt;
  //         pkgVatExmpt += newVatExmpt;
  //         pkgVatAmt += newVatAmount;

  //         grandQty += newQty;
  //         grandGross += newGrossAmount;
  //         grandDiscAmt += newDiscAmt;
  //         grandBeforeVatAmt += newBeforeVat;
  //         grandVatAmt += newVatAmount;
  //         grandVatExmptAmt += newVatExmpt;
  //         grandTotal += newNetAmt;
  //         return sI?.service_type;
  //       });
  //       const uniqueArray = [...new Set(orderTypeList)];
  //       servicePkgObj.price = pkgPrice;
  //       servicePkgObj.net_amount = pkgNetAmt;
  //       servicePkgObj.gross_amount = pkgGross;
  //       servicePkgObj.before_vat = pkgBeforeVat;
  //       servicePkgObj.discount_amount = pkgDiscAmt;
  //       servicePkgObj.vat_exemption = pkgVatExmpt;
  //       servicePkgObj.vat = pkgVatAmt;
  //       servicePkgObj.services = pkgServices;
  //       servicePkgObj.start_date = i?.start_date;
  //       servicePkgObj.end_date = i?.end_date;
  //       servicePkgObj.service_type = uniqueArray?.toString();
  //     }
  //     sArr.push(servicePkgObj);
  //   });

  //   var mainOrderTypeList = sArr?.map((sI) => sI?.service_type);
  //   const getUniqueOrderArr = [...new Set(mainOrderTypeList)];

  //   var staffArr = [
  //     {
  //       staff_id: SingleAptClinicObj?.staff_id,
  //       specialty_id: SingleAptClinicObj?.speciality_id,
  //       sub_specialty_id: SingleAptClinicObj?.sub_specialty_id,
  //       type: '',
  //     },
  //   ];

  //   const body = {
  //     appointment_id: aptId,
  //     patient_id: patientId,
  //     patient_type: 'Cash',
  //     practitioners: staffArr,
  //     bill_type: 'Cash',
  //     business_unit_id: logedInBUObj?.id,
  //     comment: '',
  //     delivery_date: null,
  //     create_date: moment(new Date()).format('DD-MM-YYYY'),
  //     create_time: '',
  //     allow_bulk: logedInBUObj?.setting?.allow_bulk,
  //     gross_amt: grandGross || 0,
  //     discount_amt: grandDiscAmt || 0,
  //     before_vat_amt: grandBeforeVatAmt || 0,
  //     vat_amt: grandVatAmt || 0,
  //     vat_exempt_amt: grandVatExmptAmt || 0,
  //     grand_total: grandTotal || 0,
  //     quantity: grandQty || 0,
  //     so_type: 'Cash',
  //     paid_status: 'Unpaid',
  //     pending_total: 0,
  //     paid_total: 0,
  //     so_section: 'Single',
  //     service_type: getUniqueOrderArr?.toString(),
  //     so_information: {
  //       net_before_vat: grandBeforeVatAmt || 0,
  //       tax: grandVatAmt || 0,
  //       citizen_vat_exemption: grandVatExmptAmt || 0,
  //       net_amount: grandTotal || 0,
  //       credit_applied: 0,
  //       receipt_amount: 0,
  //       pending_amount: grandTotal || 0,
  //       insurance_credit_receivable: 0,
  //       vat_on_insurance_credit_receivable: 0,
  //       net_insurance_credit_receivable: 0,
  //       coInsurance: 0,
  //       policy_id: '',
  //       coInsuranceMax: 0,
  //       class_id: '',
  //       insurance_id: '',
  //       credit_by_id: '',
  //       credit_company_id: '',
  //       credit_id: '',
  //       co_insurance: grandBeforeVatAmt || 0,
  //       vat_on_co_insurance: grandVatAmt || 0,
  //     },
  //     bill_services: sArr,
  //     // added 09-10-24
  //     cash_customer_id: customerID?.id || '',
  //     ins_credit_customer_id: '',
  //   };
  //   console.log({ body });
  //   // return;
  //   dispatch(CreateCashServiceOrder(body));
  //   // .unwrap()
  //   // .then(({ data }) => {});
  // };
  const handleChange = (value, newValue) => {
    const tabText = value?.target?.innerText;
   if (tabText === 'Billing') {
      // handleBillTab();
    } else if (tabText === 'My Packages') {
    }
    setSelect(newValue);
  };

  const tabs = [
      {
        label: t('billing'),
        TabPanel: singleApptData && <ApptBilling watch={watch} viewOnly={isapptEdit} clinical={true}/>,
        // isShow: is_billing(),
        isShow: true,
      },
      {
        label: t('My Packages'),
        TabPanel: singleApptData && <ApptMyPackages watch={watch} viewOnly={isapptEdit} clinical={true}/>,
        // isShow: is_billing(),
        isShow: true
      },
    ];
    
  return (
    <>
      {/* <Grid container spacing={2} marginTop={2}>
        <Grid item xs={12} textAlign="right">
          {!disabledStatus && <ServicesPackagesSideModal setIsDraft={setIsDraft} />}
        </Grid>
        <Grid item xs={12}>
          <SelectedPatientService setIsDraft={setIsDraft} disabledStatus={disabledStatus} />
        </Grid>
        <Grid item xs={12} textAlign="right">
          <Button
            variant="outlined"
            type="button"
            disabled={selectedServicesAndPackages.length === 0}
            sx={{
              width: '6rem',
              height: '2.2rem',
            }}
            onClick={() => handleClinicalBills()}
          >
            {t('save')}
          </Button>
        </Grid>
      </Grid> */}

      <Box sx={tabBox}>
        <Tabs value={select} onChange={handleChange} aria-label="simple appt">
          {tabs
            ?.filter((j) => j?.isShow)
            ?.map((v, i) => (
              <Tab label={v?.label} value={i} />
            ))}
        </Tabs>
      </Box>
      {tabs
        ?.filter((j) => j?.isShow)
        ?.map((v, i) => (
          <TabPanel value={select} index={i}>
            {v?.TabPanel}
          </TabPanel>
        ))}
    </>
  );
};

export default AddUpdateInventigation;
