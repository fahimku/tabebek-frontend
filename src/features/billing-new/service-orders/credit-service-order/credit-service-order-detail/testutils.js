import { getGrossAmount } from 'src/constants/helper';

const calculateAmounts = (item, c_id, coinsurancePatientShare, coinsuranceMaximum) => {
  const isExempt = item?.vat_exemption
    ? item?.vat_exemption > 0
    : item?.tax_information?.exclude_nationality?.split(',')?.includes(c_id);
  const iDisc = parseFloat(item?.discount || 0);
  const iDiscAmt = item?.discount_amount;
  const grossValue = item?.price;
  const qtyValue = item?.quantity;
  const taxValue = parseFloat(item?.tax ? item?.tax : item?.tax_information?.precentage);

  const grossAmount = getGrossAmount(qtyValue, grossValue);
  const discAmt = grossAmount * (iDisc / 100);
  const sDiscAmt = item?.discount_type === 'AMT' ? iDiscAmt : parseFloat(discAmt.toFixed(2));
  const singlePriceBeforeVat = grossAmount - sDiscAmt;
  const vatAmount = (singlePriceBeforeVat / 100) * taxValue;

  let patientShare = 0;
  let creditReceivable = 0;
  let vatExmpt = 0;
  let creditVatExmpt = 0;
  let allPatientShare = 0;
  let netAmount = 0;
  let patientExtraValue = 0;

  if (item?.bill_type === 'Cash') {
    vatExmpt = isExempt ? vatAmount : 0;
    allPatientShare = singlePriceBeforeVat;
    netAmount = singlePriceBeforeVat + vatAmount - vatExmpt;
  } else {
    patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;
    creditReceivable = parseFloat((singlePriceBeforeVat * (100 - coinsurancePatientShare)) / 100);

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

    const creditReceivableVat = (creditReceivable / 100) * taxValue;
    creditVatExmpt = isExempt ? creditReceivableVat : 0;

    netAmount = singlePriceBeforeVat + vatAmount - (vatExmpt + creditVatExmpt);
  }

  return {
    grossAmount,
    sDiscAmt,
    vatAmount,
    netAmount,
    creditReceivable,
    allPatientShare,
    vatExmpt,
    creditVatExmpt,
    singlePriceBeforeVat,
  };
};

const processService = (item, c_id, coinsurancePatientShare, coinsuranceMaximum) => {
  const {
    grossAmount,
    sDiscAmt,
    vatAmount,
    netAmount,
    creditReceivable,
    allPatientShare,
    vatExmpt,
    creditVatExmpt,
    singlePriceBeforeVat,
  } = calculateAmounts(item, c_id, coinsurancePatientShare, coinsuranceMaximum);

  return {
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
};

const processPackage = (item, c_id, coinsurancePatientShare, coinsuranceMaximum) => {
  let pkgServices = [];
  let pkgTotals = {
    price: 0,
    gross_amount: 0,
    discount_amount: 0,
    vat_amount: 0,
    net_amount: 0,
    credit_insurance_share: 0,
    patient_share: 0,
    vat_exemption: 0,
    before_vat: 0,
    ins_credit_vat_exempt: 0,
  };

  item?.services?.forEach((service) => {
    const serviceObj = processService(service, c_id, coinsurancePatientShare, coinsuranceMaximum);

    pkgServices.push(serviceObj);

    Object.keys(pkgTotals).forEach((key) => {
      pkgTotals[key] += serviceObj[key] || 0;
    });
  });

  return {
    ...item,
    price: pkgTotals.price,
    gross_amount: pkgTotals.gross_amount,
    discount_amount: pkgTotals.discount_amount,
    vat_amount: pkgTotals.vat_amount,
    net_amount: pkgTotals.net_amount,
    credit_insurance_share: pkgTotals.credit_insurance_share,
    patient_share: pkgTotals.patient_share,
    vat_exemption: pkgTotals.vat_exemption,
    before_vat: pkgTotals.before_vat,
    ins_credit_vat_exempt: pkgTotals.ins_credit_vat_exempt,
    services: pkgServices,
  };
};

export const invoiceCreditServicesCalc = (arr, c_id, coinsurancePatientShare, coinsuranceMaximum) => {
  let totals = {
    grossAmount: 0,
    discountAmount: 0,
    beforeVat: 0,
    vatAmount: 0,
    vatExempt: 0,
    creditVatExempt: 0,
    qty: 0,
    patientShare: 0,
    patientVat: 0,
    creditReceivable: 0,
    creditReceivableVat: 0,
  };

  const newArr =
    arr?.map((item) => {
      let servicePkgObj;

      if (item?.type === 'Service' || item?.type === 'Consultation') {
        servicePkgObj = processService(item, c_id, coinsurancePatientShare, coinsuranceMaximum);
      } else if (item?.type === 'Package') {
        servicePkgObj = processPackage(item, c_id, coinsurancePatientShare, coinsuranceMaximum);
      }
      console.log({ servicePkgObj });

      Object.keys(totals).forEach((key) => {
        console.log({ key });
        totals[key] += servicePkgObj[key] || 0;
      });

      return servicePkgObj;
    }) || [];

  return {
    newArr,
    totalGrossAmount: totals.grossAmount,
    totalDiscountAmount: totals.discountAmount,
    totalBeforeVat: totals.beforeVat,
    totalVatAmount: totals.vatAmount,
    totalVatExmpt: totals.vatExempt,
    totalQty: totals.qty,
    totalPatientShare: totals.patientShare,
    totalCreditVatExmpt: totals.creditVatExempt,
    totalPatientVat: totals.patientVat,
    totalCreditReceivable: totals.creditReceivable,
    totalCreditReceivableVat: totals.creditReceivableVat,
  };
};
