import { Grid } from '@mui/material';
import React, { useEffect, useRef } from 'react';
import PtCashInvoiceAssignedItemTable from './PtCashInvoiceAssignedItemTable';

import AddCashInvoiceFooter from './AddCashInvoiceFooter';
import { useForm } from 'react-hook-form';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { currentTime, getDateFormate, getFixedAmount, getToday } from 'src/constants/helper';
import { useSelector } from 'react-redux';

// import {
//   AppearDraftInv,
//   ApproveDraftCashInvoice,
//   CreateCashInvoice,
//   GetCIAdvancePayments,
//   GetServiceOrderInvData,
//   InvDeliveryNotesItems,
//   UpdateDraftCashInvoice,
//   ViewInvoice,
// } from '../config/CashInvoiceApi';
import { cashItemsCalculation } from 'src/utils/billingCalculations';
import CashInvoicePatient from './PtCashInvoicePatient';
import CashInvoiceCustomer from './PtCashInvoiceCustomer';
// import {
//   emptyInvLogs,
//   handleCIAdvance,
//   handleCashInvoiceStatus,
//   handleInvPkgServices,
//   setInvCustomers,
//   setInvLoading,
// } from '../config/CashInvoiceSlice';

import { toast } from 'react-toastify';
// import { InvoiceDateTime } from '../../config/InvoiceApi';
import { handleSplitPaymentMode } from 'src/features/billing-new/payments/config/BillsPaymentSlice';
import { HeadTitle } from 'src/services/shared/sharedStyle';
import moment from 'moment';

import { t } from 'i18next';
import { ViewInvoice } from '../config/PatientInvoiceApi';
import { handlePtInvPkgServices } from '../config/PatientInvoiceSlice';

const PtCashInvoiceDetails = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const fetchRef = useRef(false);
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { control, reset, setValue, watch } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_id: '',
      show_time_date: false,
      invoice_time: currentTime(),
      invoice_date: getToday(),
      warehouses_id: '',
      patient_id: '',
      patient_gender: '',
      bill_type: '',
      patient_country: '',
      patient_IqamaID: '',
      staff_id: '',
      comment: '',
      cost_center_id: '',
      receipt_amount: 0,
      advance_amount: 0,
    },
  });

  const { cashInvoiceStatus, ciAdvancePaymentsList, SOInvData, isInvLoading, invFooterObj } = useSelector(
    (state) => state.CashInvoiceSlice
  );
  const { selectedInvServices } = useSelector((state) => state.PatientInvoiceSlice);

  useEffect(() => {
    reset();
    dispatch(ViewInvoice(id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          const newObj = data?.data;
          const buInfo = JSON.parse(newObj?.invoice_information?.business_unit_info || null);
          var pName = `${newObj?.patient_information?.patient_mrn || ''} ${
            newObj?.patient_information?.first_name || ''
          } ${newObj?.patient_information?.middle_name || ''} ${newObj?.patient_information?.family_name || ''}`;
          var cdate = newObj?.create_date?.split(' ')[0];
          var ctime = newObj?.create_date?.split(' ')[1];
          const pType = newObj?.patient_information?.bill_type || '';
          setValue('invoice_date', new Date(cdate) || getToday());
          setValue('invoice_time', ctime || currentTime());
          // setValue('customer_id', newObj?.cash_customer?.name);
          setValue('patient_id', pName);
          setValue('bill_type', pType);
          setValue('patient_gender', newObj?.patient_information?.gender);
          setValue('patient_IqamaID', newObj?.patient_information?.iqama_id_no);
          setValue('patient_advance_amount', newObj?.patient_information?.advance_amount);
          setValue('due_amount', newObj?.patient_information?.due_amount);
          setValue('patient_country', newObj?.patient_information?.country_information?.name);
          setValue('receipt_amount', newObj?.cash_invoice_information?.receipt_amount);
          setValue('advance_amount', newObj?.cash_invoice_information?.credit_applied || 0);
          setValue('staff_id', newObj?.practitioners?.map((i) => i?.staff_information?.name)?.toString());
          setValue('business_unit_id', buInfo || '');
          const fObj = {
            net_amount: newObj?.cash_invoice_information?.net_amount,
            gross_amount: newObj?.gross_amount,
            discount_amount: newObj?.discount_amount,
            before_vat: newObj?.net_before_vat,
            vat: newObj?.tax,
            citizen_vat_exemption: newObj?.cash_invoice_information?.citizen_vat_exemption,
          };
          dispatch(handlePtInvPkgServices({ check: 'list', newList: newObj?.services, newObj: fObj }));
          setValue('customer_id', {
            ...(newObj?.cusotmers?.length > 0 && newObj?.cusotmers[0]),
            bill_type: newObj?.cusotmers?.length > 0 ? newObj?.cusotmers[0]?.actual_type : '',
          });
        }
      });
  }, []);

  return (
    <>
      <Grid container marginTop spacing={2}>
        <Grid item xs={12} lg={6}>
          <CashInvoicePatient control={control} watch={watch} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CashInvoiceCustomer control={control} watch={watch} />
        </Grid>

        {state?.section_type === 'Calendar' && SOInvData?.services[0]?.package_information?.code && (
          <Grid item xs={12}>
            <HeadTitle>
              {`${t('pkg')} - ${SOInvData?.services[0]?.package_information?.code || ''} [ ${
                SOInvData?.services[0]?.package_information?.english_description || ''
              } ]`}
            </HeadTitle>
          </Grid>
        )}
        <Grid item xs={12}>
          <PtCashInvoiceAssignedItemTable tableData={selectedInvServices} setValue={setValue} watch={watch} />
        </Grid>
        <AddCashInvoiceFooter
          control={control}
          watch={watch}
          setValue={setValue}
          // handleAdded={handleAdded}
          // handleReceiptAmt={handleReceiptAmt}
        />
      </Grid>
    </>
  );
};

export default PtCashInvoiceDetails;
