import { getGrossAmount } from 'src/constants/helper';

export const cashItemsCalculation = (mainArr, c_id) => {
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
    const isExempt = i?.vat_exemption
      ? i?.vat_exemption > 0
      : i?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    var servicePkgObj = { ...i };
    var iPrice = parseFloat(i?.price || 0);
    var iQty = parseFloat(i?.quantity || 0);
    var iDisc = parseFloat(i?.discount || 0);
    var iDiscAmt = parseFloat(i?.discount_amount || 0);
    var iTax = parseFloat(i?.tax ? i?.tax : i?.tax_information?.precentage);

    if (i?.type === 'Service' || i?.type === 'Consultation') {
      var sGrossAmt = getGrossAmount(iQty, iPrice);
      const discAmt = sGrossAmt * (Number(iDisc) / 100);
      // var sDiscAmt = discAmt?.toFixed(6);
      var sDiscAmt = i?.discount_type === 'AMT' ? iDiscAmt : parseFloat(discAmt?.toFixed(2));
      var sNetBeforeVat = sGrossAmt - sDiscAmt;
      var sVatAmt = (sNetBeforeVat / 100) * iTax;
      var sVatExmpt = isExempt ? sVatAmt : 0;
      var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;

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
      };

      grandQty += iQty;
      grandGross += sGrossAmt;
      grandDiscAmt += sDiscAmt;
      grandBeforeVat += sNetBeforeVat;
      grandVat += sVatAmt;
      grandVatExempt += sVatExmpt;
      grandNetAmt += sNetAmt;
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

export const invoiceCreditItemsCalc = (arr, c_id, coinsurancePatientShare, coinsuranceMaximum) => {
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
        console.log({ servicePkgObj, isExempt });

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

        const combineVatExmpt = vatExmpt + creditVatExmpt;
        netAmount = singlePriceBeforeVat + vatAmount - combineVatExmpt;
        //  + patientVat - vatExmpt

        console.log({
          netAmount,
          singlePriceBeforeVat,
          vatAmount,
          combineVatExmpt,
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
