import { AccordionDetails, AccordionSummary, Box, Button, Grid } from '@mui/material';
import CustomerDetails from './CustomerDetails';
import VendorDetails from './VendorDetails';
import { useForm } from 'react-hook-form';
import { currentTime, getToday } from 'src/constants/helper';
import PurchaseBillOrderItemsTable from './PurchaseBillOrderItemsTable';
import { useSelector } from 'react-redux';
import CalculationPurchaseBillItems from './CalculationPurchaseBill';
import moment from 'moment';
import { useNavigate, useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  AddPurchaseBillOrder,
  ApprovePurchaseBill,
  UpdatePurchaseBill,
  ViewPurchaseBill,
} from '../config/PurchaseBillApi';
import { clearItems, handlePurchaseBillActivityLogs } from '../config/PurchaseBillSlice';
import { useEffect, useState } from 'react';
import { AccordionStyle, HeadTitle } from 'src/services/shared/sharedStyle';
import { ExpandMore } from '@mui/icons-material';
import MuiTextField from 'src/components/form/MuiTextField';
import { t } from 'i18next';
import PurchaseBillLogsComponents from './PurchaseBillLogsComponents';

const PurchaseBillDetails = ({ isViewOnly }) => {
  const dispatch = useDispatch();
  const { purchaseOrderBillItems, purchaseOrderBill, activityLogs, viewPurchaseBill } = useSelector(
    (state) => state.PurchaseBillSlice
  );

  const navigate = useNavigate();
  const { id } = useParams();

  const [isDraft, setIsDraft] = useState(false);
  const { userData } = useSelector((state) => state.AuthSlice);

  const { watch, setValue, control, handleSubmit } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_name: '',
      vendor_name: '',
      vendor_email: '',
      vendor_phone: '',
      vendor_id: '',
      edit_date_time: false,
      create_date: getToday(),
      create_time: currentTime(),
      gross_amount: 0,
      discount_amount: 0,
      net_before_vat: 0,
      total_vat: 0,
      net_amount: 0,
      vat_amount: 0,
      advance_amount: 0,
      receipt_amount: 0,
      paid_amount: 0,
      account_date: '',
      comment: "",
      due_date: '',
    },
  });

  useEffect(() => {
    if (id) {
      dispatch(ViewPurchaseBill(id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            const item = data?.data;
            setValue('account_date', item?.account_date || '');
            setValue('advance_amount', item?.advance_amount || 0);
            setValue('business_unit_id', item?.business_unit_information || {});
            setValue('create_date', item?.create_date || '');
            setValue('create_time', moment(item?.create_date).format('HH:mm') || '');
            setValue('customer_name', item?.name || '');
            setValue('discount_amount', item?.discount_amount || 0);
            setValue('due_date', item?.due_date || '');
            setValue('gross_amount', item?.gross_amount || 0);
            setValue('net_amount', item?.net_amount || 0);
            setValue('net_before_vat', item?.net_before_vat || 0);
            setValue('paid_amount', item?.paid_amount || 0);
            setValue('receipt_amount', item?.receipt_amount || 0);
            setValue('vat_amount', item?.vat_amount || 0);
            setValue('vendor_email', item?.vendor_information?.email);
            setValue('vendor_id', item?.vendor_information?.id);
            setValue('vendor_name', item?.vendor_information?.name);
            setValue('vendor_phone', item?.vendor_information?.phone);
          }
        });
    } else if (!id) {
      setValue('business_unit_id', purchaseOrderBill?.business_unit_information);
      setValue('vendor_name', purchaseOrderBill?.vendor_information?.name);
      setValue('vendor_email', purchaseOrderBill?.vendor_information?.email);
      setValue('vendor_phone', purchaseOrderBill?.vendor_information?.phone);
      setValue('vendor_id', purchaseOrderBill?.vendor_information?.id);
      setValue('business_unit_id', purchaseOrderBill?.business_unit_information);
      setValue('customer_name', '');
      setIsDraft(true);
    }
  }, []);

  const handleAddUpdate = (data) => {
    const obj = {
      id: id || '',

      create_date: moment(watch('create_date')).format('DD-MM-YYYY') || '',
      create_time: watch('create_time') || '',
      account_date: watch('account_date') ? moment(watch('account_date')).format('DD-MM-YYYY') : '',
      due_date: watch('due_date') ? moment(watch('due_date')).format('DD-MM-YYYY') : '',
      business_unit_id: watch('business_unit_id')?.id,
      vendor_id: watch('vendor_id') || 0,
      gross_amount: watch('gross_amount') || 0,
      discount_amount: watch('discount_amount') || 0,
      net_before_vat: watch('net_before_vat') || 0,
      vat_amount: watch('vat_amount') || 0,
      net_amount: watch('net_amount') || 0,
      advance_amount: watch('advance_amount') || 0,
      receipt_amount: watch('receipt_amount') || 0,
      paid_amount: watch('paid_amount') || 0,
      pending_amount: watch('net_amount') || 0,
      paid_status: 'Unpaid',
      is_po: true,
      is_prod: false,
      comment: data?.comment || "",
      ...(id && { activity_log: activityLogs ?? '' }),
      items: purchaseOrderBillItems,
    };
    dispatch(id ? (isDraft ? UpdatePurchaseBill(obj) : ApprovePurchaseBill(obj)) : AddPurchaseBillOrder(obj))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(clearItems());
          if (isDraft) {
            navigate(`/buying/purchase-bill/${data?.id}`);
            dispatch(ViewPurchaseBill(data?.id)).unwrap().then(({ data }) => {
              if (data?.success) {
                setIsDraft(false)
              }
            })
          } else {
            navigate(`/buying/purchase-view-bill/${data?.id}`);
            dispatch(ViewPurchaseBill(data?.id))
          }
        }
      });
  };

  return (
    <>
      <Grid container spacing={2} component="form" p={2} noValidate onSubmit={handleSubmit((data) => handleAddUpdate(data))}>
        <Grid item xs={12} lg={6}>
          <VendorDetails watch={watch} control={control} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomerDetails
            watch={watch}
            setValue={setValue}
            isViewOnly={isViewOnly}
            setIsDraft={setIsDraft}
            control={control}
          />
        </Grid>
        <Grid item xs={12}>
          <PurchaseBillOrderItemsTable isViewOnly={isViewOnly} setIsDraft={setIsDraft} />
        </Grid>
        <CalculationPurchaseBillItems setValue={setValue} control={control} />
        <Grid item xs={12} textAlign="right">
          {!isViewOnly && (
            <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
              {id && !isDraft ? 'Save as Approved' : 'Save as Draft'}
            </Button>
          )}
        </Grid>
        <Grid item xs={12}>
          <AccordionStyle>
            <AccordionSummary expandIcon={<ExpandMore />} aria-controls="panel1a-content" id="panel1a-header">
              <HeadTitle>Comments & Logs</HeadTitle>
            </AccordionSummary>
            <AccordionDetails>
              {!isViewOnly && (
                <MuiTextField
                  name="comment"
                  label={t('Comment')}
                  rows={3}
                  multiline={true}
                  changehandler={(newValue) => {
                    setIsDraft(true);
                    if (id) {
                      dispatch(
                        handlePurchaseBillActivityLogs({
                          check: 'addUpdate',
                          id: 'Comment',
                          newLogs: newValue,
                          updatedBy: userData?.name,
                          prevValue: '',
                        })
                      );
                    }
                  }}
                  control={control}
                  rules={{
                    required: false,
                  }}
                />
              )}
              {id && viewPurchaseBill?.log && viewPurchaseBill?.log?.length > 0 && (
                <Box mt={2}>
                  <PurchaseBillLogsComponents logsData={viewPurchaseBill?.log} />
                </Box>
              )}
            </AccordionDetails>
          </AccordionStyle>
        </Grid>
      </Grid>
    </>
  );
};

export default PurchaseBillDetails;
