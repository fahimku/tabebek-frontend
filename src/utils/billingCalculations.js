import { getDiscountAmount, getGrossAmount } from 'src/constants/helper';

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
    var taxCountryId = i?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
    var servicePkgObj = { ...i };
    var iPrice = parseFloat(i?.price);
    var iQty = parseFloat(i?.quantity);
    var iDisc = parseFloat(i?.discount);
    // var iDiscAmt = parseFloat(i?.discount_amount);
    var iTax = parseFloat(i?.tax_information?.precentage);

    if (i?.type === 'Service') {
      var sGrossAmt = getGrossAmount(iQty, iPrice);
      var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
      var sNetBeforeVat = sGrossAmt - sDiscAmt;
      var sVatAmt = (sNetBeforeVat / 100) * iTax;
      var sVatExmpt = taxCountryId ? sVatAmt : 0;
      var sNetAmt = sNetBeforeVat + sVatAmt - sVatExmpt;
      servicePkgObj = {
        ...i,
        gross_amount: sGrossAmt,
        discount: iDisc,
        discount_amount: sDiscAmt,
        before_vat: sNetBeforeVat,
        vat: sVatAmt,
        vat_exemption: sVatExmpt,
        net_amount: sNetAmt,
        order_type: i?.service_type,
      };

      grandQty += i?.quantity;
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
        var taxCountryId = sI?.tax_information?.exclude_nationality?.split(',')?.find((x) => x == c_id);
        var sIPrice = parseFloat(sI?.price);
        var sIQty = parseFloat(sI?.quantity);
        var sIDisc = parseFloat(sI?.discount);
        var iTax = parseFloat(sI?.tax_information?.precentage);
        console.log({ obj: i?.tax_information, c_id });

        var newQty = iQty * sIQty;
        var newGrossAmount = getGrossAmount(newQty, sIPrice);
        var newDiscAmt = getDiscountAmount(sIDisc, newQty, sIPrice);
        // var newDiscAmt = iQty * sI?.discount_amount;
        var newBeforeVat = newGrossAmount - newDiscAmt;
        var newVatAmount = (newBeforeVat / 100) * iTax;
        var newVatExmpt = taxCountryId ? newVatAmount : 0;
        var newNetAmt = newBeforeVat + newVatAmount - newVatExmpt;

        var innerServiceObj = {
          ...sI,
          price: sIPrice,
          gross_amount: newGrossAmount,
          discount: sI?.discount,
          discount_amount: newDiscAmt,
          before_vat: newBeforeVat,
          vat: newVatAmount,
          vat_exemption: newVatExmpt,
          net_amount: newNetAmt,
          //   quantity: newQty,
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
