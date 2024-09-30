import { Grid } from '@mui/material';
import React, { useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { CreateCashServiceOrder, UpdateCashServiceOrder, AmendCashServiceOrder } from '../config/CashServiceOrderApi';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import AddIcon from '@mui/icons-material/Add';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { handleSOReset, handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { toast } from 'react-toastify';
import ServiceOrderSideModal from '../cash-service-order-side-modal';
import moment from 'moment';
import ServiceOrderFooter from '../cash-service-order-detail/ServiceOrderFooter';
import ServiceOrderAssignQtyModal from '../cash-service-order-detail/ServiceOrderAssignQtyModal';
import CashSOPractitioners from '../cash-service-order-detail/CashSOPractitioners';
import ServiceOrderAssignedItemTable from './ServiceOrderAssignedItemTable';
import CustomerDetails from '../cash-service-order-detail/CustomerDetails';
import { LoadingButton } from '@mui/lab';
import { handleCashSOReset, setSOLoading } from '../config/CashServiceOrderSlice';

const CashSOSingleDetail = ({ control, watch, setValue, handleSODraft, handleSOView }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const { practitionerList, singleServiceOrderObj, selectedItemsList, footerTotalObj, soLoading, cashSOLogsArr } =
    useSelector((state) => state.CashServiceOrderSlice);
  const { serviceOrderStatus, soPatient } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;
  const logedInBUObj = logedinBusinessunitList?.length > 0 && logedinBusinessunitList[0];
  var isDoc = practitionerList?.find((i) => i?.staff_id?.id);
  var isSp = practitionerList?.find((i) => i?.specialty_id?.id);
  var isSaveDisable = !isDoc || !soPatient?.patient_id?.id || !selectedItemsList || selectedItemsList?.length === 0;
  // console.log({ practitionerList });

  const [show, setShow] = useState(false);
  const [bulkServiceModal, setBulkServiceModal] = useState(false);
  const [isCheckedApptQty, setCheckedApptQty] = useState(false);

  const handleAddserviceBtn = () => {
    if (!soPatient?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!isDoc) return toast.warn('Please select doctor first.');
    else if (!isSp) return toast.warn('Please select Speciality first.');
    else setShow(true);
  };

  const handleSelectedItems = () => {
    var staffIDs = practitionerList?.length > 0 && practitionerList?.map((i) => i?.staff_id?.id)?.toString();
    var billArr = [];
    selectedItemsList?.map((i) => {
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
        discount_type: i?.discount_type || '%',
        type: i?.type,
        approval: 'No',
        allow_bulk: true,
        ins_credit_vat_exempt: '',
        staff_id: staffIDs || '',
        bill_type: 'Cash',
      };
      if (i?.type === 'Service') {
        // var bulkStatus = false;
        // if (id && singleServiceOrderObj?.appt_class_id) {
        //   if (i?.quantity === i?.appt_qty || i?.quantity <= 1) {
        //     bulkStatus = false;
        //   } else {
        //     bulkStatus = i?.inventory_setting_information?.allow_bulk || false;
        //   }
        // } else {
        //   bulkStatus = true;
        // }
        servicePkgObj.order_item_id = i?.order_item_id;
        servicePkgObj.service_order_id = i?.service_order_id;
        servicePkgObj.service_type = i?.service_type;
        // servicePkgObj.allow_bulk = bulkStatus;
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
          // var bStatus = false;
          // if (id && singleServiceOrderObj?.appt_class_id) {
          //   if (sI?.quantity === sI?.appt_qty || sI?.quantity <= 1) {
          //     bStatus = false;
          //   } else {
          //     bStatus = sI?.inventory_setting_information?.allow_bulk || false;
          //   }
          // } else {
          //   bStatus = true;
          // }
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
            allow_bulk: true,
            // allow_bulk: bStatus,
            service_type: sI?.service_type,
            appt_qty: sI?.appt_qty || 0,
            discount_type: sI?.discount_type || '%',
            ins_credit_vat_exempt: '',
            staff_id: staffIDs,
            bill_type: 'Cash',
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

  const handleServiceOrder = (type) => {
    // var isBulkService = null;
    // if (selectedItemsList?.length <= 0) return toast.warn('Please select atleast one Item.');
    // if (type === 'Approved' && singleServiceOrderObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = selectedItemsList?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }

    // if (isBulkService?.id) {
    //   setBulkServiceModal(true);
    //   setCheckedApptQty(true);
    // } else {
    dispatch(setSOLoading(true));
    var staffArr = [];
    var { billArr, getUniqueOrderArr } = handleSelectedItems();
    var staffSpIDs = [];

    practitionerList?.map((i) => {
      staffSpIDs.push(i?.specialty_id?.id);
      staffArr.push({
        staff_id: i?.staff_id?.id,
        specialty_id: i?.specialty_id?.id,
        sub_specialty_id: i?.sub_specialty_id?.id,
        type: i?.staff_type?.value || '',
      });
    });
    var body = {
      appointment_id: '',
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
      before_vat_amt: footerTotalObj?.net_before_vat,
      vat_amt: footerTotalObj?.tax,
      vat_exempt_amt: footerTotalObj?.citizen_vat_exemption,
      grand_total: footerTotalObj?.net_amount,
      quantity: footerTotalObj?.quantity,
      service_type: getUniqueOrderArr?.toString(),
      so_type: 'Cash',
      paid_status: 'Unpaid',
      pending_total: footerTotalObj?.net_amount,
      paid_total: 0,
      so_section: staffArr?.length > 1 ? 'Group' : 'Single',
      customer_id: '',
      cash_customer_id: singleServiceOrderObj?.cash_customer_information?.id || watch('customer_id')?.id || '',
      ins_credit_customer_id: '',
      so_information: {
        net_before_vat: footerTotalObj?.net_before_vat,
        tax: footerTotalObj?.tax,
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
        co_insurance: footerTotalObj?.net_before_vat,
        vat_on_co_insurance: footerTotalObj?.tax,
      },
      advance_use: 0,
      bill_services: billArr,
    };
    if (singleServiceOrderObj?.id && state?.isAmendSO) {
      const amendBody = {
        id: id || singleServiceOrderObj?.id,
        obj: {
          ...body,
          master_order_id: id || singleServiceOrderObj?.id,
          status: type,
          cost_center_id: watch('cost_center_id') || '',
          warehouses_id: watch('warehouses_id') || '',
          appt_class_id: singleServiceOrderObj?.appt_class_id || '',
          type: singleServiceOrderObj?.type || '',
          activity_log: cashSOLogsArr,
          cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
        },
      };
      dispatch(AmendCashServiceOrder(amendBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            // console.log('data?.data', data?.data);
            dispatch(handleCashSOReset());
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
              },
            });
            handleSODraft(data?.data);
            setValue('comment', '');
          } else {
            dispatch(setSOLoading(false));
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
          activity_log: cashSOLogsArr,
          cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
          speciality_id: staffSpIDs?.toString() || '',
        },
      };
      dispatch(UpdateCashServiceOrder(updateBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('comment', '');
            if (type === 'Draft') {
              setValue('comment', '');
              handleSODraft(id);
            } else {
              dispatch(handleCashSOReset());
              dispatch(handleSOReset());
              handleSOView(id);
              navigate(`/billing/view-service-order/${id}`, {
                state: {
                  isView: true,
                },
              });
            }
          } else {
            dispatch(setSOLoading(false));
          }
        });
    } else {
      const createBody = {
        ...body,
        is_so: true,
      };
      dispatch(CreateCashServiceOrder(createBody))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setValue('comment', '');
            dispatch(handleCashSOReset());
            navigate(`/billing/update-service-order/${data?.data}`, {
              state: {
                status: 'Draft',
              },
            });
            handleSODraft(data?.data);
          } else {
            dispatch(setSOLoading(false));
          }
        });
    }
    // }
  };

  return (
    <>
      <Grid item xs={12} lg={6}>
        <CustomerDetails
          control={control}
          watch={watch}
          setValue={setValue}
          amendTo={singleServiceOrderObj?.ahmed_to_information}
          amendFrom={singleServiceOrderObj?.ahmed_from_information}
        />
      </Grid>
      <Grid item xs={12} lg={6}>
        <CashSOPractitioners />
      </Grid>
      <Grid item xs={12}>
        <TitleWrapper>
          <HeadTitle>{t('items')}</HeadTitle>
        </TitleWrapper>
      </Grid>
      {/* <Grid item xs={12} md={3}>
        <MuiTextField
          name="warehouses_id"
          label={t('Warehouse')}
          disabled={viewOnly}
          changehandler={() => {
            dispatch(handleServiceOrderStatus(true));
          }}
          control={control}
          rules={{
            required: false,
          }}
        />
      </Grid> */}
      <Grid item xs={12}>
        <ServiceOrderAssignedItemTable tableData={selectedItemsList} handleSOView={handleSOView} />
      </Grid>
      <Grid item xs={12}>
        {!viewOnly && service_order_add_item?.add && (
          <MuiSubmitBtn
            text={t('add_item')}
            variant="text"
            type="button"
            width="7rem"
            height="2.3rem"
            startIcon={<AddIcon />}
            onClick={() => handleAddserviceBtn()}
          />
        )}
      </Grid>
      <Grid item xs={12} md={6} lg={5} xl={8}></Grid>
      <Grid item xs={12} md={6} lg={7} xl={4}>
        <ServiceOrderFooter footerCalc={cashSingleFooterCalc(singleServiceOrderObj)} />
      </Grid>
      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add ? (
            <LoadingButton
              loading={soLoading}
              type="button"
              disabled={isSaveDisable}
              width="9rem"
              variant="contained"
              onClick={() => handleServiceOrder('Approved')}
            >
              {t('save_as_approve')}
            </LoadingButton>
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <LoadingButton
                loading={soLoading}
                type="button"
                disabled={isSaveDisable}
                width="9rem"
                variant="contained"
                onClick={() => handleServiceOrder('Draft')}
              >
                {t('save_as_draft')}
              </LoadingButton>
            )
          )}
        </Grid>
      )}
      {show && <ServiceOrderSideModal open={show} close={() => setShow(false)} doctorList={practitionerList} />}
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
export default CashSOSingleDetail;

export const cashSingleFooterCalc = (singleObj) => {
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
  console.log(creditNoteQty);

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
