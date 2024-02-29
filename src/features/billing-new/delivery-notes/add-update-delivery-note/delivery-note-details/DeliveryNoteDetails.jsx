import { Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import DeliveryNotePatient from './DeliveryNotePatient';
import DeliveryNoteCustomer from './DeliveryNoteCustomer';
import { useForm } from 'react-hook-form';
import { currentTime, getDiscountAmount, getGrossAmount, getToday } from 'src/constants/helper';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { useSelector } from 'react-redux';
import { handleDeliveryNoteReset, handleDeliveryNoteStatus } from '../../config/DeliveryNoteSlice';
import DeliveryNoteAssignedItemTable from './DeliveryNoteAssignedItemTable';
import DeliveryNoteFooter from './DeliveryNoteFooter';
import DeliveryNoteActivityLogs from './DeliveryNoteActivityLogs';
import {
  ApproveDraftDeliveryNotes,
  CreateDeliveryNote,
  GetDeliveryFromAppt,
  GetSingleDeliveryNote,
  GetSingleSOForDelivery,
  PrintDeliveryNote,
  UpdateDraftDeliveryNotes,
} from '../../config/DeliveryNoteApi';
import { useDispatch } from 'react-redux';
import moment from 'moment';

const DeliveryNoteDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { state } = useLocation();
  const { id } = useParams();
  const viewOnly = state?.isView;
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { deliveryNoteStatus, singleSOForDelivery, deliveryNoteServices, singleDeliveryNoteObj } = useSelector(
    (state) => state.DeliveryNoteSlice
  );
  const { draft_invoice, approve_invoice } = roleHasPermissionList;
  const { handleSubmit, control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_id: '',
      delivery_time: currentTime(),
      delivery_date: getToday(),
      warehouses_id: '',
      patient_id: '',
      patient_gender: '',
      bill_type: '',
      patient_country: '',
      patient_IqamaID: '',
      staff_id: '',
      comment: '',
    },
  });

  const [totalObj, settotalObj] = useState({
    grand_total: 0,
    grand_qty: 0,
  });

  const calcFunc = () => {
    var grandValue = 0;
    var totalQty = 0;
    deliveryNoteServices?.map((i) => {
      var grossAmt = getGrossAmount(i?.quantity, i?.price);
      var discAmt = getDiscountAmount(Number(i?.discount || 0), Number(i?.quantity), Number(i?.price || 0));
      var netBeforeVat = grossAmt - discAmt;
      var vatAmount = i?.vat / i?.actual_quantity;
      var isExemption = i?.vat_exemption > 0 ? 0 : vatAmount;
      var netAmt = netBeforeVat + isExemption;
      totalQty += parseFloat(i?.quantity);
      grandValue += parseFloat(netAmt);
    });
    settotalObj({
      grand_total: grandValue,
      grand_qty: totalQty,
    });
  };

  useEffect(() => {
    if (deliveryNoteServices?.length > 0) {
      calcFunc();
    }
  }, [deliveryNoteServices]);

  const handleSOApi = (dId) => {
    dispatch(GetSingleSOForDelivery(dId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          // setSingleObjData(newObj);
          const fName = `${newObj?.patient_information?.patient_mrn} - ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.family_name || ''}`;
          setValue('customer_id', newObj?.cash_customer?.name);
          setValue('date', newObj?.create_date);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('delivery_date', newObj?.create_date);
          setValue('warehouses_id', '');
          setValue('patient_id', {
            ...newObj?.patient_information,
            fName,
          });
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('patient_country', newObj?.patient_information?.name);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('bill_type', newObj?.bill_type);
          setValue('staff_id', newObj?.staff_information?.name);
          setValue('business_unit_id', newObj?.business_unit_information);
          // setValue('sp', findSp);
          // setValue('sub_sp', findSubSp);
        }
      });
  };

  const handleApptApi = () => {
    const body = {
      serviceOrderId: state?.serviceOrderId,
      apptId: state?.apptId,
    };
    dispatch(GetDeliveryFromAppt(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          // setSingleObjData(newObj);
          const fName = `${newObj?.patient_information?.patient_mrn} - ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.family_name || ''}`;
          setValue('customer_id', newObj?.cash_customer?.name);
          setValue('date', newObj?.create_date);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('delivery_date', newObj?.create_date);
          setValue('warehouses_id', '');
          setValue('patient_id', {
            ...newObj?.patient_information,
            fName,
          });
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('patient_country', newObj?.patient_information?.name);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('bill_type', newObj?.bill_type);
          setValue('staff_id', newObj?.staff_information?.name);
          setValue('business_unit_id', newObj?.business_unit_information);
          // setValue('sp', findSp);
          // setValue('sub_sp', findSubSp);
        }
      });
  };

  const handleDraftSingleApi = (dId) => {
    const body = { id: dId, apptId: state?.apptId };
    dispatch(GetSingleDeliveryNote(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          // setSingleObjData(newObj);
          const fName = `${newObj?.patient_information?.patient_mrn} - ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.family_name || ''}`;
          setValue('customer_id', newObj?.customer_information?.name);
          setValue('date', newObj?.create_date);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('delivery_date', newObj?.create_date);
          setValue('warehouses_id', '');
          setValue('patient_id', {
            ...newObj?.patient_information,
            fName,
          });
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('patient_country', newObj?.patient_information?.name);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('bill_type', newObj?.bill_type);
          setValue('staff_id', newObj?.staff_information?.name);
          setValue('business_unit_id', newObj?.business_unit_information);
          // setValue('sp', findSp);
          // setValue('sub_sp', findSubSp);
        }
      });
  };

  const handleApproveSingleApi = () => {
    dispatch(PrintDeliveryNote(state?.deliverNoteId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          // setSingleObjData(newObj);
          const fName = `${newObj?.patient_information?.patient_mrn} - ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.family_name || ''}`;
          setValue('customer_id', newObj?.customer_information?.name);
          setValue('date', newObj?.create_date);
          setValue('customer_purchase_order', '');
          setValue('order_type', '');
          setValue('delivery_date', newObj?.create_date);
          setValue('warehouses_id', '');
          setValue('patient_id', {
            ...newObj?.patient_information,
            fName,
          });
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('patient_country', newObj?.patient_information?.country_information?.name);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('bill_type', newObj?.bill_type);
          setValue('staff_id', newObj?.staff_information?.name);
          setValue('business_unit_id', newObj?.business_unit_information);
          // setValue('sp', findSp);
          // setValue('sub_sp', findSubSp);
        }
      });
  };

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.soID) {
      handleSOApi(state?.soID);
    } else if (state?.type === 'ApptList') {
      handleApptApi();
    } else if (state?.type === 'viewApprove') {
      handleApproveSingleApi();
    } else if (id) {
      handleDraftSingleApi(id);
    } else {
      dispatch(handleDeliveryNoteReset());
    }
  }, []);

  console.log(singleDeliveryNoteObj?.service_order_id, state?.soID, state?.serviceOrderId);

  const handleCreateDeliveryNote = (type) => {
    var billArr = [];
    deliveryNoteServices?.map((i) => {
      var itemTax = i?.tax_information?.precentage || i?.tax || 0;
      var taxAmt = (itemTax / 100) * parseFloat(i?.price);
      var grandAmt = parseFloat(i?.quantity) * parseFloat(i?.price) + taxAmt;
      var servicePkgObj = {
        id: i?.id,
        quantity: i?.quantity,
        amount: grandAmt,
      };
      billArr.push(servicePkgObj);
    });
    const body = {
      id: id,
      obj: {
        patient_id: watch('patient_id')?.patient_id,
        patient_type: 'Cash',
        grand_total: totalObj?.grand_total,
        quantity: totalObj?.grand_qty,
        bill_type: watch('bill_type'),
        business_unit_id: watch('business_unit_id')?.id,
        delivery_date: moment(watch('delivery_date')).format('DD-MM-YYYY'),
        delivery_time: watch('delivery_time'),
        comment: watch('comment'),
        bill_services: billArr,
        service_order_id: state?.soID || state?.serviceOrderId || singleDeliveryNoteObj?.service_order_id,
        appointment_id: state?.apptId,
        activity_log: '',
      },
    };
    if (id) {
      if (type === 'Draft') {
        dispatch(UpdateDraftDeliveryNotes(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              if (approve_invoice?.add) {
                dispatch(handleDeliveryNoteStatus(false));
              } else {
                dispatch(handleDeliveryNoteStatus(true));
              }
              handleDraftSingleApi(id);
            }
          });
      } else {
        dispatch(ApproveDraftDeliveryNotes(body))
          .unwrap()
          .then(({ data }) => {
            if (data?.success) {
              // handleStateApi(id);
              dispatch(handleDeliveryNoteStatus(false));
              navigate('/billings/1');
              // navigate(`/view-service-order`, {
              //   state: {
              //     isView: true,
              //     id: id,
              //     status: 'To Deliver and Bill',
              //   },
              // });
            }
          });
      }
    } else {
      dispatch(CreateDeliveryNote(body?.obj))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            if (approve_invoice?.add) {
              dispatch(handleDeliveryNoteStatus(false));
            } else {
              dispatch(handleDeliveryNoteStatus(true));
            }
            handleDraftSingleApi(data?.data?.id);
            navigate(`/update-delivery-note/${data?.data?.id}`);
          }
        });
    }
  };

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <DeliveryNotePatient control={control} watch={watch} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <DeliveryNoteCustomer control={control} watch={watch} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('Items')}</HeadTitle>
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          <DeliveryNoteAssignedItemTable tableData={deliveryNoteServices} viewOnly={viewOnly} />
        </Grid>
        <Grid item xs={12} md={6} lg={8}></Grid>
        <Grid item xs={12} md={6} lg={4}>
          <DeliveryNoteFooter totalObj={totalObj} />
        </Grid>
        {!viewOnly && (
          <Grid item xs={12} align="right">
            {!deliveryNoteStatus && approve_invoice?.add && id ? (
              <MuiSubmitBtn
                variant="contained"
                width="9rem"
                text="Save as approve"
                onClick={() => handleCreateDeliveryNote('Approved')}
              />
            ) : (
              (deliveryNoteStatus || draft_invoice?.add) && (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  text="save as draft"
                  onClick={() => handleCreateDeliveryNote('Draft')}
                />
              )
            )}
          </Grid>
        )}
        <Grid item xs={12}>
          <DeliveryNoteActivityLogs control={control} viewOnly={viewOnly} />
        </Grid>
      </Grid>
    </>
  );
};

export default DeliveryNoteDetails;
