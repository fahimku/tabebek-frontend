import { Button, Grid } from '@mui/material';
import CustomerDetails from './CustomerDetails';
import VendorDetails from './VendorDetails';
import { useForm } from 'react-hook-form';
import { currentTime, getToday } from 'src/constants/helper';
import PurchaseBillOrderItemsTable from './PurchaseBillOrderItemsTable';
import { useSelector } from 'react-redux';
import CalculationPurchaseBillItems from './CalculationPurchaseBill';
import moment from 'moment';

const PurchaseBillDetails = () => {
    const { purchaseOrderBillItems } = useSelector((state) => state.PurchaseBillSlice);
  const { watch, setValue, control, handleSubmit } = useForm({
    defaultValues: {
      business_unit_id: '',
      customer_name: '',
      vendor_name: '',
      vendor_email: '',
      vendor_phone: '',
      vendor_id:"",
      edit_date_time: false,
      create_date: getToday(),
      create_time: currentTime(),
      quantity: 0,
      gross_amount: 0,
      discount_amount: 0,
      net_before_vat: 0,
      total_vat: 0,
          net_amount: 0,
      vat_amount:0,
          advance_amount: 0,
          receipt_amount: 0,
          paid_amount:0,
      account_date: "",
      due_date:""
    },
  });
    
    const handleAddUpdate = () => {
        const obj = {
            id: id ?? "",
            create_date: moment(watch("create_date")).format("DD-MM-YYYY") || "",
            create_time: moment(watch("create_time")).format("HH:mm") || "",
            account_date: moment(watch("account_date")).format("DD-MM-YYYY") || "",
            due_date: moment(watch("due_date")).format("DD-MM-YYYY"),
            business_unit_id: watch("business_unit_id")?.id,
            vendor_id: watch("vendor_id") || 0,
            gross_amount: watch("gross_amount") || 0,
            discount_amount: watch("discount_amount") || 0,
            net_before_vat: watch("net_before_vat") || 0,
            vat_amount: watch("vat_amount") || 0,
            net_amount: watch("net_amount") || 0,
            advance_amount: watch("advance_amount") || 0,
            receipt_amount: watch("receipt_amount") || 0,
            paid_amount: watch("paid_amount") || 0,
            pending_amount: watch("net_amount") || 0,
            paid_status: "Unpaid",
            is_po: true,
            is_prod: false,
            items: purchaseOrderBillItems
        };
        console.log(obj)
  }
    
  return (
    <>
      <Grid container spacing={2} component="form" p={2} noValidate onSubmit={handleSubmit(() => handleAddUpdate())}>
        <Grid item xs={12} lg={6}>
          <VendorDetails watch={watch} setValue={setValue} control={control} />
        </Grid>
        <Grid item xs={12} lg={6}>
          <CustomerDetails watch={watch} setValue={setValue} control={control} />
        </Grid>
        <Grid item xs={12}>
          <PurchaseBillOrderItemsTable />
        </Grid>
        <CalculationPurchaseBillItems watch={watch} setValue={setValue} control={control} />
        <Grid item xs={12} textAlign="right">
          <Button type="submit" sx={{ textTransform: 'capitalize' }} variant="contained">
            Save as Draft
          </Button>
        </Grid>
      </Grid>
    </>
  );
};

export default PurchaseBillDetails;
