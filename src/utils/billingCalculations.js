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

export const cashApproveItemsCalc = (mainArr, c_id) => {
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
    // var iDiscAmt = parseFloat(i?.discount_amount);
    var iTax = parseFloat(i?.tax ? i?.tax : i?.tax_information?.precentage);

    if (i?.type === 'Service') {
      var sGrossAmt = getGrossAmount(iQty, iPrice);
      var sDiscAmt = getDiscountAmount(iDisc, iQty, iPrice);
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
        var iTax = parseFloat(sI?.tax ? sI?.tax : sI?.tax_information?.precentage);

        var newQty = sIQty;
        var newGrossAmount = getGrossAmount(newQty, sIPrice);
        var newDiscAmt = getDiscountAmount(sIDisc, newQty, sIPrice);
        // var newDiscAmt = iQty * sI?.discount_amount;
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

export const cashInvoiceItemsCalculation = (mainArr) => {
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
    var taxCountryId = i?.vat_exemption;
    var servicePkgObj = { ...i };
    var iPrice = parseFloat(i?.price);
    var iQty = parseFloat(i?.quantity);
    var iDisc = parseFloat(i?.discount);
    // var iDiscAmt = parseFloat(i?.discount_amount);
    var iTax = parseFloat(i?.tax);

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
        var taxCountryId = sI?.vat_exemption;
        var sIPrice = parseFloat(sI?.price);
        var sIQty = parseFloat(sI?.actual_quantity);
        var sIDisc = parseFloat(sI?.discount);
        var sITax = parseFloat(sI?.tax);

        var newQty = iQty * sIQty;
        var newGrossAmount = getGrossAmount(newQty, sIPrice);
        var newDiscAmt = getDiscountAmount(sIDisc, newQty, sIPrice);
        // var newDiscAmt = iQty * sI?.discount_amount;
        var newBeforeVat = newGrossAmount - newDiscAmt;
        var newVatAmount = (newBeforeVat / 100) * sITax;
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
          quantity: newQty,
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
