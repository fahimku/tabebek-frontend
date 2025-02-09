import { getGrossAmount } from 'src/constants/helper';

export const serviceOrderInsCalc = (arr, c_id, coInsPatientShare, coInsMax, type) => {
  var newArr = [];
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let totalVatExmpt = 0;
  let totalQty = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalInsuranceReceivable = 0;
  let totalInsuranceReceivableVat = 0;
  let totalInsuranceVatExmpt = 0;

  arr?.length > 0 &&
    arr?.forEach((item, index) => {
      var servicePkgObj = { ...item };

      if (item?.type === 'Service' || item?.type === 'Consultation') {
        // const isExempt = item?.vat_exemption
        //   ? item?.vat_exemption > 0
        //   : item?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
        const isExempt = type === "ID";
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
        var netAmount = 0;
        var vatAmount = 0;
        var insReceivable = 0;
        var allPatientShare = 0;

        if (item?.bill_type === 'Cash') {
          vatAmount = (singlePriceBeforeVat / 100) * iTax;
          vatExmpt = isExempt ? vatAmount : 0;
          netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
          allPatientShare = singlePriceBeforeVat;
          totalPatientShare += singlePriceBeforeVat;
          totalPatientVat += vatAmount;
          insReceivable = 0;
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

          var spatientVat = (spatientShare / 100) * iTax;
          vatExmpt = isExempt ? spatientVat : 0;
          totalPatientShare += spatientShare;
          totalPatientVat += spatientVat;
          // end patient share

          // insurance receivable one by one in table and total
          var sInsShare = 100 - coInsPatientShare;
          insReceivable = (singlePriceBeforeVat * sInsShare) / 100 + patientExtraValue;

          var sInsReceivableVat = (insReceivable / 100) * iTax;

          totalInsuranceReceivable += insReceivable;
          totalInsuranceReceivableVat += sInsReceivableVat;
          // end insurance receivable

          vatAmount = spatientVat + sInsReceivableVat;

          var netPatientShare = spatientShare + spatientVat - vatExmpt;
          var netInsReceivable = insReceivable + sInsReceivableVat;
          netAmount = netPatientShare + netInsReceivable;
        }
        servicePkgObj = {
          ...item,
          gross_amount: sGrossAmt,
          // discount: iDisc,
          discount_amount: sDiscAmt,
          vat_amount: vatAmount,
          tax: iTax,
          net_amount: netAmount,
          credit_insurance_share: insReceivable,
          patient_share: allPatientShare,
          vat_exemption: vatExmpt,
          ins_credit_vat_exempt: 0,
          before_vat: singlePriceBeforeVat,
        };
        totalGrossAmount += sGrossAmt;
        totalDiscountAmount += Number(sDiscAmt);
        totalBeforeVat += singlePriceBeforeVat;
        totalVatAmount += vatAmount;
        totalVatExmpt += vatExmpt;
        totalQty += iQty;
        totalInsuranceVatExmpt += 0;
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
          var iQty = parseFloat(item?.quantity || 0);
          // const isExempt = sI?.vat_exemption
          //   ? sI?.vat_exemption > 0
          //   : sI?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
          const isExempt = type === "ID";
          var sIPrice = parseFloat(sI?.price || 0);
          var sIQty = parseFloat(sI?.actual_quantity || 0);
          var sIDisc = parseFloat(sI?.discount || 0);
          var sIDiscAmt = parseFloat(sI?.discount_amount || 0);
          var sITax = parseFloat(sI?.tax ? sI?.tax : sI?.tax_information?.precentage);
          var newQty = iQty * sIQty;
          var sGrossAmt = getGrossAmount(newQty, sIPrice);
          var discAmt = sGrossAmt * (sIDisc / 100);
          var sDiscAmt = sI?.discount_type === 'AMT' ? sIDiscAmt : parseFloat(discAmt?.toFixed(2));
          var singlePriceBeforeVat = sGrossAmt - sDiscAmt;
          var patientExtraValue = 0;
          var vatExmpt = 0;
          var allPatientShare = 0;
          var netAmount = 0;
          var vatAmount = 0;
          var sInsReceivable = 0;

          if (item?.bill_type === 'Cash') {
            vatAmount = (singlePriceBeforeVat / 100) * sITax;
            vatExmpt = isExempt ? vatAmount : 0;
            netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
            allPatientShare = singlePriceBeforeVat;
            totalPatientShare += singlePriceBeforeVat;
            totalPatientVat += vatAmount;
            sInsReceivable = 0;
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

            var spatientVat = (spatientShare / 100) * sITax;
            vatExmpt = isExempt ? spatientVat : 0;

            totalPatientShare += spatientShare;
            totalPatientVat += spatientVat;
            // end patient share

            // insurance receivable one by one in table and total
            var sInsShare = 100 - coInsPatientShare;
            sInsReceivable = (singlePriceBeforeVat * sInsShare) / 100 + patientExtraValue;

            var sInsReceivableVat = (sInsReceivable / 100) * sITax;

            totalInsuranceReceivable += sInsReceivable;
            totalInsuranceReceivableVat += sInsReceivableVat;
            // end insurance receivable

            vatAmount = spatientVat + sInsReceivableVat;
            netAmount = singlePriceBeforeVat + spatientVat + sInsReceivableVat - vatExmpt;
          }
          var innerServiceObj = {
            ...sI,
            gross_amount: sGrossAmt,
            discount: sIDisc,
            discount_amount: sDiscAmt,
            before_vat: singlePriceBeforeVat,
            tax: sITax,
            vat_amount: vatAmount,
            net_amount: netAmount,
            vat_exemption: vatExmpt,
            order_type: sI?.service_type,
            credit_insurance_share: sInsReceivable,
            patient_share: allPatientShare,
          };
          pkgServices.push(innerServiceObj);

          pkgPrice += sIPrice;
          pkgNetAmt += netAmount;
          pkgGross += sGrossAmt;
          pkgBeforeVat += singlePriceBeforeVat;
          pkgDiscAmt += sDiscAmt;
          pkgVatExmpt += vatExmpt;
          pkgVatAmt += vatAmount;
          pkgCreditInsShare += sInsReceivable;
          pkgPatientShare += allPatientShare;

          totalGrossAmount += sGrossAmt;
          totalDiscountAmount += Number(sDiscAmt);
          totalBeforeVat += singlePriceBeforeVat;
          totalVatAmount += vatAmount;
          totalVatExmpt += vatExmpt;
          totalQty += newQty;
        });
        servicePkgObj = {
          ...item,
          price: pkgPrice,
          gross_amount: pkgGross,
          discount_amount: pkgDiscAmt,
          before_vat: pkgBeforeVat,
          vat_amount: pkgVatAmt,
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
