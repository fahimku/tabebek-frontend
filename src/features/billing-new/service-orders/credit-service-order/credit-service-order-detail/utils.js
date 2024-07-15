import { getGrossAmount } from 'src/constants/helper';

export const invoiceCreditServicesCalc = (arr, c_id, coinsurancePatientShare, coinsuranceMaximum, isDamt) => {
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let totalVatExmpt = 0;
  let totalQty = 0;

  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;
  let vatExmpt = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalCreditReceivable = 0;
  let totalCreditReceivableVat = 0;
  let patientExtraValue = 0;

  arr?.length > 0 &&
    arr?.forEach((item, index) => {
      const isExempt = item?.vat_exemption
        ? item?.vat_exemption > 0
        : item?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
      var iDisc = parseFloat(item?.discount || 0);
      const iDiscAmt = item?.discount_amount;
      const grossValue = item?.price;
      const qtyValue = item?.quantity;
      const taxValue = parseFloat(item?.tax ? item?.tax : item?.tax_information?.precentage);

      grossAmount = getGrossAmount(qtyValue, grossValue);
      const discAmt = grossAmount * (Number(iDisc) / 100);
      var sDiscAmt = isDamt ? iDiscAmt : parseFloat(discAmt?.toFixed(6));

      // single price before vat
      singlePriceBeforeVat = grossAmount - sDiscAmt;

      vatAmount = (singlePriceBeforeVat / 100) * taxValue;

      // patient share one by one and total
      const patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

      // credit receivable one by one in table and total
      const creditShare = 100 - coinsurancePatientShare;
      let creditReceivable = parseFloat((singlePriceBeforeVat * creditShare) / 100);

      /*
          AUTHOR RIZWAN ULLAH:
          condition to pay amount from credit company
          balance and add greater amount(patientExtraValue) to patient balance.
        */

      if (coinsuranceMaximum > creditReceivable) {
        coinsuranceMaximum -= creditReceivable;
      } else {
        patientExtraValue = creditReceivable - coinsuranceMaximum;
        creditReceivable = coinsuranceMaximum;
        coinsuranceMaximum = 0;
      }

      var allPatientShare = patientShare + patientExtraValue;

      const patientVat = (allPatientShare / 100) * taxValue;
      vatExmpt = isExempt ? (allPatientShare / 100) * taxValue : 0;

      totalPatientShare += allPatientShare;
      totalPatientVat += patientVat;
      // end patient share

      const creditReceivableVat = (creditReceivable / 100) * taxValue;

      totalCreditReceivable += creditReceivable;
      totalCreditReceivableVat += creditReceivableVat;
      // end credit receivable

      const netAmount = singlePriceBeforeVat + creditReceivableVat;
      //  + patientVat - vatExmpt

      const indexedArr = arr[index];

      indexedArr.gross_amount = grossAmount;
      indexedArr.discount_amount = sDiscAmt;
      indexedArr.vat_amount = vatAmount;
      indexedArr.net_amount = netAmount;
      indexedArr.credit_insurance_share = creditReceivable;
      indexedArr.patient_share = allPatientShare;
      indexedArr.vat_exemption = vatExmpt;
      indexedArr.before_vat = singlePriceBeforeVat;

      totalGrossAmount += grossAmount;
      totalDiscountAmount += Number(sDiscAmt);
      totalBeforeVat += singlePriceBeforeVat;
      totalVatAmount += vatAmount;
      totalVatExmpt += vatExmpt;
      totalQty += qtyValue;
    });

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,
    totalVatExmpt,
    totalQty,

    totalPatientShare,
    totalPatientVat,
    totalCreditReceivable,
    totalCreditReceivableVat,
  };
};
