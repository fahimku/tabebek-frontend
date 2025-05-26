import { Grid } from '@mui/material';
import { useSelector } from 'react-redux';
import SalesInsItemsTable from '../sales-inv-selected-item-table/SalesInsItemsTable';
import { getDiscountPercent, getToday } from 'src/constants/helper';
import moment from 'moment';
import { forwardRef, useImperativeHandle } from 'react';

const SalesInsInvDetails = forwardRef(({ watch }, ref) => {
  const { selectedInvsList, salesFooterObj, saleInvIds } = useSelector((state) => state.SalesInvoiceSlice);

  const handleSelectedArr = () => {
    var invArr = [];
    selectedInvsList?.map((i) => {
      var discPercent = getDiscountPercent(i?.discount_amount, i?.quantity, i?.price);
      invArr.push({
        service_package_id: '',
        type: '',
        code: '',
        nphies_code: '',
        english_description: 'Medical Service',
        arabic_description: '',
        classification: '',
        sub_classification: '',
        service_type: '',
        bill_type: 'Insurance',
        quantity: i?.quantity,
        price: i?.gross_amount,
        gross_amount: i?.gross_amount,
        discount: discPercent,
        discount_amount: i?.discount_amount,
        discount_type: 'Amt',
        before_vat: i?.net_before_vat,
        tax: '15',
        vat: i?.tax,
        patient_share: i?.co_insurance,
        credit_insurance_share: i?.insurance_credit_receivable,
        vat_exemption: i?.vat_exemption_co_insurance,
        ins_credit_vat_exempt: i?.vat_exemption_insurance_credit_receivable,
        net_amount: i?.net_insurance_credit_receivable,
        service_duration: '',
        no_of_session: '',
        patient_vat_amount: i?.patient_vat_amount,
        net_patient_share: i?.net_patient_share,
        ins_credit_vat_amount: i?.ins_credit_vat_amount,
        net_ins_credit_share: i?.net_ins_credit_share,
      });
    });
    return { invArr };
  };

  const handleInsObj = () => {
    const { invArr } = handleSelectedArr();
    const insObj = {
      gross_amount: salesFooterObj?.gross_amount,
      discount_amount: salesFooterObj?.discount_amount,
      net_before_vat: salesFooterObj?.net_before_vat,
      tax: salesFooterObj?.tax,
      co_insurance: salesFooterObj?.co_insurance,
      supply_date: watch('supply_date') ? moment(watch('supply_date')).format('DD-MM-YYYY') : getToday(),
      supply_time: moment().format('h:mm A'),
      vat_on_co_insurance: salesFooterObj?.vat_on_co_insurance,
      citizen_vat_exemption: salesFooterObj?.vat_exemption_co_insurance,
      net_amount: salesFooterObj?.net_amount,
      insurance_credit_receivable: salesFooterObj?.insurance_credit_receivable,
      vat_on_insurance_credit_receivable: salesFooterObj?.vat_on_insurance_credit_receivable,
      vat_exemption_insurance_credit_receivable: salesFooterObj?.vat_exemption_insurance_credit_receivable,
      net_insurance_credit_receivable: salesFooterObj?.net_insurance_credit_receivable,
      credit_id: '',
      pending_amount: salesFooterObj?.net_amount,
      insurance_id: watch('customer_id')?.id,
      paid_status: 'Unpaid',
    };

    const body = {
      invoice_date: watch('invoice_date') ? moment(watch('invoice_date')).format('DD-MM-YYYY') : getToday(),
      invoice_time: watch('invoice_time'),
      business_unit_id: watch('business_unit_id')?.id,
      invoice_type: 'Insurance',
      invoice_ids: saleInvIds,
      comment: watch('comment') || '',
      supply_date: watch('supply_date') ? moment(watch('supply_date')).format('DD-MM-YYYY') : getToday(),
      supply_time: moment().format('h:mm'),
      activity_log: '',
      patient_id: '',
      default_warehouse_id: '',
      origin_url: `${window.location.origin}/invoice/`,
      term_conditions: watch('term_conditions') || '',
      invoice_service: invArr,
      invoice_product: [],
      invoice_information: insObj,
      customer_id: watch('customer_id')?.customer_id,
      stock_ledger: null,
      general_ledger: null,
      payment_general_ledger: null,
    };
    return body;
  };

  useImperativeHandle(ref, () => ({
    getData: () => handleInsObj(),
  }));

  return (
    <>
      <Grid item xs={12}>
        <SalesInsItemsTable tableData={selectedInvsList} />
      </Grid>
    </>
  );
});

export default SalesInsInvDetails;
