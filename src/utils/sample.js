import { getGrossAmount } from 'src/constants/helper';

const cashItemsCalculation = (mainArr, c_id) => {
  var newArr = [];
  var grandQty = 0;
  var grandTotal = 0;
  var grandDiscAmt = 0;
  var grandBeforeVat = 0;
  var grandVat = 0;
  var grandVatExempt = 0;
  var grandNetAmt = 0;
  var footerObj = null;
  mainArr?.map((i) => {
    var grossAmount = getGrossAmount(i?.quantity, i?.price);
    var discAmt = i?.quantity * i?.discount_amount;
    var beforeVat = grossAmount - discAmt;
    var vatAmount = (beforeVat / 100) * i?.tax_information?.precentage;
    var taxCountryId = i?.tax_information?.exclude_nationality;
    var vatExmpt = c_id == taxCountryId ? vatAmount : 0;
    var netAmt = beforeVat + vatAmount - vatExmpt;

    var servicePkgObj = {
      id: i?.id,
      code: i?.code,
      nphies_code: i?.nphies_code,
      other_code: i?.other_code || '',
      service_type: i?.service_type,
      english_description: i?.english_description,
      arabic_description: i?.arabic_description,
      classification: i?.classification_information?.name,
      sub_classification: i?.sub_classification_information?.name,
      price: i?.price,
      gross_amount: grossAmount,
      discount: i?.discount,
      discount_amount: discAmt,
      before_vat: beforeVat,
      vat: vatAmount,
      vat_exemption: vatExmpt,
      net_amount: netAmt,
      service_duration: i?.service_duration,
      tax: i?.tax_information?.precentage,
      no_of_session: i?.no_of_session || '',
      quantity: i?.quantity,
      type: i?.type,
      approval: 'No',
      allow_bulk: i?.inventory_setting_information?.allow_bulk || false,
      order_type: '',
    };

    if (i?.type === 'Service') {
      servicePkgObj.order_type = i?.service_type;
      grandQty += i?.quantity;
      grandTotal += netAmt;
      grandDiscAmt += discAmt;
      grandBeforeVat += beforeVat;
      grandVat += vatAmount;
      grandVatExempt += vatExmpt;
      grandNetAmt += netAmt;
    } else {
      var pkgPrice = 0;
      var pkgNetAmt = 0;
      var pkgGross = 0;
      var pkgBeforeVat = 0;
      var pkgDiscAmt = 0;
      var pkgVatExmpt = 0;
      var pkgVatAmt = 0;
      var pkgServices = [];
      var orderTypeList = i?.services?.map((sI) => {
        var newQty = i?.quantity * sI?.quantity;
        var newPrice = sI?.price / sI?.quantity;
        var newGrossAmount = getGrossAmount(newQty, newPrice);
        var newDiscAmt = i?.quantity * sI?.discount_amount;
        var newBeforeVat = newGrossAmount - newDiscAmt;
        var newVatAmount = (newBeforeVat / 100) * sI?.tax_information?.precentage;

        var taxCountryId = sI?.tax_information?.exclude_nationality;

        var pkgSerVatExmpt = c_id == taxCountryId ? newVatAmount : 0;
        var newNetAmt = newBeforeVat + newVatAmount - pkgSerVatExmpt;
        var innerServiceObj = {
          id: sI?.id,
          code: sI?.code,
          nphies_code: sI?.nphies_code,
          other_code: sI?.other_code || '',
          service_type: sI?.service_type,
          english_description: sI?.english_description,
          arabic_description: sI?.arabic_description,
          classification: sI?.classification_information?.name,
          sub_classification: sI?.sub_classification_information?.name,
          price: newPrice,
          gross_amount: newGrossAmount,
          discount: sI?.discount,
          discount_amount: newDiscAmt,
          before_vat: newBeforeVat,
          vat: newVatAmount,
          vat_exemption: pkgSerVatExmpt,
          net_amount: newNetAmt,
          service_duration: sI?.service_duration,
          tax: sI?.tax_information?.precentage,
          no_of_session: sI?.no_of_session || '',
          quantity: newQty,
          type: sI?.type,
          approval: 'No',
          allow_bulk: sI?.inventory_setting_information?.allow_bulk || false,
          order_type: sI?.service_type,
        };

        pkgServices.push(innerServiceObj);

        pkgPrice += newPrice;
        pkgNetAmt += newNetAmt;
        pkgGross += newGrossAmount;
        pkgBeforeVat += newBeforeVat;
        pkgDiscAmt += newDiscAmt;
        pkgVatExmpt += pkgSerVatExmpt;
        pkgVatAmt += newVatAmount;

        grandQty += newQty;
        grandTotal += newNetAmt;
        grandDiscAmt += newDiscAmt;
        grandBeforeVat += newBeforeVat;
        grandVat += newVatAmount;
        grandVatExempt += pkgSerVatExmpt;
        grandNetAmt += newNetAmt;
        return sI?.service_type;
      });
      const uniqueArray = [...new Set(orderTypeList)];
      servicePkgObj.price = pkgPrice;
      servicePkgObj.net_amount = pkgNetAmt;
      servicePkgObj.gross_amount = pkgGross;
      servicePkgObj.before_vat = pkgBeforeVat;
      servicePkgObj.discount_amount = pkgDiscAmt;
      servicePkgObj.vat_exemption = pkgVatExmpt;
      servicePkgObj.vat = pkgVatAmt;
      servicePkgObj.services = pkgServices;
      servicePkgObj.order_type = uniqueArray?.toString();
    }
    newArr.push(servicePkgObj);
  });

  console.log(newArr);

  footerObj = {
    quantity: grandQty,
    gross_amount: grandTotal,
    discount_amount: grandDiscAmt,
    before_vat: grandBeforeVat,
    vat: grandVat,
    citizen_vat_exemption: grandVatExempt,
    net_amount: grandNetAmt,
  };

  return { newArr, footerObj };
};
