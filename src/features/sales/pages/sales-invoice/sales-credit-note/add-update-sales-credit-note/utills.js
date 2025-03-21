import { getGrossAmount } from 'src/constants/helper';
import { toFixedNumber } from 'src/utils/formatNumber';

export const salesCNItemsCalc = (mainArr) => {
  let grandTotals = {
    quantity: 0,
    gross_amount: 0,
    discount_amount: 0,
    before_vat: 0,
    vat_amount: 0,
    ins_receiveable: 0,
    ins_vat_amount: 0,
    insurance_vat_exempt: 0,
    net_ins_receiveable: 0,
  };

  const newArr = mainArr?.map((item) => {
    let {
      price = 0,
      quantity = 0,
      discount = 0,
      discount_amount = 0,
      discount_type,
      vat, // percentage of vat
    } = item;

    price = parseFloat(price);
    quantity = parseFloat(quantity);
    discount = parseFloat(discount);
    discount_amount = parseFloat(discount_amount);
    const taxRate = parseFloat(vat?.precentage || 0);

    var grossAmount = toFixedNumber(quantity * price);
    var discountAmt = 0;
    if (discount_type === 'AMT') {
      discountAmt = toFixedNumber(discount_amount * quantity || 0);
    } else {
      discountAmt = toFixedNumber(grossAmount * (discount / 100));
    }
    var singlePriceBeforeVat = toFixedNumber(grossAmount - discountAmt);
    var insReceivable = 0;
    var sInsReceivableVat = 0;
    var netInsReceivable = 0;

    // insurance receivable one by one in table and total
    var sInsShare = 100;
    insReceivable = toFixedNumber((singlePriceBeforeVat * sInsShare) / 100);

    sInsReceivableVat = toFixedNumber((insReceivable / 100) * taxRate);

    grandTotals.ins_receiveable += insReceivable;
    grandTotals.ins_vat_amount += sInsReceivableVat;
    // end insurance receivable

    netInsReceivable = insReceivable + sInsReceivableVat;

    grandTotals.quantity += quantity;
    grandTotals.gross_amount += grossAmount;
    grandTotals.discount_amount += discountAmt;
    grandTotals.before_vat += singlePriceBeforeVat;
    grandTotals.vat_amount += sInsReceivableVat;
    grandTotals.insurance_vat_exempt += 0;
    grandTotals.net_ins_receiveable += netInsReceivable;
    console.log({ sInsReceivableVat });

    return {
      ...item,
      gross_amount: grossAmount,
      discount_amount: discountAmt,
      vat_amount: sInsReceivableVat,
      credit_insurance_share: insReceivable,
      ins_credit_vat_amount: sInsReceivableVat,
      ins_credit_vat_exempt: 0,
      net_ins_credit_share: netInsReceivable,
      net_amount: netInsReceivable,
      before_vat: singlePriceBeforeVat,
    };
  });

  return { newArr, footerObj: grandTotals };
};
