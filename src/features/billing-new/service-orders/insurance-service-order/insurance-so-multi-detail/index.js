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

const InsuranceSOMultiDetail = ({ watch, handleInsSODraft, handleInsSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { selectedPatientInsurance } = useSelector((state) => state.PatientSlice);
  const { insDocsWithItems, insSOFooterObj, insSOObj, soInsLoading, insSOLogsArr, provisionalDiagnosisArr, aprGLen } =
    useSelector((state) => state.ServiceOrderInsuranceSlice);
  const { soPatient, serviceOrderStatus, cashCustomerObj } = useSelector((state) => state.ServiceOrderSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList && logedinBusinessunitList.length > 0 && logedinBusinessunitList[0];
  var isSaveDisable =
    !soPatient?.patient_id?.id || !insDocsWithItems[0]?.staff_id || !insDocsWithItems[0]?.srAndPkgList?.length > 0;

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
        code: i?.code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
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
        tax: i?.tax_information?.precentage || i?.tax || '',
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
        servicePkgObj.approval_status = id
          ? i?.approval_status
          : i?.approval_status === 'Yes'
            ? 'Pending'
            : 'Not Required';
        servicePkgObj.approval = id ? i?.approval : i?.approval_status;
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
            tax: sI?.tax_information?.precentage || sI?.tax,
            no_of_session: sI?.no_of_session || '',
            quantity: sI?.quantity,
            type: 'Service',
            approval: id ? sI?.approval : sI?.approval_status || '',
            approval_status: id ? sI?.approval_status : sI?.approval_status === 'Yes' ? 'Pending' : 'Not Required',
            allow_bulk: true,
            appt_qty: sI?.appt_qty || 0,
            discount_type: sI?.discount_type || '%',
            ins_credit_vat_exempt: i?.ins_credit_vat_exempt || 0,
            staff_id: `${selectedItem?.staff_id?.id}` || '',
            bill_type: i?.bill_type,
            diagnosis: diagArr || [],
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
    if (isEmptySec) return toast.warn('Please fill section data.');
    else if (isDCode) return toast.warn('Please attach atleast one diagnosis.');
    else if (!watch('cheifComplaint')) return toast.warn('Please add chief Complaint.');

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
      comment: watch('comment') || '',
      delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
      create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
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
      pending_total: 0,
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
        pending_amount: 0,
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
        co_insurance: insSOFooterObj?.net_before_vat,
        vat_on_co_insurance: insSOFooterObj?.tax,
      },
      advance_use: 0,
      bill_services: finalItemsArr,
      status: type,
    };
    // console.log({ body });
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
        },
      };
      dispatch(UpdateInsSO(updateBody))
        .unwrap()
        .then(({ data }) => {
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

  // console.log({ insDocsWithItems });

  return (
    <>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('Items')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      <Grid item xs={12}>
        <InsuranceAssignedItemsWithDocs />
      </Grid>
      <InsuranceSOFooterCalc insSOFooterObj={insSOFooterObj} />
      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add ? (
            <LoadingButton
              loading={soInsLoading}
              type="button"
              disabled={isSaveDisable} //aprGLen > 0 ||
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
    </>
  );
};

export default InsuranceSOMultiDetail;
