import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

export const cashItemsCalculation = (mainArr, c_id, type) => {
  var newArr = [];
  var grandQty = 0;
  var grandGross = 0;
  var grandDiscAmt = 0;
  var grandBeforeVat = 0;
  var grandVat = 0;
  var grandVatExempt = 0;
  var grandNetAmt = 0;
  var footerObj = null;
  mainArr?.map((i) => {
    // const isExempt = i?.vat_exemption
    //   ? i?.vat_exemption > 0
    //   : i?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    const isExempt = type === 'ID';
    var servicePkgObj = { ...i };
    var iPrice = parseFloat(i?.price || 0);
    var iQty = parseFloat(i?.quantity || 0);
    var iDisc = parseFloat(i?.discount || 0);
    var iDiscAmt = parseFloat(i?.discount_amount || 0);
    var iTax = parseFloat(i?.tax ? i?.tax : i?.tax_information?.precentage || 0);

    if (i?.type === 'Service' || i?.type === 'Consultation') {
      var sGrossAmt = getGrossAmount(iQty, iPrice);
      const discAmt = sGrossAmt * (Number(iDisc) / 100);
      // var sDiscAmt = discAmt?.toFixed(6);
      var sDiscAmt = i?.discount_type === 'AMT' ? iDiscAmt : parseFloat(discAmt?.toFixed(2));
      var sNetBeforeVat = sGrossAmt - sDiscAmt;
      var sVatAmt = (sNetBeforeVat / 100) * iTax;
      var sVatExmpt = isExempt ? sVatAmt : 0;
      var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
      // console.log(
      //   {
      //     iDisc,
      //     iDiscAmt,
      //     sDiscAmt,
      //   },
      //   discAmt?.toFixed(6)
      // );
      servicePkgObj = {
        ...i,
        gross_amount: sGrossAmt,
        discount: iDisc,
        discount_amount: sDiscAmt,
        before_vat: sNetBeforeVat,
        tax: iTax,
        vat: sVatAmt,
        vat_exemption: sVatExmpt,
        net_amount: sNetAmt,
        order_type: i?.service_type,
        patient_vat_amount: sVatAmt,
        net_patient_share: sNetAmt,
        patient_share: sNetBeforeVat,
        net_ins_credit_share: 0,
        ins_credit_vat_amount: 0,
        ins_credit_vat_exempt: 0,
        credit_insurance_share: 0,
      };

      grandQty += iQty;
      grandGross += sGrossAmt;
      grandDiscAmt += sDiscAmt;
      grandBeforeVat += sNetBeforeVat;
      grandVat += sVatAmt;
      grandVatExempt += sVatExmpt;
      grandNetAmt += sNetAmt;
    } else {
      var pkgPrice = 0;
      var pkgNetAmt = 0;
      var pkgGross = 0;
      var pkgBeforeVat = 0;
      var pkgDiscAmt = 0;
      var pkgVatExmpt = 0;
      var pkgVatAmt = 0;
      var pkgServices = [];
      i?.services?.map((sI) => {
        const isExempt = sI?.vat_exemption
          ? sI?.vat_exemption > 0
          : sI?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
        var sIPrice = parseFloat(sI?.price || 0);
        var sIQty = parseFloat(sI?.actual_quantity || 0);
        var sIDisc = parseFloat(sI?.discount || 0);
        var sIDiscAmt = parseFloat(sI?.discount_amount || 0);
        var iTax = parseFloat(sI?.tax ? sI?.tax : sI?.tax_information?.precentage);

        var newQty = iQty * sIQty;
        var newGrossAmount = getGrossAmount(newQty, sIPrice);
        const nDiscAmt = newGrossAmount * (Number(sIDisc) / 100);
        // var newDiscAmt = iQty * sI?.discount_amount;
        var newDiscAmt = sI?.discount_type === 'AMT' ? sIDiscAmt : parseFloat(nDiscAmt?.toFixed(2));
        var newBeforeVat = newGrossAmount - newDiscAmt;
        var newVatAmount = (newBeforeVat / 100) * iTax;
        var newVatExmpt = isExempt ? newVatAmount : 0;
        var newNetAmt = newBeforeVat + newVatAmount - newVatExmpt;

        var innerServiceObj = {
          ...sI,
          price: sIPrice,
          gross_amount: newGrossAmount,
          discount: sI?.discount || 0,
          discount_amount: newDiscAmt,
          before_vat: newBeforeVat,
          tax: iTax,
          vat: newVatAmount,
          vat_exemption: newVatExmpt,
          net_amount: newNetAmt,
          quantity: newQty,
          patient_vat_amount: newVatAmount,
          net_patient_share: newNetAmt,
          net_ins_credit_share: 0,
          ins_credit_vat_amount: 0,
          ins_credit_vat_exempt: 0,
          credit_insurance_share: 0,
        };

        pkgServices.push(innerServiceObj);

        pkgPrice += sIPrice;
        pkgNetAmt += newNetAmt;
        pkgGross += newGrossAmount;
        pkgBeforeVat += newBeforeVat;
        pkgDiscAmt += newDiscAmt;
        pkgVatExmpt += newVatExmpt;
        pkgVatAmt += newVatAmount;

        grandQty += newQty;
        grandGross += newGrossAmount;
        grandDiscAmt += newDiscAmt;
        grandBeforeVat += newBeforeVat;
        grandVat += newVatAmount;
        grandVatExempt += newVatExmpt;
        grandNetAmt += newNetAmt;
        return sI?.service_type;
      });

      servicePkgObj = {
        ...i,
        gross_amount: pkgGross,
        discount_amount: pkgDiscAmt,
        before_vat: pkgBeforeVat,
        vat: pkgVatAmt,
        vat_exemption: pkgVatExmpt,
        net_amount: pkgNetAmt,
        price: pkgPrice,
        services: pkgServices,
      };
    }
    newArr.push(servicePkgObj);
  });

  footerObj = {
    quantity: grandQty,
    gross_amount: grandGross,
    discount_amount: grandDiscAmt,
    before_vat: grandBeforeVat,
    vat: grandVat,
    citizen_vat_exemption: grandVatExempt,
    net_amount: grandNetAmt,
  };

  return { newArr, footerObj };
};

export const invoiceCreditItemsCalc = (arr, c_id, coinsurancePatientShare, coinsuranceMaximum, type) => {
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
        // const isExempt = item?.vat_exemption
        //   ? item?.vat_exemption > 0
        //   : item?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
        const isExempt = type === 'ID';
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

        var netPatientShare = allPatientShare + patientVat - vatExmpt;
        var netCrdtReceivable = creditReceivable + creditReceivableVat - creditVatExmpt;

        netAmount = netPatientShare + netCrdtReceivable;

        console.log({
          netAmount,
          singlePriceBeforeVat,
          vatAmount,
          vatExmpt,
          creditVatExmpt,
          patientVat,
          allPatientShare,
          patientExtraValue,
          patientShare,
        });

        servicePkgObj = {
          ...item,
          gross_amount: grossAmount,
          discount_amount: sDiscAmt,
          vat: vatAmount,
          tax: taxValue,
          patient_vat_amount: patientVat,
          net_patient_share: netPatientShare,
          ins_credit_vat_amount: creditReceivableVat,
          net_ins_credit_share: netCrdtReceivable,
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

export const invoiceInsuranceItemsCalc = (arr, c_id, coInsPatientShare, coInsMax, type) => {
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
        const isExempt = type === 'ID';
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
        var spatientVat = 0;
        var netPatientShare = 0;
        var sInsReceivableVat = 0;
        var netInsReceivable = 0;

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

          spatientVat = (spatientShare / 100) * iTax;
          vatExmpt = isExempt ? spatientVat : 0;
          totalPatientShare += spatientShare;
          totalPatientVat += spatientVat;
          // end patient share

          // insurance receivable one by one in table and total
          var sInsShare = 100 - coInsPatientShare;
          insReceivable = (singlePriceBeforeVat * sInsShare) / 100 + patientExtraValue;

          sInsReceivableVat = (insReceivable / 100) * iTax;

          totalInsuranceReceivable += insReceivable;
          totalInsuranceReceivableVat += sInsReceivableVat;
          // end insurance receivable

          vatAmount = spatientVat + sInsReceivableVat;
          netPatientShare = spatientShare + spatientVat - vatExmpt;
          netInsReceivable = insReceivable + sInsReceivableVat;
          netAmount = netPatientShare + netInsReceivable;
        }
        servicePkgObj = {
          ...item,
          gross_amount: sGrossAmt,
          // discount: iDisc,
          discount_amount: sDiscAmt,
          vat: vatAmount,
          tax: iTax,
          patient_vat_amount: spatientVat,
          net_patient_share: netPatientShare,
          ins_credit_vat_amount: sInsReceivableVat,
          net_ins_credit_share: netInsReceivable,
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
          const isExempt = type === 'ID';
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
          var insReceivable = 0;
          var spatientVat = 0;
          var netPatientShare = 0;
          var sInsReceivableVat = 0;
          var netInsReceivable = 0;

          if (item?.bill_type === 'Cash') {
            vatAmount = (singlePriceBeforeVat / 100) * sITax;
            vatExmpt = isExempt ? vatAmount : 0;
            allPatientShare = singlePriceBeforeVat;
            netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
            totalPatientVat += vatAmount;
            totalPatientShare += allPatientShare;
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

            spatientVat = (spatientShare / 100) * sITax;
            vatExmpt = isExempt ? spatientVat : 0;

            totalPatientShare += spatientShare;
            totalPatientVat += spatientVat;
            // end patient share

            // insurance receivable one by one in table and total
            var sInsShare = 100 - coInsPatientShare;
            var sInsReceivable = (singlePriceBeforeVat * sInsShare) / 100 + patientExtraValue;

            sInsReceivableVat = (sInsReceivable / 100) * sITax;

            totalInsuranceReceivable += sInsReceivable;
            totalInsuranceReceivableVat += sInsReceivableVat;
            // end insurance receivable

            vatAmount = spatientVat + sInsReceivableVat;
            netInsReceivable = singlePriceBeforeVat + sInsReceivableVat;
            netPatientShare = singlePriceBeforeVat + spatientVat;
            netAmount = singlePriceBeforeVat + spatientVat + sInsReceivableVat;
          }
          var innerServiceObj = {
            ...sI,
            gross_amount: sGrossAmt,
            discount: sIDisc,
            discount_amount: sDiscAmt,
            before_vat: singlePriceBeforeVat,
            tax: sITax,
            patient_vat_amount: spatientVat,
            net_patient_share: netPatientShare,
            ins_credit_vat_amount: sInsReceivableVat,
            net_ins_credit_share: netInsReceivable,
            vat: vatAmount,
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
