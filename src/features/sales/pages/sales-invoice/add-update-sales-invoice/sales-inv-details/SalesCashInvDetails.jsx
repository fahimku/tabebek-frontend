import { Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import SalesCashItemsTable from '../sales-inv-selected-item-table/SalesCashItemsTable';
import { forwardRef, useImperativeHandle, useState } from 'react';
import { getDateFormate, getToday } from 'src/constants/helper';
import QtyCheckModal from 'src/features/billing-new/components/QtyCheckModal';
import moment from 'moment';
import { v4 as uuidv4 } from 'uuid';
import { useParams } from 'react-router-dom';

const SalesCashInvDetails = forwardRef(({ watch }, ref) => {
  const { id } = useParams();
  const { selectedInvsList, salesFooterObj, taxInvObj, invSaleLedger } = useSelector(
    (state) => state.SalesInvoiceSlice
  );

  const [openQtyBox, setOpenQtyBox] = useState(false);
  const [qtyBoxData, setQtyBoxData] = useState([]);

  const handleSelectedInvItems = () => {
    var invServiceArr = [];
    var itemArr = [];
    var WHqty = [];
    var stockLGArr = [];
    selectedInvsList?.map((i) => {
      if (i?.type === 'Product') {
        var convRate = Number(i?.unit_type?.number) || 0;
        var stockQty = Number(i?.quantity) * convRate;
        var balanceValue = stockQty * Number(i?.stock_ledger_price || 0);
        if (i?.quantity > i?.warehouse_id?.product_quantity) WHqty?.push(i);
        itemArr.push({
          id: i?.product_id ? i?.id : '',
          warehouse_id: i?.warehouse_id?.warehouse_id,
          product_id: i?.product_id ? i?.product_id : i?.id,
          code: i?.code || '',
          product_sku: i?.product_sku || '',
          product_name: i?.product_name || '',
          other_name: i?.other_name || '',
          generic_name: i?.generic_name || '',
          description: i?.description || '',
          sfda_code: i?.sfda_code || '',
          valuation_method: i?.valuation_method || '',
          barcode: i?.barcode || '',
          category_id: i?.category_id,
          unit_type_id: i?.unit_type_id,
          tax_id: i?.tax_id,
          price: i?.price,
          quantity: i?.quantity,
          conversion: convRate,
          stock_quantity: stockQty,
          gross_amount: i?.gross_amount,
          discount: i?.discount,
          discount_amount: i?.discount_amount,
          discount_type: i?.discount_type || '%',
          before_vat: i?.before_vat,
          patient_share: 0,
          patient_vat: 0,
          patient_vat_exempt: 0,
          net_patient_share: 0,
          credit_insurance_share: 0,
          credit_insurance_vat: 0,
          credit_insurance_vat_exempt: 0,
          net_credit_insurance_share: 0,
          vat: i?.tax || i?.tax_information?.precentage,
          vat_amount: i?.vat,
          vat_exemption: i?.vat_exemption,
          ins_credit_vat_exempt: '',
          net_amount: i?.net_amount,
          staff_id: i?.staff_id || '',
          patient_referral: i?.patient_referral,
          approval: 'No',
          approval_status: 'Not Required',
          lab_status: 'Not Required',
          bill_type: 'Cash',
          type: 'Product',
          delivery_note_id: '',
        });
        stockLGArr.push({
          description: null,
          source_warehouse_id: null,
          target_warehouse_id: i?.warehouse_id?.warehouse_id,
          reference_id: i?.product_id ? i?.product_id : i?.id,
          reference_section: 'Product',
          unit_of_measure_id: i?.unit_type_id, // UOM
          stock_quantity: -i?.quantity, //
          conversion: convRate, //filter-product->unit_types->number
          quantity: -stockQty, // stock_quantity * conversion
          valuation_method: i?.valuation_method,
          in_qty: 0,
          out_qty: 0,
          incoming_rate: i?.stock_ledger_price,
          balance_value: balanceValue, // stock_quantity * incoming_rate
          cost_center_id: null,
        });
      }
      if (i?.type === 'Service') {
        invServiceArr.push({
          service_package_id: i?.service_id || i?.id, //service_id nu service_package_id ch paa de
          bill_type: 'Cash',
          code: i?.code || '',
          nphies_code: i?.nphies_code || '',
          english_description: i?.english_description || '',
          arabic_description: i?.arabic_description || '',
          classification: i?.classification_information?.name || i?.classification || '',
          sub_classification: i?.sub_classification_information?.name || '',
          service_type: i?.service_type,
          price: i?.price,
          quantity: i?.quantity,
          gross_amount: i?.gross_amount,
          discount: i?.discount || 0,
          discount_amount: i?.discount_amount || 0,
          discount_type: i?.discount_type || '%',
          before_vat: i?.before_vat,
          tax: i?.tax || 0,
          vat: i?.vat,
          patient_share: i?.before_vat,
          patient_vat_amount: i?.patient_vat_amount || 0,
          vat_exemption: i?.vat_exemption,
          net_patient_share: i?.net_patient_share || 0,
          credit_insurance_share: 0,
          ins_credit_vat_amount: 0,
          ins_credit_vat_exempt: 0,
          net_ins_credit_share: 0,
          net_amount: i?.net_amount,
          service_duration: i?.service_duration || '',
          no_of_session: i?.no_of_session || '',
          type: i?.type, //y kud add ki h check krny ky liya
        });
      }
    });
    return { invServiceArr, itemArr, WHqty, stockLGArr };
  };

  const handleCashObj = () => {
    const { invServiceArr, itemArr, WHqty, stockLGArr } = handleSelectedInvItems();

    if (WHqty?.length > 0) {
      setQtyBoxData(WHqty);
      setOpenQtyBox(true);
      return;
    }

    const ledgerArr = [];
    var lgArr = taxInvObj?.general_ledger?.ledger;
    if (invSaleLedger?.length > 0) {
      invSaleLedger?.forEach((item, index) => {
        ledgerArr.push({
          ...item,
          id: id && lgArr?.length > 0 ? lgArr[index]?.id : '',
          account_id: item?.account_id?.id,
        });
      });
    }
    // console.log({ ledgerArr });
    // return;

    const stockGLObj =
      stockLGArr?.length > 0
        ? {
            id: id && taxInvObj?.stock_ledger ? taxInvObj?.stock_ledger?.id : '',
            uuid: id && taxInvObj?.stock_ledger ? taxInvObj?.stock_ledger?.uuid : uuidv4(),
            ledger: stockLGArr,
          }
        : null;
    const generalGLObj =
      ledgerArr?.length > 0
        ? {
            id: id && taxInvObj?.general_ledger ? taxInvObj?.general_ledger?.id : '',
            uuid: id && taxInvObj?.general_ledger ? taxInvObj?.general_ledger?.uuid : uuidv4(),
            against_voucher: [],
            ledger: ledgerArr,
          }
        : null;

    const body = {
      invoice_date: getDateFormate(watch('invoice_date') || getToday()),
      invoice_time: watch('invoice_time'),
      patient_id: watch('patient_id')?.id || '',
      business_unit_id: watch('business_unit_id')?.id || '',
      customer_id: watch('customer_id')?.customer_id,
      cash_invoice_id: taxInvObj?.cash_invoice_information?.id,
      invoice_information: {
        gross_amount: salesFooterObj?.gross_amount || 0,
        discount_amount: salesFooterObj?.discount_amount || 0,
        net_before_vat: salesFooterObj?.before_vat || 0,
        tax: salesFooterObj?.vat || 0,
        supply_date: watch('supply_date') ? moment(watch('supply_date')).format('DD-MM-YYYY') : getToday(),
        supply_time: moment().format('h:mm A'),
        // cash section calculation
        co_insurance: salesFooterObj?.before_vat || 0,
        vat_on_co_insurance: salesFooterObj?.vat || 0,
        citizen_vat_exemption: salesFooterObj?.citizen_vat_exemption || 0,
        net_amount: salesFooterObj?.net_amount,
        receipt_amount: 0,
        credit_applied: 0,
        pending_amount: salesFooterObj?.net_amount,
        // insruance/credit section caluclation
        insurance_credit_receivable: 0,
        vat_on_insurance_credit_receivable: 0,
        vat_exemption_insurance_credit_receivable: 0,
        net_insurance_credit_receivable: 0,
        // insruance/policy/credit/class id
        credit_id: '',
        insurance_id: '',
        policy_id: '',
        class_id: '',
        paid_status: 'Unpaid',
      },
      comment: watch('comment') || '',
      supply_date: watch('supply_date') ? moment(watch('supply_date')).format('DD-MM-YYYY') : getToday(),
      supply_time: moment().format('h:mm A'),
      term_conditions: watch('term_conditions') || '',
      activity_log: '',
      invoice_type: 'Cash',
      origin_url: `${window.location.origin}/invoice/`,
      default_warehouse_id: watch('default_warehouse_id')?.id || '',
      invoice_service: invServiceArr,
      invoice_product: itemArr,
      stock_ledger: stockGLObj,
      general_ledger: generalGLObj,
      payment_general_ledger: null,
    };

    return body;
  };

  useImperativeHandle(ref, () => ({
    getData: () => handleCashObj(),
  }));

  return (
    <>
      <Grid item xs={12}>
        <SalesCashItemsTable tableData={selectedInvsList} watch={watch} />
      </Grid>
      <QtyCheckModal
        open={openQtyBox}
        close={() => setOpenQtyBox(false)}
        data={qtyBoxData}
        title="Insufficient Stock"
      />
    </>
  );
});

export default SalesCashInvDetails;
