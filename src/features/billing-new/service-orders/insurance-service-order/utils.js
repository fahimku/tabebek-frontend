import { getGrossAmount } from 'src/constants/helper';

export const serviceOrderInsCalc = (arr, c_id, coInsPatientShare, coInsMax) => {
  let totalInsuranceBeforeVat = 0;
  let totalInsuranceVatAmount = 0;

  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;

  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;
  let singlePrice = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalInsuranceReceivable = 0;
  let totalInsuranceReceivableVat = 0;
  let patientExtraValue = 0;
  let totalVatExmpt = 0;

  let discountAmount = 0;
  let grossValue = 0;
  let qtyValue = 0;
  let taxValue = 0;
  let netAmount = 0;
  let indexedArr = null;
  let discountValue = 0;
  let insuranceVatAmount = 0;
  let patientShare = 0;
  let patientVat = 0;
  let insuranceShare = 0;
  let insuranceReceivable = 0;
  let insuranceReceivableVat = 0;

  arr?.length > 0 &&
    arr?.forEach((item, index) => {
      const isExempt = item?.vat_exemption
        ? item?.vat_exemption > 0
        : item?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
      discountAmount = item?.discount_amount;
      grossValue = parseFloat(item?.price || 0);
      qtyValue = parseFloat(item?.quantity || 0);
      discountValue = parseFloat(item?.discount || 0);
      taxValue = parseFloat(item?.tax ? item?.tax : item?.tax_information?.precentage);

      grossAmount = getGrossAmount(qtyValue, grossValue);

      // single price before vat
      singlePriceBeforeVat = grossAmount - discountAmount;

      singlePrice = grossAmount - discountAmount;

      vatAmount = (singlePrice / 100) * taxValue;
      var vatExmpt = isExempt ? vatAmount : 0;
      insuranceVatAmount = (singlePriceBeforeVat / 100) * taxValue;

      // patient share one by one and total
      patientShare = (singlePriceBeforeVat * coInsPatientShare) / 100;

      if (coInsMax > patientShare) {
        coInsMax -= patientShare;
      } else {
        patientExtraValue = patientShare - coInsMax;
        patientShare = coInsMax;
        coInsMax = 0;
      }

      patientVat = (patientShare / 100) * taxValue;

      totalPatientShare += patientShare;
      totalPatientVat += patientVat;
      // end patient share

      // insurance receivable one by one in table and total
      insuranceShare = 100 - coInsPatientShare;
      insuranceReceivable = (singlePriceBeforeVat * insuranceShare) / 100 + patientExtraValue;

      insuranceReceivableVat = (insuranceReceivable / 100) * taxValue;

      totalInsuranceReceivable += insuranceReceivable;
      totalInsuranceReceivableVat += insuranceReceivableVat;
      // end insurance receivable

      totalInsuranceBeforeVat += singlePriceBeforeVat;
      totalInsuranceVatAmount += insuranceVatAmount;

      netAmount = singlePrice + vatAmount - vatExmpt;

      indexedArr = arr[index];

      indexedArr.gross_amount = grossAmount;
      indexedArr.discount_amount = discountAmount;
      indexedArr.vat_amount = vatAmount;
      indexedArr.net_amount = netAmount;
      indexedArr.credit_insurance_share = insuranceReceivable;
      indexedArr.patient_share = patientShare;

      totalGrossAmount += grossAmount;
      totalDiscountAmount += Number(discountAmount);
      totalBeforeVat += singlePrice;
      totalVatAmount += vatAmount;
      totalVatExmpt += vatExmpt;
    });

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,
    totalVatExmpt,

    totalInsuranceBeforeVat,
    totalInsuranceVatAmount,
    totalPatientShare,
    totalPatientVat,
    totalInsuranceReceivable,
    totalInsuranceReceivableVat,
    patientExtraValue,
  };
};
