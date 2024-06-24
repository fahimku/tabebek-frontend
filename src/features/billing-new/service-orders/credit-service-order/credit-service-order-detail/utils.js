import { getGrossAmount } from 'src/constants/helper';

export const invoiceCreditServicesCalc = (arr, coinsurancePatientShare, coinsuranceMaximum) => {
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;

  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalCreditReceivable = 0;
  let totalCreditReceivableVat = 0;
  let patientExtraValue = 0;
  let isMoveForward = false;

  if (arr?.length > 0) {
    // var newcheckValue = arr?.findIndex((item) => item?.checkbox_status);
    arr?.forEach((item, index) => {
      // if (item.checkbox_status === true) {
      const discountAmount = item?.discount_amount;
      const grossValue = item?.price;
      const qtyValue = item?.quantity;
      const taxValue = item?.tax;

      if (qtyValue < 1) isMoveForward = true;

      grossAmount = getGrossAmount(qtyValue, grossValue);

      // single price before vat
      singlePriceBeforeVat = grossAmount - discountAmount;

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
      
      const patientVat = ((patientShare + patientExtraValue) / 100) * taxValue;

      totalPatientShare += patientShare + patientExtraValue;
      totalPatientVat += patientVat;
      // end patient share

      const creditReceivableVat = (creditReceivable / 100) * taxValue;

      totalCreditReceivable += creditReceivable;
      totalCreditReceivableVat += creditReceivableVat;
      // end credit receivable

      const netAmount = singlePriceBeforeVat + vatAmount;

      const indexedArr = arr[index];

      indexedArr.gross_amount = grossAmount;
      indexedArr.discount_amount = discountAmount;
      indexedArr.vat_amount = vatAmount;
      indexedArr.net_amount = netAmount;
      indexedArr.credit_insurance_share = creditReceivable;
      indexedArr.patient_share = patientShare + patientExtraValue;

      totalGrossAmount += grossAmount;
      totalDiscountAmount += Number(discountAmount);
      totalBeforeVat += singlePriceBeforeVat;
      totalVatAmount += vatAmount;

      // console.log({
      //   coinsuranceMaximum,
      //   creditReceivable,
      //   patientExtraValue,
      //   coinsurancePatientShare,
      //   creditShare,
      // });
      // } else {
      //   if (newcheckValue < 0) isMoveForward = true;
      // }
    });
  }
  //  else {
  //   isMoveForward = true;
  // }
  // var moveBtn = document.getElementById('move_forward');
  // if (moveBtn) {
  //   moveBtn.disabled = isMoveForward;
  //   moveBtn.style.backgroundColor = isMoveForward ? 'rgba(0, 0, 0, 0.12)' : '#0e90a9';
  // }

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,

    totalPatientShare,
    totalPatientVat,
    totalCreditReceivable,
    totalCreditReceivableVat,
    patientExtraValue,
  };
};
