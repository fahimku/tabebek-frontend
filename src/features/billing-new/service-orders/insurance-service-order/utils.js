import { getGrossAmount } from 'src/constants/helper';

export const serviceOrderInsCalc = (arr, c_id, coInsPatientShare, coInsMax) => {
  var newArr = [];
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let totalVatExmpt = 0;
  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalInsuranceReceivable = 0;
  let totalInsuranceReceivableVat = 0;
  let totalInsuranceVatExmpt = 0;
  let totalQty = 0;

  arr?.length > 0 &&
    arr?.forEach((item, index) => {
      var servicePkgObj = { ...item };

      if (item?.type === 'Service' || item?.type === 'Consultation') {
        const isExempt = item?.vat_exemption
          ? item?.vat_exemption > 0
          : item?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
        var iDiscAmt = parseFloat(item?.discount_amount || 0);
        var iPrice = parseFloat(item?.price || 0);
        var iQty = parseFloat(item?.quantity || 0);
        var iDisc = parseFloat(item?.discount || 0);
        var iTax = parseFloat(item?.tax ? item?.tax : item?.tax_information?.precentage);
        var sGrossAmt = getGrossAmount(iQty, iPrice);
        var discAmt = sGrossAmt * (iDisc / 100);
        var sDiscAmt = item?.discount_type === 'AMT' ? iDiscAmt : parseFloat(discAmt?.toFixed(2));
        var singlePriceBeforeVat = sGrossAmt - sDiscAmt;
        var patientExtraValue = 0;
        var vatExmpt = 0;
        var allPatientShare = 0;
        var netAmount = 0;
        var vatAmount = 0;
        var insReceivable = 0;
        var insVatExmpt = 0;

        if (item?.bill_type === 'Cash') {
          vatAmount = (singlePriceBeforeVat / 100) * iTax;
          vatExmpt = isExempt ? vatAmount : 0;
          allPatientShare = singlePriceBeforeVat;
          netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
          totalPatientVat += vatAmount;
          totalPatientShare += allPatientShare;
          insReceivable = 0;
          insVatExmpt = 0;
          totalInsuranceReceivable += 0;
          totalInsuranceReceivableVat += 0;
        } else {
          // patient share one by one and total
          var spatientShare = (singlePriceBeforeVat * coInsPatientShare) / 100;
          if (coInsMax > spatientShare) {
            coInsMax -= spatientShare;
          } else {
            patientExtraValue = spatientShare - coInsMax;
            spatientShare = coInsMax;
            coInsMax = 0;
          }

          allPatientShare = spatientShare;

          var spatientVat = (allPatientShare / 100) * iTax;
          vatExmpt = isExempt ? spatientVat : 0;
          // console.log(isExempt, item?.vat_exemption);

          totalPatientShare += allPatientShare;
          totalPatientVat += spatientVat;
          // end patient share

          // insurance receivable one by one in table and total
          var sInsShare = 100 - coInsPatientShare;
          insReceivable = (singlePriceBeforeVat * sInsShare) / 100 + patientExtraValue;

          var sInsReceivableVat = (insReceivable / 100) * iTax;
          insVatExmpt = isExempt ? sInsReceivableVat : 0;

          totalInsuranceReceivable += insReceivable;
          totalInsuranceReceivableVat += sInsReceivableVat;
          // end insurance receivable

          const combineVatExmpt = vatExmpt + insVatExmpt;
          vatAmount = spatientVat + sInsReceivableVat;
          netAmount = singlePriceBeforeVat + spatientVat - combineVatExmpt;
        }
        servicePkgObj = {
          ...item,
          gross_amount: sGrossAmt,
          // discount: iDisc,
          discount_amount: sDiscAmt,
          vat_amount: vatAmount,
          net_amount: netAmount,
          credit_insurance_share: insReceivable,
          patient_share: allPatientShare,
          vat_exemption: vatExmpt,
          ins_credit_vat_exempt: insVatExmpt,
          before_vat: singlePriceBeforeVat,
        };
        totalGrossAmount += sGrossAmt;
        totalDiscountAmount += Number(sDiscAmt);
        totalBeforeVat += singlePriceBeforeVat;
        totalVatAmount += vatAmount;
        totalVatExmpt += vatExmpt;
        totalQty += iQty;
        totalInsuranceVatExmpt += insVatExmpt;
      }
      if (item?.type === 'Package') {
        var pkgServices = [];
        var pkgPrice = 0;
        var pkgNetAmt = 0;
        var pkgGross = 0;
        var pkgBeforeVat = 0;
        var pkgDiscAmt = 0;
        var pkgVatExmpt = 0;
        var pkgVatAmt = 0;
        var pkgCreditInsShare = 0;
        var pkgPatientShare = 0;
        item?.services?.map((sI) => {
          const isExempt = sI?.vat_exemption
            ? sI?.vat_exemption > 0
            : sI?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
          var sIPrice = parseFloat(sI?.price || 0);
          var sIQty = parseFloat(sI?.actual_quantity || 0);
          var sIDisc = parseFloat(sI?.discount || 0);
          var sIDiscAmt = parseFloat(sI?.discount_amount || 0);
          var sITax = parseFloat(sI?.tax ? sI?.tax : sI?.tax_information?.precentage);
          var patientExtraValue = 0;
          var newQty = iQty * sIQty;

          var sGrossAmt = getGrossAmount(newQty, sIPrice);
          var discAmt = sGrossAmt * (sIDisc / 100);
          var sDiscAmt = sI?.discount_type === 'AMT' ? sIDiscAmt : parseFloat(discAmt?.toFixed(2));
          var singlePriceBeforeVat = sGrossAmt - sDiscAmt;
          // patient share one by one and total
          var spatientShare = (singlePriceBeforeVat * coInsPatientShare) / 100;
          if (coInsMax > spatientShare) {
            coInsMax -= spatientShare;
          } else {
            patientExtraValue = spatientShare - coInsMax;
            spatientShare = coInsMax;
            coInsMax = 0;
          }

          var spatientVat = (spatientShare / 100) * sITax;
          var svatExmpt = isExempt ? (spatientShare / 100) * sITax : 0;
          // console.log(isExempt, item?.vat_exemption);

          totalPatientShare += spatientShare;
          totalPatientVat += spatientVat;
          // end patient share

          // insurance receivable one by one in table and total
          var sInsShare = 100 - coInsPatientShare;
          var sInsReceivable = (singlePriceBeforeVat * sInsShare) / 100 + patientExtraValue;

          var sInsReceivableVat = (sInsReceivable / 100) * sITax;

          totalInsuranceReceivable += sInsReceivable;
          totalInsuranceReceivableVat += sInsReceivableVat;
          // end insurance receivable

          var sNetAmt = singlePriceBeforeVat + sInsReceivableVat + spatientVat - svatExmpt;
          var svatAmt = spatientVat + sInsReceivableVat;
          var innerServiceObj = {
            ...sI,
            gross_amount: sGrossAmt,
            discount: sIDisc,
            discount_amount: sDiscAmt,
            before_vat: singlePriceBeforeVat,
            tax: sITax,
            vat: svatAmt,
            net_amount: sNetAmt,
            vat_exemption: svatExmpt,
            order_type: sI?.service_type,
            credit_insurance_share: sInsReceivable,
            patient_share: spatientShare,
          };
          pkgServices.push(innerServiceObj);

          pkgPrice += sIPrice;
          pkgNetAmt += sNetAmt;
          pkgGross += sGrossAmt;
          pkgBeforeVat += singlePriceBeforeVat;
          pkgDiscAmt += sDiscAmt;
          pkgVatExmpt += svatExmpt;
          pkgVatAmt += svatAmt;
          pkgCreditInsShare += sInsReceivable;
          pkgPatientShare += spatientShare;

          totalGrossAmount += sGrossAmt;
          totalDiscountAmount += Number(sDiscAmt);
          totalBeforeVat += singlePriceBeforeVat;
          totalVatAmount += svatAmt;
          totalVatExmpt += svatExmpt;
          totalQty += newQty;
        });
        servicePkgObj = {
          ...item,
          price: pkgPrice,
          gross_amount: pkgGross,
          discount_amount: pkgDiscAmt,
          before_vat: pkgBeforeVat,
          vat: pkgVatAmt,
          net_amount: pkgNetAmt,
          vat_exemption: pkgVatExmpt,
          credit_insurance_share: pkgCreditInsShare,
          patient_share: pkgPatientShare,
          services: pkgServices,
        };
      }
      newArr.push(servicePkgObj);
    });

  return {
    newArr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,
    totalVatExmpt,
    totalQty,

    totalPatientShare,
    totalInsuranceVatExmpt,
    totalPatientVat,
    totalInsuranceReceivable,
    totalInsuranceReceivableVat,
  };
};
