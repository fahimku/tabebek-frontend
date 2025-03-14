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
