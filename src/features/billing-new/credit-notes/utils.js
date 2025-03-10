import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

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
    console.log({ item });

    let { price = 0, quantity = 0, discount = 0, discount_amount = 0, discount_type, vat: tax, service_type } = item;

    price = parseFloat(price);
    quantity = parseFloat(quantity);
    discount = parseFloat(discount);
    discount_amount = parseFloat(discount_amount);
    const taxRate = parseFloat(tax || 0);

    if (service_type === 'Service' || service_type === 'Consultation') {
      const grossAmount = getGrossAmount(quantity, price);
      const discountAmt =
        discount_type === 'AMT' ? discount_amount : parseFloat((grossAmount * (discount / 100)).toFixed(2));
      const beforeVat = grossAmount - discountAmt;
      const vatAmount = (beforeVat * taxRate) / 100;
      const vatExempt = isExempt ? vatAmount : 0;
      const netAmount = beforeVat + vatAmount - vatExempt;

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
    }
    return item;
  });

  return { newArr, footerObj: grandTotals };
};
