import { getGrossAmount } from 'src/constants/helper';

export const invoiceCreditServicesCalc = (arr, c_id, coinsurancePatientShare, coinsuranceMaximum) => {
  var newArr = [];
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let totalVatExmpt = 0;
  let totalCreditVatExmpt = 0;
  let totalQty = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalCreditReceivable = 0;
  let totalCreditReceivableVat = 0;
  let patientExtraValue = 0;

  arr?.length > 0 &&
    arr?.forEach((item, index) => {
      var servicePkgObj = { ...item };
      if (item?.type === 'Service' || item?.type === 'Consultation') {
        const isExempt = item?.vat_exemption
          ? item?.vat_exemption > 0
          : item?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
        var iDisc = parseFloat(item?.discount || 0);
        const iDiscAmt = item?.discount_amount;
        const grossValue = item?.price;
        const qtyValue = item?.quantity;
        const taxValue = parseFloat(item?.tax ? item?.tax : item?.tax_information?.precentage);
        var netAmount = 0;
        var creditReceivable = 0;
        var allPatientShare = 0;
        var vatExmpt = 0;
        var creditVatExmpt = 0;

        var grossAmount = getGrossAmount(qtyValue, grossValue);
        const discAmt = grossAmount * (Number(iDisc) / 100);
        var sDiscAmt = item?.discount_type === 'AMT' ? iDiscAmt : parseFloat(discAmt?.toFixed(2));

        // single price before vat
        var singlePriceBeforeVat = grossAmount - sDiscAmt;

        var vatAmount = (singlePriceBeforeVat / 100) * taxValue;
        console.log(item?.bill_type);

        if (item?.bill_type === 'Cash') {
          vatExmpt = isExempt ? vatAmount : 0;
          allPatientShare = singlePriceBeforeVat;
          netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
          totalPatientVat += vatAmount;
          totalPatientShare += allPatientShare;
          creditReceivable = 0;
          creditVatExmpt = 0;
          totalCreditReceivable += 0;
          totalCreditReceivableVat += 0;
        } else {
          // patient share one by one and total
          const patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

          // credit receivable one by one in table and total
          const creditShare = 100 - coinsurancePatientShare;
          creditReceivable = parseFloat((singlePriceBeforeVat * creditShare) / 100);

          /*
          AUTHOR RIZWAN ULLAH:
          condition to pay amount from credit company
          balance and add greater amount(patientExtraValue) to patient balance.
          coinsuranceMaximum-> here coinsuranceMaximum is credit company pyaable amount
        */

          if (coinsuranceMaximum > creditReceivable) {
            coinsuranceMaximum -= creditReceivable;
          } else {
            patientExtraValue = creditReceivable - coinsuranceMaximum;
            creditReceivable = coinsuranceMaximum;
            coinsuranceMaximum = 0;
          }

          allPatientShare = patientShare + patientExtraValue;

          const patientVat = (allPatientShare / 100) * taxValue;
          vatExmpt = isExempt ? patientVat : 0;

          totalPatientShare += allPatientShare;
          totalPatientVat += patientVat;
          // end patient share

          const creditReceivableVat = (creditReceivable / 100) * taxValue;
          creditVatExmpt = isExempt ? creditReceivableVat : 0;

          totalCreditReceivable += creditReceivable;
          totalCreditReceivableVat += creditReceivableVat;
          // end credit receivable

          const combineVatExmpt = vatExmpt + creditVatExmpt;
          netAmount = singlePriceBeforeVat + vatAmount - combineVatExmpt;
          //  + patientVat - vatExmpt
        }

        servicePkgObj = {
          ...item,
          gross_amount: grossAmount,
          discount_amount: sDiscAmt,
          vat_amount: vatAmount,
          net_amount: netAmount,
          credit_insurance_share: creditReceivable,
          patient_share: allPatientShare,
          vat_exemption: vatExmpt,
          ins_credit_vat_exempt: creditVatExmpt,
          before_vat: singlePriceBeforeVat,
        };

        totalGrossAmount += grossAmount;
        totalDiscountAmount += Number(sDiscAmt);
        totalBeforeVat += singlePriceBeforeVat;
        totalVatAmount += vatAmount;
        totalVatExmpt += vatExmpt;
        totalCreditVatExmpt += creditVatExmpt;
        totalQty += qtyValue;
      }

      if (item?.type === 'Package') {
        var pkgServices = [];
        var pkgPrice = 0;
        var pkgNetAmt = 0;
        var pkgGross = 0;
        var pkgBeforeVat = 0;
        var pkgDiscAmt = 0;
        var pkgVatExmpt = 0;
        var pkgCreditVatExmpt = 0;
        var pkgVatAmt = 0;
        var pkgCreditInsShare = 0;
        var pkgPatientShare = 0;
        item?.services?.map((sI) => {
          const isExempt = sI?.vat_exemption
            ? sI?.vat_exemption > 0
            : sI?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
          var iDisc = parseFloat(sI?.discount || 0);
          var iQty = parseFloat(item?.quantity || 0);
          var sIQty = parseFloat(sI?.actual_quantity || 0);
          var sIPrice = parseFloat(sI?.price || 0);
          const iDiscAmt = sI?.discount_amount;
          const grossValue = sI?.price;
          const taxValue = parseFloat(sI?.tax ? sI?.tax : sI?.tax_information?.precentage);
          var newQty = iQty * sIQty;
          var netAmount = 0;
          var creditReceivable = 0;
          var allPatientShare = 0;
          var vatExmpt = 0;
          var creditVatExmpt = 0;
          // ----------------

          var grossAmount = getGrossAmount(newQty, grossValue);
          const discAmt = grossAmount * (Number(iDisc) / 100);
          var sDiscAmt = sI?.discount_type === 'AMT' ? iDiscAmt : parseFloat(discAmt?.toFixed(2));

          // single price before vat
          var singlePriceBeforeVat = grossAmount - sDiscAmt;

          var vatAmount = (singlePriceBeforeVat / 100) * taxValue;
          if (item?.bill_type === 'Cash') {
            vatExmpt = isExempt ? vatAmount : 0;
            allPatientShare = singlePriceBeforeVat;
            netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
            totalPatientVat += vatAmount;
            totalPatientShare += allPatientShare;
            creditReceivable = 0;
            creditVatExmpt = 0;
            totalCreditReceivable += 0;
            totalCreditReceivableVat += 0;
          } else {
            // patient share one by one and total
            const patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

            // credit receivable one by one in table and total
            const creditShare = 100 - coinsurancePatientShare;
            creditReceivable = parseFloat((singlePriceBeforeVat * creditShare) / 100);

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

            allPatientShare = patientShare + patientExtraValue;

            const patientVat = (allPatientShare / 100) * taxValue;
            vatExmpt = isExempt ? (allPatientShare / 100) * taxValue : 0;

            totalPatientShare += allPatientShare;
            totalPatientVat += patientVat;
            // end patient share

            const creditReceivableVat = (creditReceivable / 100) * taxValue;
            creditVatExmpt = isExempt ? creditReceivableVat : 0;

            totalCreditReceivable += creditReceivable;
            totalCreditReceivableVat += creditReceivableVat;
            // end credit receivable

            const combineVatExmpt = vatExmpt + creditVatExmpt;
            netAmount = singlePriceBeforeVat + vatAmount - combineVatExmpt;
            //  + patientVat - vatExmpt
          }
          // vat_exemption + row?.ins_credit_vat_exempt
          var innerServiceObj = {
            ...sI,
            quantity: newQty,
            gross_amount: grossAmount,
            discount_amount: sDiscAmt,
            vat_amount: vatAmount,
            net_amount: netAmount,
            credit_insurance_share: creditReceivable,
            patient_share: allPatientShare,
            vat_exemption: vatExmpt,
            ins_credit_vat_exempt: creditVatExmpt,
            before_vat: singlePriceBeforeVat,
          };
          console.log({
            quantity: newQty,
            gross_amount: grossAmount,
            discount_amount: sDiscAmt,
            vat_amount: vatAmount,
            net_amount: netAmount,
            credit_insurance_share: creditReceivable,
            patient_share: allPatientShare,
            vat_exemption: vatExmpt,
            ins_credit_vat_exempt: creditVatExmpt,
            before_vat: singlePriceBeforeVat,
          });
          pkgServices.push(innerServiceObj);

          pkgPrice += sIPrice;
          pkgNetAmt += netAmount;
          pkgGross += grossAmount;
          pkgBeforeVat += singlePriceBeforeVat;
          pkgDiscAmt += sDiscAmt;
          pkgVatExmpt += vatExmpt;
          pkgCreditVatExmpt += creditVatExmpt;
          pkgVatAmt += vatAmount;
          pkgCreditInsShare += creditReceivable;
          pkgPatientShare += allPatientShare;

          totalGrossAmount += pkgGross;
          totalDiscountAmount += Number(pkgDiscAmt);
          totalBeforeVat += pkgBeforeVat;
          totalVatAmount += pkgVatAmt;
          totalVatExmpt += pkgVatExmpt;
          totalCreditVatExmpt += pkgCreditVatExmpt;
          totalQty += newQty;
        });

        servicePkgObj = {
          ...item,
          price: pkgPrice,
          gross_amount: pkgGross,
          discount_amount: pkgDiscAmt,
          vat_amount: pkgVatAmt,
          net_amount: pkgNetAmt,
          credit_insurance_share: pkgCreditInsShare,
          patient_share: pkgPatientShare,
          vat_exemption: pkgVatExmpt,
          before_vat: pkgBeforeVat,
          ins_credit_vat_exempt: pkgCreditVatExmpt,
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
    totalCreditVatExmpt,
    totalPatientVat,
    totalCreditReceivable,
    totalCreditReceivableVat,
  };
};
