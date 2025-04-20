import React, { useState } from 'react';
import { Grid } from '@mui/material';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import CreditSOAssignedItemsTable from './CreditSOAssignedItemsTable';
import { useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus, handleSOReset } from '../../config/ServiceOrderSlice';
import { t } from 'i18next';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import { useDispatch } from 'react-redux';
import { CreateCreditServiceOrder, CreditUpdateServiceOrder } from '../config/CreditServiceOrderApi';
import moment from 'moment';
import { handleCreditSOReset, setSOCreditLoading } from '../config/CreditServiceOrderSlice';
import CreditSOFooterCalc from '../credit-service-order-detail/CreditSOFooterCalc';
import CreditSOPractitioners from '../credit-service-order-detail/CreditSOPractitioners';
import { LoadingButton } from '@mui/lab';
import CreditSOSideModal from '../credit-service-order-side-modal';
import { AmendServiceOrder } from '../../config/ServiceOrderApi';

const CreditSOSingleDetail = ({ control, watch, setValue, handleSODraft, handleSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { id } = useParams();
  const { creditSelectedItems, creditSOFooterObj, practitionerList, singleCreditSOObj, soCreditLoading } = useSelector(
    (state) => state.CreditServiceOrderSlice
  );
  const { serviceOrderStatus, soPatient, cashCustomerObj } = useSelector((state) => state?.ServiceOrderSlice);
  const { selectedPatientCredit } = useSelector((state) => state.PatientSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  var isDoc = practitionerList?.find((i) => i?.staff_id?.id);
  var isSp = practitionerList?.find((i) => i?.specialty_id?.id);
  var isSaveDisable = !isDoc || !soPatient?.patient_id?.id || !creditSelectedItems || creditSelectedItems?.length === 0;
  // console.log({ cashCustomerObj });

  const [show, setShow] = useState(false);

  const handleAddserviceBtn = () => {
    if (!soPatient?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!isDoc) return toast.warn('Please select doctor first.');
    else if (!isSp) return toast.warn('Please select Speciality first.');
    else setShow(true);
  };

  const handleSelectedItems = () => {
    var billArr = [];
    creditSelectedItems?.map((i) => {
      var servicePkgObj = {
        id: singleCreditSOObj?.status === 'Amend' ? i?.service_package_id : i?.id,
        code: i?.code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
        patient_referral_id: null,
        english_description: i?.english_description,
        arabic_description: i?.arabic_description,
        classification: i?.classification_information?.name || i?.classification,
        sub_classification: i?.sub_classification_information?.name || i?.sub_classification,
        price: i?.price,
        gross_amount: i?.gross_amount,
        discount: i?.discount,
        discount_amount: i?.discount_amount,
        before_vat: i?.before_vat,
        vat: i?.vat_amount,
        vat_exemption: i?.vat_exemption,
        net_amount: i?.net_amount,
        service_duration: i?.service_duration,
        tax: i?.tax_information?.precentage || i?.tax || 0,
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        discount_type: i?.discount_type || '%',
        type: i?.type,
        approval: 'No',
        approval_status: false,
        allow_bulk: true,
        ins_credit_vat_exempt: i?.ins_credit_vat_exempt,
        staff_id: i?.staff_id?.toString() || '',
        bill_type: i?.bill_type || 'Credit',
      };

      if (i?.type === 'Service') {
        var bulkStatus = false;
        if (id && singleCreditSOObj?.appt_class_id) {
          if (i?.quantity === i?.appt_qty || i?.quantity <= 1) {
            bulkStatus = false;
          } else {
            bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
          }
        } else {
          bulkStatus = true;
        }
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
          var bStatus = false;
          if (id && singleCreditSOObj?.appt_class_id) {
            if (sI?.quantity === sI?.appt_qty || sI?.quantity <= 1) {
              bStatus = false;
            } else {
              bStatus = sI?.inventory_setting_information?.allow_bulk || false;
            }
          } else {
            bStatus = true;
          }
          var innerServiceObj = {
            id: singleCreditSOObj?.status === 'Amend' ? sI?.service_package_id : sI?.id,
            code: sI?.code,
            order_item_id: sI?.order_item_id,
            service_order_id: sI?.service_order_id,
            nphies_code: sI?.nphies_code,
            other_code: sI?.other_code || '',
            service_type: sI?.service_type,
            english_description: sI?.english_description,
            arabic_description: sI?.arabic_description,
            classification: sI?.classification_information?.name || sI?.classification,
            sub_classification: sI?.sub_classification_information?.name || sI?.sub_classification,
            price: sI?.price,
            gross_amount: sI?.gross_amount,
            patient_referral_id: null,
            discount: sI?.discount,
            discount_amount: sI?.discount_amount,
            before_vat: sI?.before_vat,
            vat: sI?.vat_amount,
            vat_exemption: sI?.vat_exemption,
            net_amount: sI?.net_amount,
            service_duration: sI?.service_duration,
            tax: sI?.tax_information?.precentage || sI?.tax,
            no_of_session: sI?.no_of_session || '',
            quantity: sI?.quantity,
            type: sI?.type,
            approval: 'No',
            approval_status: false,
            allow_bulk: true,
            service_type: sI?.service_type,
            appt_qty: sI?.appt_qty || 0,
            discount_type: sI?.discount_type || '%',
            ins_credit_vat_exempt: sI?.ins_credit_vat_exempt,
            staff_id: sI?.staff_id?.toString() || '',
            bill_type: sI?.bill_type || 'Credit',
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
        servicePkgObj.id = singleCreditSOObj?.status === 'Amend' ? i?.package_id : i?.id;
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

    return { billArr, getUniqueOrderArr };
  };

  const handleCreditSO = (type) => {
    // var isBulkService = null;
    if (creditSelectedItems?.length <= 0) return toast.warn('Please select at least one Item.');
    if (!watch('create_date')) return toast.warn('Please , select the create date');
    // commented => waheed sir (select from my package)
    // if (type === 'Approved' && singleCreditSOObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = creditSelectedItems?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }
    // else if (isBulkService?.id) {
    //   // setBulkServiceModal(true);
    //   // setCheckedApptQty(true);
    // }
    //  else {

    var { billArr, getUniqueOrderArr } = handleSelectedItems();
    var staffSpIDs = [];
    var primaryDoc = '';

    let staffArr = [];
    practitionerList?.map((i) => {
      staffSpIDs.push(i?.specialty_id?.id);
      staffArr.push({
        staff_id: i?.staff_id?.id,
        specialty_id: i?.specialty_id?.id,
        sub_specialty_id: i?.sub_specialty_id?.id,
        type: i?.staff_type?.value || '',
      });
      // if (i?.staff_type?.value === 'primary') {
      primaryDoc = i?.staff_id?.id;
      // }
    });
    const body = {
      appointment_id: '',
      patient_id: soPatient?.patient_id?.id,
      patient_type: 'Credit',
      practitioners: staffArr,
      bill_type: 'Credit',
      business_unit_id: logedInBUObj?.id,
      comment: watch('comment') || '',
      patient_referral: null,
      delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
      create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
      expiry_date: watch('expiry_date') ? moment(watch('expiry_date')).format('DD-MM-YYYY') : '',
      create_time: watch('create_time'),
      allow_bulk: logedInBUObj?.setting?.allow_bulk,
      gross_amt: creditSOFooterObj?.gross_amount,
      discount_amt: creditSOFooterObj?.discount_amount,
      before_vat_amt: creditSOFooterObj?.net_before_vat,
      vat_amt: creditSOFooterObj?.tax || 0,
      vat_exempt_amt: creditSOFooterObj?.citizen_vat_exemption,
      grand_total: creditSOFooterObj?.net_amount,
      quantity: creditSOFooterObj?.quantity,
      service_type: getUniqueOrderArr?.toString(),
      so_type: 'Cash Credit',
      paid_status: 'Unpaid',
      pending_total: creditSOFooterObj?.net_amount,
      paid_total: 0,
      credit_invoice_id: singleCreditSOObj?.creidt_so_information?.id,
      so_section: staffArr?.length > 1 ? 'Group' : 'Single',
      cash_customer_id: cashCustomerObj?.id,
      // singleCreditSOObj?.cash_customer_information?.id || ,
      ins_credit_customer_id: selectedPatientCredit?.customer_id,
      so_information: {
        net_before_vat: creditSOFooterObj?.net_before_vat,
        tax: creditSOFooterObj?.tax || 0,
        citizen_vat_exemption: creditSOFooterObj?.citizen_vat_exemption,
        net_amount: creditSOFooterObj?.net_amount,
        credit_applied: 0,
        receipt_amount: 0,
        pending_amount: creditSOFooterObj?.net_amount,

        // credit obj
        citizen_vat_exemption_insurance_credit_receivable: creditSOFooterObj?.vat_exemption_credit_receivable,
        insurance_credit_receivable: creditSOFooterObj?.credit_receivable,
        vat_on_insurance_credit_receivable: creditSOFooterObj?.vat_on_credit_receivable,
        net_insurance_credit_receivable: creditSOFooterObj?.net_credit_receivable,
        coInsurance: selectedPatientCredit?.patient_share,
        coInsuranceMax: selectedPatientCredit?.maximum_payable,
        credit_id: selectedPatientCredit?.credit_id || '',
        policy_id: '',
        class_id: '',
        insurance_id: '',
        credit_by_id: '',
        credit_company_id: '',
        co_insurance: creditSOFooterObj?.co_insurance || '',
        vat_on_co_insurance: creditSOFooterObj?.vat_on_co_insurance || '',
      },
      advance_use: 0,
      bill_services: billArr,
    };
    dispatch(setSOCreditLoading(true));

    if (singleCreditSOObj?.id && state?.isAmendSO) {
      const amendBody = {
        id: id || singleCreditSOObj?.id,
        obj: {
          ...body,
          master_order_id: id || singleCreditSOObj?.id,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: singleCreditSOObj?.appt_class_id || '',
          type: singleCreditSOObj?.type || '',
          activity_log: [],
          cash_invoice_id: singleCreditSOObj?.cash_so_information?.id || '',
          speciality_id: staffSpIDs?.toString() || '',
          primary_staff_id: primaryDoc || '',
        },
      };
      dispatch(AmendServiceOrder(amendBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleServiceOrderStatus(false));
            dispatch(handleCreditSOReset());
            handleSODraft(data?.data);
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
              },
            });
            setValue('comment', '');
          } else {
            dispatch(setSOCreditLoading(false));
          }
        });
    } else if (id) {
      const updateBody = {
        id: id || singleCreditSOObj?.id,
        obj: {
          ...body,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: singleCreditSOObj?.appt_class_id || '',
          type: singleCreditSOObj?.type || '',
          activity_log: [],
          cash_invoice_id: singleCreditSOObj?.cash_so_information?.id || '',
          speciality_id: staffSpIDs?.toString() || '',
          primary_staff_id: primaryDoc || '',
          allow_auto_bulk: logedInBUObj?.setting?.allow_auto_bulk,
          inv_create: 'No',
        },
      };
      dispatch(CreditUpdateServiceOrder(updateBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleServiceOrderStatus(false));

            if (type === 'Draft') {
              setValue('comment', '');
              handleSODraft(id);
            } else {
              dispatch(handleCreditSOReset());
              dispatch(handleSOReset());
              handleSOView(id);
              navigate(`/billing/view-service-order/${id}`, {
                state: {
                  isView: true,
                },
              });
            }
          } else {
            dispatch(setSOCreditLoading(false));
          }
        });
    } else {
      const createBody = {
        ...body,
        is_so: true,
      };
      // console.log({ createBody });
      dispatch(CreateCreditServiceOrder(createBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(handleServiceOrderStatus(false));

            setValue('comment', '');
            dispatch(handleCreditSOReset());
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
              },
            });
            handleSODraft(data?.data);
          } else {
            dispatch(setSOCreditLoading(false));
          }
        });
    }
    // }
  };

  return (
    <>
      <Grid item xs={12} lg={6}>
        <CreditSOPractitioners />
      </Grid>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Items')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      {/* <Grid item xs={12} md={3}>
              <MuiTextField
                name="warehouses_id"
                label={t('Warehouse')}
                disabled={viewOnly}
                changehandler={() => {
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
            </Grid> */}
      <Grid item xs={12}>
        <CreditSOAssignedItemsTable tableData={creditSelectedItems} handleSOView={handleSOView} />
      </Grid>
      <Grid item xs={12}>
        {!viewOnly && service_order_add_item?.add && (
          <MuiSubmitBtn
            text="Add Item"
            variant="text"
            type="button"
            width="7rem"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddserviceBtn()}
          />
        )}
      </Grid>
      <CreditSOFooterCalc />
      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add ? (
            <LoadingButton
              loading={soCreditLoading}
              type="button"
              disabled={isSaveDisable}
              width="9rem"
              variant="contained"
              onClick={() => handleCreditSO('Approved')}
            >
              {t('save_as_approve')}
            </LoadingButton>
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <LoadingButton
                loading={soCreditLoading}
                type="button"
                disabled={isSaveDisable}
                width="9rem"
                variant="contained"
                onClick={() => handleCreditSO('Draft')}
              >
                {t('save_as_draft')}
              </LoadingButton>
            )
          )}
        </Grid>
      )}
      {show && <CreditSOSideModal open={show} close={() => setShow(false)} doctorList={practitionerList} />}
    </>
  );
};

export default CreditSOSingleDetail;

export const CreditSingleFooterCalc = (singleObj) => {
  var availed_amt = 0;
  var balance_amt = 0;
  var availed_sess = 0;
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
      var singlePrice = parseFloat(item?.net_amount) / parseFloat(item?.quantity);
      // availed amount=> based on appointment invoice qty
      const singleAvailAmt = Number(item?.consume_quantity || 0) - Number(item?.credit_note_qty || 0);
      availed_sess += singleAvailAmt;
      availed_amt += singleAvailAmt * singlePrice;
      // for patient balance => based on invoice (no link with appointment koi laan dan ni)
      var inv_availed_sess = Number(item?.inv_quantity || 0) - Number(item?.credit_note_qty || 0);
      inv_availed_amt += inv_availed_sess * singlePrice;
    } else {
      item?.services?.length > 0 &&
        item?.services?.map((innerItem) => {
          var singlePrice = parseFloat(innerItem?.net_amount) / parseFloat(innerItem?.quantity);
          // availed amount=> based on appointment invoice qty
          const singleAvailAmt = Number(innerItem?.consume_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
          availed_sess += singleAvailAmt;
          availed_amt += singleAvailAmt * singlePrice || 0;
          // for patient balance => based on invoice (no link with appointment koi laan dan ni)
          var inv_availed_sess = Number(innerItem?.inv_quantity || 0) - Number(innerItem?.credit_note_qty || 0);
          inv_availed_amt += inv_availed_sess * singlePrice || 0;
        });
    }
  });
  balance_amt = parseFloat(singleObj?.grand_total) - availed_amt;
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
  return { availed_sess, availed_amt, balance_amt, amtnew, pendingTotal, recPaid };
};
