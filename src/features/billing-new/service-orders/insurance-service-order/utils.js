import { getGrossAmount } from 'src/constants/helper';

export const serviceOrderInsCalc = (arr, c_id, coInsPatientShare, coInsMax, isDamt) => {
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let totalVatExmpt = 0;

  let grossAmount = 0;
  let vatAmount = 0;
  let singlePrice = 0;
  let vatExmpt = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalInsuranceReceivable = 0;
  let totalInsuranceReceivableVat = 0;
  let patientExtraValue = 0;

  let discountAmount = 0;
  let grossValue = 0;
  let qtyValue = 0;
  let taxValue = 0;
  let netAmount = 0;
  let totalQty = 0;
  let indexedArr = null;
  let discountValue = 0;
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
      const discAmt = grossAmount * (Number(discountValue) / 100);
      var sDiscAmt = isDamt ? discountAmount : parseFloat(discAmt?.toFixed(6));

      singlePrice = grossAmount - sDiscAmt;

      // patient share one by one and total
      patientShare = (singlePrice * coInsPatientShare) / 100;

      if (coInsMax > patientShare) {
        coInsMax -= patientShare;
      } else {
        patientExtraValue = patientShare - coInsMax;
        patientShare = coInsMax;
        coInsMax = 0;
      }

      patientVat = (patientShare / 100) * taxValue;
      vatExmpt = isExempt ? (patientShare / 100) * taxValue : 0;
      // console.log(isExempt, item?.vat_exemption);

      totalPatientShare += patientShare;
      totalPatientVat += patientVat;
      // end patient share

      // insurance receivable one by one in table and total
      insuranceShare = 100 - coInsPatientShare;
      insuranceReceivable = (singlePrice * insuranceShare) / 100 + patientExtraValue;

      insuranceReceivableVat = (insuranceReceivable / 100) * taxValue;

      totalInsuranceReceivable += insuranceReceivable;
      totalInsuranceReceivableVat += insuranceReceivableVat;
      // end insurance receivable

      netAmount = singlePrice + insuranceReceivableVat + patientVat - vatExmpt;
      vatAmount = patientVat + insuranceReceivableVat;
      indexedArr = arr[index];

      indexedArr.gross_amount = grossAmount;
      indexedArr.before_vat = singlePrice;
      indexedArr.discount_amount = sDiscAmt;
      indexedArr.vat_amount = vatAmount;
      indexedArr.net_amount = netAmount;
      indexedArr.credit_insurance_share = insuranceReceivable;
      indexedArr.patient_share = patientShare;
      indexedArr.vat_exemption = vatExmpt;

      totalGrossAmount += grossAmount;
      totalDiscountAmount += Number(sDiscAmt);
      totalBeforeVat += singlePrice;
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
    totalInsuranceReceivable,
    totalInsuranceReceivableVat,
    patientExtraValue,
  };
};
