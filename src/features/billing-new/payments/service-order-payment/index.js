import { Box, Grid } from '@mui/material';
import { t } from 'i18next';
import React, { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch, useSelector } from 'react-redux';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import MuiTextField from 'src/components/form/MuiTextField';
import { HeadTitle, TitleWrapper, boxWrapper } from 'src/services/shared/sharedStyle';
import GoBack from 'src/components/ui/GoBack';
import SOPaymentAccountCollapse from './SOPaymentAccountCollapse';
import SOPaymentTable from './SOPaymentTable';
import { GetSingeSOPayment, ServiceOrderPaymentDraft } from '../config/BillsPaymentApi';
import SOTypeOfPayment from './SOTypeOfPayment';
import SOPaymentMode from './SOPaymentMode';
import SOPaymentFromToCollapse from './SOPaymentFromToCollapse';
import { currentTime, getToday } from 'src/constants/helper';
import { toast } from 'react-toastify';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';

const AddUpdateServiceOrderPayment = () => {
  const dispatch = useDispatch();
  const fetchRef = useRef();
  const navigate = useNavigate();
  const patientRef = useRef();
  const { id } = useParams();
  const { state } = useLocation();
  const viewOnly = state?.isView;
  const { handleSubmit, control, setValue, watch, reset } = useForm({
    defaultValues: {
      business_unit_id: '',
      receipt_date: getToday(),
      receipt_time: currentTime(),
      cash_customer_id: '',
      patient_id: '',
      staff_id: '',
      advance_amount: '',
      receipt_amount: 0,
      payment_mode_id: '',
      payment_method: '',
      payment_transaction_id: '',
      split_payment_method_one: null,
      split_payment_method_two: null,
      split_payment_method_one_amount: null,
      split_payment_method_two_amount: null,
      bill_type: '',
      account_paid_to: '',
      account_paid_from: '',
      comment: '',
    },
  });
  const { singleSOPaymentObj } = useSelector((state) => state?.BillsPaymentSlice);
  const [tableData, setTableData] = useState([]);
  const [totalObj, setTotalObj] = useState({
    allowcated_amt: 0,
    unAllowcated_amt: 0,
    diff_amt: 0,
  });

  useEffect(() => {
    if (fetchRef.current) return;
    fetchRef.current = true;
    if (state?.id) {
      dispatch(GetSingeSOPayment(state?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const dObj = data?.data;
            setValue('business_unit_id', dObj?.business_unit_information?.name);
            setValue('patient_id', dObj?.patient_information);
            setValue('staff_id', dObj?.staff_information);
            setValue('account_paid_from', dObj?.cusotmers?.cash_account_information);
            setTableData([
              {
                type: 'Service Order',
                name: dObj?.order_number,
                grand_total: dObj?.grand_total,
                pending_amount: dObj?.pending_total,
                allocated: 0,
              },
            ]);
          }
        });
    }
  }, []);

  const handleServiceOrderPayment = () => {
    var soArr = [];
    singleSOPaymentObj?.bill_services?.map((item) => {
      soArr.push({
        service_order_id: item?.service_order_id,
        paid_amount: 1440,
        paid_status: 'Partially Paid',
      });
    });
    const body = {
      business_unit_id: singleSOPaymentObj?.business_unit_id,
      receipt_date: watch('receipt_date'),
      receipt_time: watch('receipt_time'),
      cash_customer_id: singleSOPaymentObj?.cusotmers?.cash_customer_id,
      patient_id: singleSOPaymentObj?.patient_id,
      staff_id: singleSOPaymentObj?.staff_id,
      advance_amount: 0,
      receipt_amount: watch('receipt_amount'),
      payment_mode_id: watch('payment_mode_id'),
      payment_method: watch('payment_method'),
      payment_transaction_id: watch('payment_transaction_id'),
      split_payment_method_one: watch('split_payment_method_one'),
      split_payment_method_two: watch('split_payment_method_two'),
      split_payment_method_one_amount: watch('split_payment_method_one_amount'),
      split_payment_method_two_amount: watch('split_payment_method_two_amount'),
      bill_type: watch('bill_type'),
      account_paid_to: watch('account_paid_to'),
      account_paid_from: watch('account_paid_from'),
      comment: watch('comment'),
      service_order: [
        {
          service_order_id: 9,
          paid_amount: 1440,
          paid_status: 'Partially Paid',
          services: [
            {
              id: 7,
              quantity: 10,
              paid_amount: 1150,
              paid_status: 'Paid',
              bulk_status: 'Not Required',
            },
            {
              id: 8,
              quantity: 10,
              paid_amount: 600,
              paid_status: 'Partially Paid',
              bulk_status: 'Pending',
            },
            {
              id: 9,
              quantity: 20,
              paid_amount: 840,
              paid_status: 'Partially Paid',
              bulk_status: 'Pending',
            },
          ],
        },
      ],
    };
    toast.success('Payment Created Successfully.');

    // dispatch(ServiceOrderPaymentDraft(body))
    //   .unwrap()
    //   .then(({ data }) => {
    //     if (data?.success) {
    //     }
    //   });
  };

  return (
    <>
      <TitleWrapper>
        <HeadTitle>
          <GoBack to="/billings/3" />
          {id ? t('Update Payment') : t('New Payment')}
        </HeadTitle>
      </TitleWrapper>

      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} md={6}>
            <SOTypeOfPayment control={control} watch={watch} />
          </Grid>
          <Grid item xs={12} md={6}>
            <SOPaymentMode control={control} setValue={setValue} />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Patient Info')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiTextField
              disabled={true}
              inputValue={`${watch('patient_id')?.patient_mrn || ''} ${watch('patient_id')?.first_name || ''} ${
                watch('patient_id')?.family_name || ''
              }`}
              label={t('Name')}
            />
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiTextField disabled={true} label={t('National ID')} inputValue={watch('patient_id')?.iqama_id_no} />
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiTextField disabled={true} label={t('Country')} inputValue={watch('patient_id')?.name} />
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiTextField disabled={true} label={t('Gender')} inputValue={watch('patient_id')?.gender} />
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiTextField disabled={true} label={t('Paid Amount')} />
          </Grid>
          <Grid item xs={12} md={6} lg={2}>
            <MuiTextField disabled={true} label={t('Due Amount')} />
          </Grid>
          <Grid item xs={12}>
            <TitleWrapper>
              <HeadTitle>{t('Amount')}</HeadTitle>
            </TitleWrapper>
          </Grid>
          <SOPaymentTable
            control={control}
            watch={watch}
            setValue={setValue}
            tableData={tableData}
            setTableData={setTableData}
            totalObj={totalObj}
            setTotalObj={setTotalObj}
          />

          <Grid item xs={12}>
            <SOPaymentFromToCollapse control={control} />
          </Grid>
          <Grid item xs={12}>
            <SOPaymentAccountCollapse control={control} watch={watch} />
          </Grid>
          {!viewOnly && (
            <Grid item xs={12} align="right">
              {/* {!serviceOrderStatus && billing_approve_payment?.add && id ? (
                <MuiSubmitBtn
                  variant="contained"
                  width="9rem"
                  text="Save as approve"
                  onClick={() => handleServiceOrderPayment('Approved')}
                />
              ) : (
                (serviceOrderStatus || billing_draft_payment?.add) && (
                  <MuiSubmitBtn
                    variant="contained"
                    width="9rem"
                    text="save as draft"
                    onClick={() => handleServiceOrderPayment('Draft')}
                  />
                )
              )} */}
              <MuiSubmitBtn
                type="submit"
                variant="contained"
                width="9rem"
                text="save as draft"
                onClick={() => handleServiceOrderPayment('Draft')}
              />
            </Grid>
          )}
        </Grid>
      </Box>
    </>
  );
};

export default AddUpdateServiceOrderPayment;
