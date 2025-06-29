import { Box } from '@mui/material';
import React from 'react';
import { calcWrapper } from 'src/features/billing/create-invoice/cash-create/CreateCashInvoice';
import { fNumber } from 'src/utils/formatNumber';
import { t } from 'i18next';

export const invSalesRptFooterCalc = (calcInfo) => {
  const aprvGross = calcInfo?.invoice_calculation_Info?.approved_gross_amount || 0;
  const cancelGross = calcInfo?.invoice_calculation_Info?.cancelled_gross_amount || 0;
  const aprvDiscAmt = calcInfo?.invoice_calculation_Info?.approved_discount_amount || 0;
  const cancelDiscAmt = calcInfo?.invoice_calculation_Info?.cancelled_discount_amount || 0;
  const aprvBeforeAmt = calcInfo?.invoice_calculation_Info?.approved_before_vat || 0;
  const cancelBeforeAmt = calcInfo?.invoice_calculation_Info?.cancelled_before_vat || 0;
  const aprvVatAmt = calcInfo?.invoice_calculation_Info?.approved_tax || 0;
  const cancelVatAmt = calcInfo?.invoice_calculation_Info?.cancelled_tax || 0;

  // cash
  const aprvCashVatAmt = calcInfo?.cash_calculation_Info?.approved_vat || 0;
  const aprvCashVatExmpt = calcInfo?.cash_calculation_Info?.approved_vat_exemption || 0;
  const cancelCashVatExmpt = calcInfo?.cash_calculation_Info?.cancelled_vat_exemption || 0;
  const aprvCashNet = calcInfo?.cash_calculation_Info?.approved_net_amount || 0;
  const cancelCashNet = calcInfo?.cash_calculation_Info?.cancelled_net_amount || 0;

  // credit
  const aprvCreditVatAmt = calcInfo?.credit_calculation_Info?.approved_vat || 0;
  const aprvCreditVatExmpt = calcInfo?.credit_calculation_Info?.approved_vat_exemption || 0;
  const cancelCreditVatExmpt = calcInfo?.credit_calculation_Info?.cancelled_vat_exemption || 0;
  const aprvCreditNet = calcInfo?.credit_calculation_Info?.approved_net_amount || 0;
  const cancelCreditNet = calcInfo?.credit_calculation_Info?.cancelled_net_amount || 0;

  // insurance
  const aprvInsVatAmt = calcInfo?.insurance_calculation_Info?.approved_vat || 0;
  const aprvInsVatExmpt = calcInfo?.insurance_calculation_Info?.approved_vat_exemption || 0;
  const cancelInsVatExmpt = calcInfo?.insurance_calculation_Info?.cancelled_vat_exemption || 0;
  const aprvInsNet = calcInfo?.insurance_calculation_Info?.approved_net_amount || 0;
  const cancelInsNet = calcInfo?.insurance_calculation_Info?.cancelled_net_amount || 0;

  // credit note
  const crdAprvCashNet = calcInfo?.cash_credit_note_calculation_Info?.approved_net_amount || 0;
  const crdCancelCashNet = calcInfo?.cash_credit_note_calculation_Info?.cancelled_net_amount || 0;
  const crdAprvCreditNet = calcInfo?.credit_note_calculation_Info?.approved_net_amount || 0;
  const crdCancelCreditNet = calcInfo?.credit_note_calculation_Info?.cancelled_net_amount || 0;
  const crdAprvInsNet = calcInfo?.insruance_credit_note_calculation_Info?.approved_net_amount || 0;
  const crdCancelInsNet = calcInfo?.insruance_credit_note_calculation_Info?.cancelled_net_amount || 0;

  const cashCrdtVatExmptAmt = calcInfo?.cash_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const creditCrdtVatExmptAmt = calcInfo?.credit_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const InsCrdtVatExmptAmt = calcInfo?.insruance_credit_note_calculation_Info?.approved_vat_exemption || 0;

  const cashCrdtVatAmt = calcInfo?.cash_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const creditCrdtVatAmt = calcInfo?.credit_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const InsCrdtVatAmt = calcInfo?.insruance_credit_note_calculation_Info?.approved_vat_exemption || 0;

  // calculation
  var totalGrossAmt = aprvGross + cancelGross;
  const totalDiscAmt = aprvDiscAmt + cancelDiscAmt;
  // var totalBeforeAmt = aprvBeforeAmt + cancelBeforeAmt;
  var apprTotalVatAmt = aprvCashVatAmt + aprvCreditVatAmt + aprvInsVatAmt;
  var crdtTotalVatAmt = cashCrdtVatAmt + creditCrdtVatAmt + InsCrdtVatAmt;
  const aprvTotalVatExmptAmt = aprvCashVatExmpt + aprvCreditVatExmpt + aprvInsVatExmpt;
  const creditTotalVatExmptAmt = cashCrdtVatExmptAmt + creditCrdtVatExmptAmt + InsCrdtVatExmptAmt;
  const CanceTotalVatExmptAmt = cancelCashVatExmpt + cancelCreditVatExmpt + cancelInsVatExmpt;
  // var totalVatExmptAmt = aprvTotalVatExmptAmt + CanceTotalVatExmptAmt;
  const aprvTotalNetAmt = aprvCashNet + aprvCreditNet + aprvInsNet;
  const CanceTotalNetAmt = cancelCashNet + cancelCreditNet + cancelInsNet;
  const CreditaprvTotalNetAmt = crdAprvCashNet + crdAprvCreditNet + crdAprvInsNet;
  const CreditCancelTotalNetAmt = crdCancelCashNet + crdCancelCreditNet + crdCancelInsNet;
  var totalNetAmt = aprvTotalNetAmt + CanceTotalNetAmt;
  const totalCancelledAmt = cancelCashNet + cancelCreditNet + cancelInsNet;
  const totalCreditNetAmt = CreditaprvTotalNetAmt + CreditCancelTotalNetAmt;
  // const totalAmt = aprvCashNet + aprvCreditNet + aprvInsNet;
  var totalBeforeAmt = totalGrossAmt - totalDiscAmt - totalCreditNetAmt;
  var totalVatAmt = apprTotalVatAmt - crdtTotalVatAmt;
  var totalVatExmptAmt = aprvTotalVatExmptAmt - creditTotalVatExmptAmt;
  const totalAmt = totalBeforeAmt + totalVatAmt - totalVatExmptAmt;

  return {
    totalGrossAmt,
    totalDiscAmt,
    totalBeforeAmt,
    totalVatAmt,
    totalVatExmptAmt,
    totalNetAmt,
    totalCancelledAmt,
    totalCreditNetAmt,
    totalAmt,
  };
};

const SalesReportFooter = ({ calcInfo }) => {
  const aprvGross = calcInfo?.invoice_calculation_Info?.approved_gross_amount || 0;
  const cancelGross = calcInfo?.invoice_calculation_Info?.cancelled_gross_amount || 0;
  const aprvDiscAmt = calcInfo?.invoice_calculation_Info?.approved_discount_amount || 0;
  const cancelDiscAmt = calcInfo?.invoice_calculation_Info?.cancelled_discount_amount || 0;
  const aprvBeforeAmt = calcInfo?.invoice_calculation_Info?.approved_before_vat || 0;
  const cancelBeforeAmt = calcInfo?.invoice_calculation_Info?.cancelled_before_vat || 0;
  const aprvVatAmt = calcInfo?.invoice_calculation_Info?.approved_tax || 0;
  const cancelVatAmt = calcInfo?.invoice_calculation_Info?.cancelled_tax || 0;

  // cash
  const aprvCashVatAmt = calcInfo?.cash_calculation_Info?.approved_vat || 0;
  const aprvCashVatExmpt = calcInfo?.cash_calculation_Info?.approved_vat_exemption || 0;
  const cancelCashVatExmpt = calcInfo?.cash_calculation_Info?.cancelled_vat_exemption || 0;
  const aprvCashNet = calcInfo?.cash_calculation_Info?.approved_net_amount || 0;
  const cancelCashNet = calcInfo?.cash_calculation_Info?.cancelled_net_amount || 0;

  // credit
  const aprvCreditVatAmt = calcInfo?.credit_calculation_Info?.approved_vat || 0;
  const aprvCreditVatExmpt = calcInfo?.credit_calculation_Info?.approved_vat_exemption || 0;
  const cancelCreditVatExmpt = calcInfo?.credit_calculation_Info?.cancelled_vat_exemption || 0;
  const aprvCreditNet = calcInfo?.credit_calculation_Info?.approved_net_amount || 0;
  const cancelCreditNet = calcInfo?.credit_calculation_Info?.cancelled_net_amount || 0;

  // insurance
  const aprvInsVatAmt = calcInfo?.insurance_calculation_Info?.approved_vat || 0;
  const aprvInsVatExmpt = calcInfo?.insurance_calculation_Info?.approved_vat_exemption || 0;
  const cancelInsVatExmpt = calcInfo?.insurance_calculation_Info?.cancelled_vat_exemption || 0;
  const aprvInsNet = calcInfo?.insurance_calculation_Info?.approved_net_amount || 0;
  const cancelInsNet = calcInfo?.insurance_calculation_Info?.cancelled_net_amount || 0;

  // credit note
  const crdAprvCashNet = calcInfo?.cash_credit_note_calculation_Info?.approved_net_amount || 0;
  const crdCancelCashNet = calcInfo?.cash_credit_note_calculation_Info?.cancelled_net_amount || 0;
  const crdAprvCreditNet = calcInfo?.credit_note_calculation_Info?.approved_net_amount || 0;
  const crdCancelCreditNet = calcInfo?.credit_note_calculation_Info?.cancelled_net_amount || 0;
  const crdAprvInsNet = calcInfo?.insruance_credit_note_calculation_Info?.approved_net_amount || 0;
  const crdCancelInsNet = calcInfo?.insruance_credit_note_calculation_Info?.cancelled_net_amount || 0;

  const cashCrdtVatExmptAmt = calcInfo?.cash_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const creditCrdtVatExmptAmt = calcInfo?.credit_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const InsCrdtVatExmptAmt = calcInfo?.insruance_credit_note_calculation_Info?.approved_vat_exemption || 0;

  const cashCrdtVatAmt = calcInfo?.cash_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const creditCrdtVatAmt = calcInfo?.credit_credit_note_calculation_Info?.approved_vat_exemption || 0;
  const InsCrdtVatAmt = calcInfo?.insruance_credit_note_calculation_Info?.approved_vat_exemption || 0;

  // calculation
  var totalGrossAmt = aprvGross + cancelGross;
  const totalDiscAmt = aprvDiscAmt + cancelDiscAmt;
  // var totalBeforeAmt = aprvBeforeAmt + cancelBeforeAmt;
  var apprTotalVatAmt = aprvCashVatAmt + aprvCreditVatAmt + aprvInsVatAmt;
  var crdtTotalVatAmt = cashCrdtVatAmt + creditCrdtVatAmt + InsCrdtVatAmt;
  const aprvTotalVatExmptAmt = aprvCashVatExmpt + aprvCreditVatExmpt + aprvInsVatExmpt;
  const creditTotalVatExmptAmt = cashCrdtVatExmptAmt + creditCrdtVatExmptAmt + InsCrdtVatExmptAmt;
  const CanceTotalVatExmptAmt = cancelCashVatExmpt + cancelCreditVatExmpt + cancelInsVatExmpt;
  // var totalVatExmptAmt = aprvTotalVatExmptAmt + CanceTotalVatExmptAmt;
  const aprvTotalNetAmt = aprvCashNet + aprvCreditNet + aprvInsNet;
  const CanceTotalNetAmt = cancelCashNet + cancelCreditNet + cancelInsNet;
  const CreditaprvTotalNetAmt = crdAprvCashNet + crdAprvCreditNet + crdAprvInsNet;
  const CreditCancelTotalNetAmt = crdCancelCashNet + crdCancelCreditNet + crdCancelInsNet;
  var totalNetAmt = aprvTotalNetAmt + CanceTotalNetAmt;
  const totalCancelledAmt = cancelCashNet + cancelCreditNet + cancelInsNet;
  const totalCreditNetAmt = CreditaprvTotalNetAmt + CreditCancelTotalNetAmt;
  // const totalAmt = aprvCashNet + aprvCreditNet + aprvInsNet;
  var totalBeforeAmt = totalGrossAmt - totalDiscAmt - totalCreditNetAmt;
  var totalVatAmt = apprTotalVatAmt - crdtTotalVatAmt;
  var totalVatExmptAmt = aprvTotalVatExmptAmt - creditTotalVatExmptAmt;
  const totalAmt = totalBeforeAmt + totalVatAmt - totalVatExmptAmt;

  return (
    <>
      <Box sx={calcWrapper}>
        <Box className="calclbl">
          <Box>{t('Gross Sales')}</Box>
          <Box className="calcvalue">{fNumber(totalGrossAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Discounts')}</Box>
          <Box className="calcvalue">{fNumber(totalDiscAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Credit Notes')}</Box>
          <Box className="calcvalue">{fNumber(totalCreditNetAmt) || 0}</Box>
        </Box>
        {/* <Box className="calclbl">
          <Box>{t('Cancelled')}</Box>
          <Box className="calcvalue">{fNumber(totalCancelledAmt) || 0}</Box>
        </Box> */}
        <Box className="calclbl">
          <Box>{t('Sales Before Vat')}</Box>
          <Box className="calcvalue">{fNumber(totalBeforeAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Vat Amount')}</Box>
          <Box className="calcvalue">{fNumber(totalVatAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Vat Exemption')}</Box>
          <Box className="calcvalue">{fNumber(totalVatExmptAmt) || 0}</Box>
        </Box>
        <Box className="calclbl">
          <Box>{t('Sales With Vat')}</Box>
          <Box className="calcvalue">{fNumber(totalAmt) || 0}</Box>
        </Box>
        {/* <Box className="calclbl">
          <Box>{t('net_amount')}</Box>
          <Box className="calcvalue">{fNumber(totalNetAmt) || 0}</Box>
        </Box> */}
      </Box>
    </>
  );
};

export default SalesReportFooter;
