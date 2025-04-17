import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';
import { toFixedNumber } from 'src/utils/formatNumber';

export const cnCashItemsCalc = (mainArr, type) => {
  let grandTotals = {
    quantity: 0,
    gross_amount: 0,
    discount_amount: 0,
    before_vat: 0,
    vat: 0,
    citizen_vat_exemption: 0,
    net_amount: 0,
  };

  const newArr = mainArr?.map((item) => {
    const isExempt = type === 'ID';

    let {
      price = 0,
      quantity = 0,
      discount = 0,
      discount_amount = 0,
      item_disc_amt = 0,
      discount_type,
      vat,
      service_type,
    } = item;

    price = parseFloat(price);
    quantity = parseFloat(quantity);
    discount = parseFloat(discount);
    discount_amount = parseFloat(item_disc_amt);
    const taxRate = parseFloat(vat || 0);

    // if (service_type === 'Service' || service_type === 'Consultation') {
    const grossAmount = getGrossAmount(quantity, price);
    var discountAmt = 0;
    if (discount_type === 'AMT') {
      discountAmt = toFixedNumber(discount_amount * quantity || 0);
    } else {
      discountAmt = toFixedNumber(grossAmount * (discount / 100));
    }
    const beforeVat = toFixedNumber(grossAmount - discountAmt);
    const vatAmount = toFixedNumber((beforeVat * taxRate) / 100);
    const vatExempt = isExempt ? vatAmount : 0;
    const netAmount = beforeVat + vatAmount - vatExempt;
    // console.log({
    //   beforeVat,
    //   vatAmount,
    //   vatExempt,
    //   netAmount,
    //   isExempt,
    //   taxRate,
    //   discountAmt,
    //   discount_amount,
    //   price,
    //   quantity,
    //   discount,
    //   grossAmount,
    //   item_disc_amt,
    // });

    grandTotals.quantity += quantity;
    grandTotals.gross_amount += grossAmount;
    grandTotals.discount_amount += discountAmt;
    grandTotals.before_vat += beforeVat;
    grandTotals.vat += vatAmount;
    grandTotals.citizen_vat_exemption += vatExempt;
    grandTotals.net_amount += netAmount;

    return {
      ...item,
      gross_amount: grossAmount,
      discount,
      discount_amount: discountAmt,
      before_vat: beforeVat,
      vat: taxRate,
      vat_amount: vatAmount,
      vat_exemption: vatExempt,
      net_amount: netAmount,
      order_type: service_type,
      patient_vat_amount: vatAmount,
      net_patient_share: netAmount,
      patient_share: beforeVat,
      net_ins_credit_share: 0,
      ins_credit_vat_amount: 0,
      ins_credit_vat_exempt: 0,
      credit_insurance_share: 0,
    };
    // }
  });

  return { newArr, footerObj: grandTotals };
};

export const cnInsItemsCalc = (mainArr, type, coInsMax, coInsPatientShare) => {
  let grandTotals = {
    quantity: 0,
    gross_amount: 0,
    discount_amount: 0,
    before_vat: 0,
    vat_amount: 0,
    patient_share: 0,
    patient_vat_amount: 0,
    citizen_vat_exemption: 0,
    net_amount: 0,
    insurance_credit_receivable: 0,
    vat_on_insurance_credit_receivable: 0,
    citizen_vat_exemption_insurance_credit_receivable: 0,
    net_insurance_credit_receivable: 0,
  };

  const newArr = mainArr?.map((item) => {
    const isExempt = type === 'ID';
    let {
      price = 0,
      quantity = 0,
      discount = 0,
      discount_amount = 0,
      item_disc_amt = 0,
      discount_type,
      vat, // percentage of vat
      service_type,
    } = item;

    price = parseFloat(price);
    quantity = parseFloat(quantity);
    discount = parseFloat(discount);
    discount_amount = parseFloat(item_disc_amt);
    const taxRate = parseFloat(vat || 0);

    var grossAmount = getGrossAmount(quantity, price);
    var discountAmt = 0;
    if (discount_type === 'AMT') {
      discountAmt = toFixedNumber(discount_amount * quantity || 0);
    } else {
      discountAmt = toFixedNumber(grossAmount * (discount / 100));
    }
    var singlePriceBeforeVat = toFixedNumber(grossAmount - discountAmt);
    var patientExtraValue = 0;
    var vatExmpt = 0;
    var netAmount = 0;
    var vatAmount = 0;
    var insReceivable = 0;
    var spatientVat = 0;
    var netPatientShare = 0;
    var sInsReceivableVat = 0;
    var netInsReceivable = 0;

    // patient share one by one and total
    var spatientShare = toFixedNumber((singlePriceBeforeVat * coInsPatientShare) / 100);
    if (coInsMax > spatientShare) {
      coInsMax -= spatientShare;
    } else {
      patientExtraValue = toFixedNumber(spatientShare - coInsMax);
      spatientShare = coInsMax;
      coInsMax = 0;
    }

    spatientVat = toFixedNumber((spatientShare / 100) * taxRate);
    vatExmpt = isExempt ? spatientVat : 0;
    grandTotals.patient_share += spatientShare;
    grandTotals.patient_vat_amount += spatientVat;
    // end patient share

    // insurance receivable one by one in table and total
    var sInsShare = 100 - coInsPatientShare;
    insReceivable = toFixedNumber((singlePriceBeforeVat * sInsShare) / 100) + patientExtraValue;

    sInsReceivableVat = toFixedNumber((insReceivable / 100) * taxRate);

    grandTotals.insurance_credit_receivable += insReceivable;
    grandTotals.vat_on_insurance_credit_receivable += sInsReceivableVat;
    // end insurance receivable

    vatAmount = spatientVat + sInsReceivableVat;
    netPatientShare = spatientShare + spatientVat - vatExmpt;
    netInsReceivable = insReceivable + sInsReceivableVat;
    netAmount = netPatientShare + netInsReceivable;

    grandTotals.quantity += quantity;
    grandTotals.gross_amount += grossAmount;
    grandTotals.discount_amount += discountAmt;
    grandTotals.before_vat += singlePriceBeforeVat;
    grandTotals.vat_amount += vatAmount;
    grandTotals.citizen_vat_exemption += vatExmpt;
    grandTotals.citizen_vat_exemption_insurance_credit_receivable += 0;
    grandTotals.net_insurance_credit_receivable += netInsReceivable;
    grandTotals.net_amount += netPatientShare;

    return {
      ...item,
      gross_amount: grossAmount,
      discount_amount: discountAmt,
      vat: taxRate,
      vat_amount: vatAmount,
      patient_vat_amount: spatientVat,
      net_patient_share: netPatientShare,
      ins_credit_vat_amount: sInsReceivableVat,
      net_ins_credit_share: netInsReceivable,
      net_amount: netAmount,
      credit_insurance_share: insReceivable,
      patient_share: spatientShare,
      vat_exemption: vatExmpt,
      ins_credit_vat_exempt: 0,
      before_vat: singlePriceBeforeVat,
    };
  });
  console.log({ newArr, footerObj: grandTotals });

  return { newArr, footerObj: grandTotals };
};
