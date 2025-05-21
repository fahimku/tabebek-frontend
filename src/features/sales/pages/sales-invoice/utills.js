import { getGrossAmount } from 'src/constants/helper';

export const cashSalesItemsCalc = (mainArr, type) => {
  var newArr = [];
  var grandQty = 0;
  var grandGross = 0;
  var grandDiscAmt = 0;
  var grandBeforeVat = 0;
  var grandVat = 0;
  var grandVatExempt = 0;
  var grandNetAmt = 0;
  var footerObj = null;
  console.log({ type });
  mainArr?.map((i) => {
    const isExempt = type === 'ID';
    var servicePkgObj = { ...i };
    var iPrice = parseFloat(i?.price || 0);
    var iQty = parseFloat(i?.quantity || 0);
    var iDisc = parseFloat(i?.discount || 0);
    var iDiscAmt = parseFloat(i?.discount_amount || 0);
    var iTax = parseFloat(i?.tax ? i?.tax : i?.tax_information?.precentage || 0);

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
