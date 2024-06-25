import { Grid } from '@mui/material';
import React, { useState } from 'react';
import SOPatientDetail from '../../components/SOPatientDetail';
import { useForm } from 'react-hook-form';
import { useLocation } from 'react-router-dom';
// import CustomerDetails from '../../cash-service-order/cash-service-order-detail/CustomerDetails';
import CreditCustomerDetails from './CreditCustomerDetails';
import CreditSOAssignedItemsTable from './CreditSOAssignedItemsTable';
import { useSelector } from 'react-redux';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { handleServiceOrderStatus } from '../../config/ServiceOrderSlice';
import { t } from 'i18next';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import AddIcon from '@mui/icons-material/Add';
import { toast } from 'react-toastify';
import ServiceOrderSideModal from '../../cash-service-order/cash-service-order-side-modal';
import CreditSOSideModal from '../credit-service-order-side-modal';
import CreditSOFooterCalc from './CreditSOFooterCalc';
import { useDispatch } from 'react-redux';
import { CreateServiceOrder } from '../config/CreditServiceOrderApi';

const CreditServiceOrderMain = () => {
  const { state } = useLocation();
  const dispatch = useDispatch();
  const viewOnly = state?.isView;
  const { creditSelectedItems, creditSOFooterObj } = useSelector((state) => state.CreditServiceOrderSlice);
  const { fetchObj, serviceOrderStatus } = useSelector((state) => state?.ServiceOrderSlice);

  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { draft_service_order, approve_service_order, service_order_add_item } = roleHasPermissionList;

  const [show, setShow] = useState(false);

  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      customer_id: '',
      date: new Date(),
    },
  });
  const handleAddserviceBtn = () => {
    if (!fetchObj?.patient_id?.id) return toast.warn('Please select patient first.');
    else if (!fetchObj?.staff_id?.id) return toast.warn('Please select doctor first.');
    else setShow(true);
  };

  const handleAdded = (value) => {
    dispatch(handleServiceOrderStatus(value));
  };

  const handleCreditSO = (type) => {
    if (creditSelectedItems?.length <= 0) return toast.warn('Please select at least one Item.');
    var advanceAmt = parseFloat(0) || 0;
    var netAmt = parseFloat(creditSOFooterObj?.net_amount) || 0;
    var receiptAmt = parseFloat(watch('receipt_amount')) || 0;
    var diffAmt = netAmt - receiptAmt;
    var totalReceived = receiptAmt + advanceAmt;
    var pendingAmt = netAmt - totalReceived;
    var paidStatus =
      totalReceived === 0
        ? 'Unpaid'
        : totalReceived < netAmt
          ? 'Partially Paid'
          : totalReceived === netAmt
            ? 'Paid'
            : '';
    var modeArr = [];
    var isFilled = [];
    var modeAmtSum = splitPaymentJson.reduce((a, c) => a + parseFloat(c?.amount), 0);
    var isBulkService = null;
    // if (type === 'Approved' && singleServiceOrderObj?.appt_class_id && !isCheckedApptQty) {
    //   isBulkService = insSelectedItems?.find(
    //     (i) => i?.inventory_setting_information?.allow_bulk || i?.services?.length > 0
    //   );
    // }
    splitPaymentJson?.map((i) => {
      if (!i?.mode_of_payment?.type || !i?.amount || (!i?.trans_id && i?.mode_of_payment?.type !== 'Cash')) {
        isFilled.push(true);
      } else {
        modeArr.push({
          id: i?.id || '',
          payment_mode_id: i?.mode_of_payment?.id,
          payment_method: i?.mode_of_payment?.mode,
          payment_transaction_id: i?.trans_id,
          amount: parseFloat(i?.amount),
        });
      }
      return i.mode_of_payment?.mode;
    });
    if (!fetchObj?.specialty_id?.id) toast.warn('Please select speciality');
    else if (diffAmt < advanceAmt) toast.warn('Please adjust your advance amount');
    else if (isFilled?.length > 0 && receiptAmt > 0) toast.warn('Payment mode fields should not be empty.');
    else if (modeAmtSum > 0 && receiptAmt <= 0) toast.warn('Payment mode amount incorrect.');
    else if (modeAmtSum !== receiptAmt && receiptAmt > 0) toast.warn('Payment mode amount incorrect.');
    else if (isBulkService?.id) {
      // setBulkServiceModal(true);
      // setCheckedApptQty(true);
    } else {
      var { billArr, getUniqueOrderArr } = handleSelectedItems();
      var usedAdvance = [];
      // unallocatedPaymentList?.map((item) => {
      //   if (Number(item?.allocate_amount) > 0) {
      //     usedAdvance.push({
      //       ...item,
      //       allocate_amount: parseFloat(item?.allocate_amount),
      //     });
      //   }
      // });
      // const body = {
      //   id: id || singleServiceOrderObj?.id,
      //   obj: {
      //     ins_credit_customer_id: '',
      //     cash_invoice_id: singleServiceOrderObj?.cash_so_information?.id || '',
      //     patient_id: singleServiceOrderObj?.patient_id || fetchObj?.patient_id?.id,
      //     patient_type: 'Cash',
      //     specialty_id: fetchObj?.specialty_id?.id,
      //     sub_specialty_id: fetchObj?.sub_specialty_id?.id,
      //     staff_id: fetchObj?.staff_id?.id,
      //     bill_type: 'Cash',
      //     business_unit_id: logedInBUObj?.id,
      //     comment: watch('comment') || '',
      //     activity_log: 'llllloooooogggggg',
      //     delivery_date: moment(new Date()).format('DD-MM-YYYY'),
      //     create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
      //     create_time: watch('create_time'),
      //     allow_bulk: logedInBUObj?.setting?.allow_bulk,
      //     customer_id: singleServiceOrderObj?.cash_customer?.id || watch('cash_customer')?.id,
      //     gross_amt: footerTotalObj?.gross_amount,
      //     discount_amt: footerTotalObj?.discount_amount,
      //     before_vat_amt: footerTotalObj?.before_vat,
      //     vat_amt: footerTotalObj?.vat,
      //     vat_exempt_amt: footerTotalObj?.citizen_vat_exemption,
      //     grand_total: footerTotalObj?.net_amount,
      //     quantity: footerTotalObj?.quantity,
      //     service_type: getUniqueOrderArr?.toString(),
      //     so_type: 'Cash',
      //     paid_status: paidStatus,
      //     pending_total: pendingAmt,
      //     paid_total: totalReceived,
      //     so_information: {
      //       net_before_vat: footerTotalObj?.before_vat,
      //       tax: footerTotalObj?.vat,
      //       citizen_vat_exemption: footerTotalObj?.citizen_vat_exemption,
      //       net_amount: footerTotalObj?.net_amount,
      //       credit_applied: advanceAmt,
      //       receipt_amount: receiptAmt,
      //       pending_amount: pendingAmt,
      //       // ins obj empty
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
      //     },
      //     advance_amount: usedAdvance,
      //     payment_method: modeArr,
      //     bill_services: billArr,
      //     status: type,
      //     cost_center_id: watch('cost_center_id') || '',
      //     warehouses_id: watch('warehouses_id') || '',
      //     appt_class_id: singleServiceOrderObj?.appt_class_id || '',
      //     type: singleServiceOrderObj?.type || '',
      //   },
      // };
      if (id) {
        setLoading(true);
        dispatch(CreateServiceOrder(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (type === 'Draft') {
                handleDraftSingleApi(id);
                if (approve_service_order?.add) {
                  dispatch(handleServiceOrderStatus(false));
                } else {
                  dispatch(handleServiceOrderStatus(true));
                }
              } else {
                dispatch(
                  handleInsSOSelectedItems({
                    check: 'empty',
                  })
                );
                dispatch(
                  handleSplitPaymentMode({
                    check: 'empty',
                  })
                );
                dispatch(
                  handleInsSOReset({
                    check: 'reset',
                  })
                );
                handleStateApi(id);
                dispatch(handleServiceOrderStatus(false));
                // navigate(`/view-service-order`, {
                //   state: {
                //     isView: true,
                //     id: id,
                //     status: 'To Deliver and Bill',
                //   },
                // });
              }
            }
            setLoading(false);
          });
      } else {
        const createBody = {
          patient_id: fetchObj?.patient_id?.id,
          patient_type: 'Credit',
          specialty_id: fetchObj?.specialty_id?.id,
          sub_specialty_id: fetchObj?.sub_specialty_id?.id,
          staff_id: fetchObj?.staff_id?.id,
          bill_type: 'Credit',
          business_unit_id: logedInBUObj?.id,
          // comment: watch('comment') || '',
          // delivery_date: moment(new Date()).format('DD-MM-YYYY'),
          delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
          create_date: moment(watch('create_date')).format('DD-MM-YYYY'),
          create_time: watch('create_time'),
          allow_bulk: true,
          gross_amt: creditSOFooterObj?.gross_amount,
          discount_amt: creditSOFooterObj?.discount_amount,
          before_vat_amt: creditSOFooterObj?.net_before_vat,
          vat_amt: creditSOFooterObj?.tax,
          vat_exempt_amt: creditSOFooterObj?.citizen_vat_exemption,
          grand_total: creditSOFooterObj?.net_amount,
          quantity: creditSOFooterObj?.quantity,
          service_type: getUniqueOrderArr?.toString(),
          so_type: 'Credit',
          paid_status: paidStatus,
          pending_total: pendingAmt,
          paid_total: totalReceived,
          so_information: {
            net_before_vat: creditSOFooterObj?.net_before_vat,
            tax: creditSOFooterObj?.tax,
            citizen_vat_exemption: creditSOFooterObj?.citizen_vat_exemption,
            net_amount: creditSOFooterObj?.net_amount,
            credit_applied: advanceAmt,
            receipt_amount: receiptAmt,
            pending_amount: pendingAmt,
            // ins obj
            insurance_credit_receivable: creditSOFooterObj?.insurance_receivable,
            vat_on_insurance_credit_receivable: creditSOFooterObj?.vat_on_insurance_receivable,
            net_insurance_credit_receivable: creditSOFooterObj?.net_insurance_receivable,
            coInsurance: selectedPatientInsurance?.coinsurance_patient_share,
            coInsuranceMax: selectedPatientInsurance?.coinsurance_maximum,
            insurance_id: selectedPatientInsurance?.insurance_id,
            policy_id: selectedPatientInsurance?.policy_id,
            class_id: selectedPatientInsurance?.class_id,
            credit_by_id: '',
            credit_company_id: '',
            credit_id: '',
          },
          advance_amount: usedAdvance,
          payment_method: modeArr,
          bill_services: billArr,
          is_so: true,
        };
        setLoading(true);
        dispatch(CreateInsSO(createBody))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (approve_service_order?.add) {
                dispatch(handleServiceOrderStatus(false));
              } else {
                dispatch(handleServiceOrderStatus(true));
              }
              // handleDraftSingleApi(data?.data);
              navigate(`/update-service-order/${data?.data}`);
            }
            setLoading(false);
          });
      }
    }
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <SOPatientDetail setValue={setValue} viewOnly={viewOnly} />
        </Grid>

        <Grid item xs={12} lg={6}>
          <CreditCustomerDetails control={control} viewOnly={viewOnly} watch={watch} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12} md={3}>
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
        </Grid>
        <Grid item xs={12}>
          <CreditSOAssignedItemsTable tableData={creditSelectedItems} viewOnly={viewOnly} />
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

        <CreditSOFooterCalc
          viewOnly={viewOnly}
          handleAdded={handleAdded}
          control={control}
          setValue={setValue}
          watch={watch}
        />
      </Grid>

      {!viewOnly && (
        <Grid item xs={12} align="right">
          {!serviceOrderStatus && approve_service_order?.add && id ? (
            <MuiSubmitBtn
              variant="contained"
              width="9rem"
              // disabled={!singleServiceOrderObj?.id}
              text="save as approve"
              onClick={() => handleCreditSO('Approved')}
            />
          ) : (
            (serviceOrderStatus || draft_service_order?.add) && (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                // disabled={loading || !serviceOrderStatus}
                disabled={loading}
                text="save as draft"
                onClick={() => handleCreditSO('Draft')}
              />
            )
          )}
        </Grid>
      )}
      {show && <CreditSOSideModal open={show} close={() => setShow(false)} />}

      {/* {bulkServiceModal && (
        <ServiceOrderAssignQtyModal
          open={bulkServiceModal}
          close={() => setBulkServiceModal(false)}
          tableData={selectedItemsList}
        />
      )} */}
    </>
  );
};

export default CreditServiceOrderMain;
