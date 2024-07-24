import { AccordionDetails, AccordionSummary, Grid } from '@mui/material';
import React, { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { AccordionStyle, HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { t } from 'i18next';
import SOPatientDetail from '../../components/SOPatientDetail';
import CustomerDetails from '../cash-service-order-detail/CustomerDetails';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { useSelector } from 'react-redux';
import { currentTime } from 'src/constants/helper';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ServiceOrderActivityLogs from '../../components/ServiceOrderActivityLogs';
import ServiceOrderSideModal from '../cash-service-order-side-modal';
import ServiceOrderAssignQtyModal from '../cash-service-order-detail/ServiceOrderAssignQtyModal';
import MuiTextField from 'src/components/form/MuiTextField';
import { handleServiceOrderStatus, handleSOPatient } from '../../config/ServiceOrderSlice';
import CashSOMultiPractitioners from './CashSOMultiPractitioners';
import ServiceOrderFooter from '../cash-service-order-detail/ServiceOrderFooter';
import {
  AmendServiceOrder,
  CreateServiceOrder,
  GetSingleServiceOrder,
  UpdateServiceOrder,
} from '../config/CashServiceOrderApi';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import moment from 'moment';
import { handleCashMultiStaffServices } from '../config/CashServiceOrderSlice';
import { GetSOStaff, SOStaffSp } from '../../config/ServiceOrderApi';

const CashSOMultiDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
      customer_purchase_order: '',
      order_type: '',
      delivery_date: new Date(),
      create_date: new Date(),
      create_time: currentTime(),
      warehouses_id: '',
      comment: '',
      cost_center_id: '',
      advance_amount: 0,
      receipt_amount: 0,
    },
  });

  const { splitPaymentJson } = useSelector((state) => state?.BillsPaymentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { cashMultiStaffList, footerTotalObj } = useSelector((state) => state.CashServiceOrderSlice);
  const {
    serviceOrderStatus,
    selectedItemsList,
    singleServiceOrderObj,
    totalUnallocatedAmt,
    unallocatedPaymentList,
    soPatient,
  } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0];

  const [show, setShow] = useState(false);
  const [bulkServiceModal, setBulkServiceModal] = useState(false);
  const [loading, setLoading] = useState(false);
  const [isCheckedApptQty, setCheckedApptQty] = useState(false);

  const handleSelectedItems = (selectedItem) => {
    var billArr = [];
    var Apptdate = new Date(singleServiceOrderObj?.appt_class_information?.appointment_date) > new Date('2012-01-01');
    selectedItem?.srAndPkgList?.map((i) => {
      var servicePkgObj = {
        id: singleServiceOrderObj?.status === 'Amend' ? i?.service_package_id : i?.id,
        code: i?.code,
        nphies_code: i?.nphies_code,
        other_code: i?.other_code || '',
        service_type: i?.service_type,
        english_description: i?.english_description,
        arabic_description: i?.arabic_description,
        classification: i?.classification_information?.name || i?.classification,
        sub_classification: i?.sub_classification_information?.name || i?.sub_classification,
        price: i?.price,
        gross_amount: i?.gross_amount,
        discount: i?.discount,
        discount_amount: i?.discount_amount,
        before_vat: i?.before_vat,
        vat: i?.vat,
        vat_exemption: i?.vat_exemption,
        net_amount: i?.net_amount,
        service_duration: i?.service_duration,
        tax: i?.tax_information?.precentage || i?.tax || '',
        no_of_session: i?.no_of_session || '',
        quantity: i?.quantity,
        type: i?.type,
        approval: 'No',
        allow_bulk: false,
        ins_credit_vat_exempt: '',
        staff_id: `${selectedItem?.staff_id?.id}` || '',
      };
      if (i?.type === 'Service') {
        var bulkStatus = false;
        if (id && Apptdate) {
          if (i?.quantity === i?.appt_qty || i?.quantity <= 1) {
            bulkStatus = false;
          } else {
            bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
          }
        } else {
          bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
        }
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
        servicePkgObj.allow_bulk = bulkStatus;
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
          if (id && Apptdate) {
            if (sI?.quantity === sI?.appt_qty || sI?.quantity <= 1) {
              bStatus = false;
            } else {
              bStatus = sI?.inventory_setting_information?.allow_bulk || false;
            }
          } else {
            bStatus = sI?.inventory_setting_information?.allow_bulk || false;
          }
          var innerServiceObj = {
            id: singleServiceOrderObj?.status === 'Amend' ? sI?.service_package_id : sI?.id,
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
            vat: sI?.vat,
            vat_exemption: sI?.vat_exemption,
            net_amount: sI?.net_amount,
            service_duration: sI?.service_duration,
            tax: sI?.tax_information?.precentage || sI?.tax,
            no_of_session: sI?.no_of_session || '',
            quantity: sI?.quantity,
            type: sI?.type,
            approval: 'No',
            allow_bulk: bStatus,
            service_type: sI?.service_type,
            appt_qty: sI?.appt_qty || 0,
            ins_credit_vat_exempt: '',
            staff_id: `${selectedItem?.staff_id?.id}` || '',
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
        servicePkgObj.id = singleServiceOrderObj?.status === 'Amend' ? i?.package_id : i?.id;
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

  const handleCashMultiSO = (type) => {
    var isBulkService = null;
    // if (selectedItemsList?.length <= 0) return toast.warn('Please select atleast one Item.');
    // if (type === 'Approved' && singleServiceOrderObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = selectedItemsList?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }

    if (isBulkService?.id) {
      setBulkServiceModal(true);
      setCheckedApptQty(true);
    } else {
      var staffArr = [];
      var finalItemsArr = [];
      var finalUniqueArr = [];
      cashMultiStaffList?.forEach((secItem, index) => {
        var { billArr, getUniqueOrderArr } = handleSelectedItems(secItem);
        finalItemsArr = [...finalItemsArr, ...billArr];
        finalUniqueArr = [...finalUniqueArr, ...getUniqueOrderArr];
        staffArr.push({
          staff_id: secItem?.staff_id?.id,
          specialty_id: secItem?.specialty_id?.id,
          sub_specialty_id: secItem?.sub_specialty_id?.id,
          type: secItem?.staff_type?.value || '',
        });
      });

      var body = {
        patient_id: soPatient?.patient_id?.id || '',
        patient_type: 'Cash',
        practitioners: staffArr,
        bill_type: 'Cash',
        business_unit_id: logedInBUObj?.id,
        comment: watch('comment') || '',
        delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
        create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
        create_time: watch('create_time'),
        allow_bulk: logedInBUObj?.setting?.allow_bulk,
        gross_amt: footerTotalObj?.gross_amount,
        discount_amt: footerTotalObj?.discount_amount,
        before_vat_amt: footerTotalObj?.before_vat,
        vat_amt: footerTotalObj?.vat,
        vat_exempt_amt: footerTotalObj?.citizen_vat_exemption,
        grand_total: footerTotalObj?.net_amount,
        quantity: footerTotalObj?.quantity,
        service_type: finalUniqueArr?.toString(),
        so_type: 'Cash',
        paid_status: 'Unpaid',
        pending_total: footerTotalObj?.net_amount,
        paid_total: 0,
        so_section: 'Multiple',
        so_information: {
          net_before_vat: footerTotalObj?.before_vat,
          tax: footerTotalObj?.vat,
          citizen_vat_exemption: footerTotalObj?.citizen_vat_exemption,
          net_amount: footerTotalObj?.net_amount,
          credit_applied: 0,
          receipt_amount: 0,
          pending_amount: footerTotalObj?.net_amount,
          // ins obj empty
          insurance_credit_receivable: 0,
          vat_on_insurance_credit_receivable: 0,
          net_insurance_credit_receivable: 0,
          coInsurance: 0,
          policy_id: '',
          coInsuranceMax: 0,
          class_id: '',
          insurance_id: '',
          credit_by_id: '',
          credit_company_id: '',
          credit_id: '',
        },
        advance_use: 0,
        bill_services: finalItemsArr,
      };
      if (singleServiceOrderObj?.id && singleServiceOrderObj?.status === 'Amend') {
        setLoading(true);
        body.obj.master_order_id = singleServiceOrderObj?.id;
        dispatch(AmendServiceOrder(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (approve_service_order?.add) {
                dispatch(handleServiceOrderStatus(false));
              } else {
                dispatch(handleServiceOrderStatus(true));
              }
              // handleDraftSingleApi(data?.data);
              navigate(`/billing/update-service-order/${data?.data}`);
            }
          });
      } else if (id) {
        const updateBody = {
          id: id || singleServiceOrderObj?.id,
          obj: {
            ...body,
            status: type,
            cost_center_id: watch('cost_center_id') || '',
            warehouses_id: watch('warehouses_id') || '',
            appt_class_id: singleServiceOrderObj?.appt_class_id || '',
            type: singleServiceOrderObj?.type || '',
            activity_log: 'llllloooooogggggg',
            ins_credit_customer_id: '',
            cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
            customer_id: singleServiceOrderObj?.cash_customer?.id || watch('cash_customer')?.id,
          },
        };
        setLoading(true);
        dispatch(UpdateServiceOrder(updateBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (type === 'Draft') {
                // handleDraftSingleApi(id);
                if (approve_service_order?.add) {
                  dispatch(handleServiceOrderStatus(false));
                } else {
                  dispatch(handleServiceOrderStatus(true));
                }
              } else {
                dispatch(handleSOReset());
                handleStateApi(id);
                dispatch(handleServiceOrderStatus(false));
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
        setLoading(true);
        dispatch(CreateServiceOrder(createBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (approve_service_order?.add) {
                dispatch(handleServiceOrderStatus(false));
              } else {
                dispatch(handleServiceOrderStatus(true));
              }
              handleDraftSingleApi(data?.data);
              navigate(`/billing/update-service-order/${data?.data}`);
            }
          });
      }
    }
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <CashSOMultiPractitioners />
        </Grid>
        <Grid item xs={12} md={6} lg={8}></Grid>
        <Grid item xs={12} md={6} lg={4}>
          <ServiceOrderFooter tableData={selectedItemsList} singleObjData={singleServiceOrderObj} viewOnly={viewOnly} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!serviceOrderStatus && approve_service_order?.add && id && singleServiceOrderObj?.id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                disabled={!singleServiceOrderObj?.id}
                text="save as approve"
                onClick={() => handleCashMultiSO('Approved')}
              />
            ) : (
              (serviceOrderStatus || draft_service_order?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  // disabled={loading || !serviceOrderStatus}
                  disabled={loading}
                  text="save as draft"
                  onClick={() => handleCashMultiSO('Draft')}
                />
              )
            )}
          </Grid>
        )}

        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Accounting Dimentions</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField name="cost_center" disabled={viewOnly} label={t('Cost Center')} rows={3} />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMoreIcon />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              <MuiTextField
                name="comment"
                label={t('Comment')}
                rows={3}
                disabled={viewOnly}
                multiline={true}
                changehandler={() => {
                  dispatch(handleServiceOrderStatus(true));
                }}
                control={control}
                rules={{
                  required: false,
                }}
              />
              <ServiceOrderActivityLogs />
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
      {show && <ServiceOrderSideModal open={show} close={() => setShow(false)} />}
      {bulkServiceModal && (
        <ServiceOrderAssignQtyModal
          open={bulkServiceModal}
          close={() => setBulkServiceModal(false)}
          tableData={selectedItemsList}
        />
      )}
    </>
  );
};

export default CashSOMultiDetails;
