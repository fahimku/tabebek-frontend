import { format } from 'date-fns';
import moment from 'moment/moment';
import { toast } from 'react-toastify';

export const trimString = (string, length) => (string.length > length ? string.substring(0, length) + '...' : string);

export const randomFixedInteger = (num) => {
  let newRand = Math.floor(Math.pow(10, num - 1) + Math.random() * (Math.pow(10, num) - Math.pow(10, num - 1) - 1));
  return newRand;
};

export const toSeconds = (timeStr) => {
  if (timeStr) {
    const [hours, minutes] = timeStr?.split(':').map(Number);
    return hours * 3600 + minutes * 60;
  }
  return null;
};

export const toHoursAndMinutes = (totalSeconds) => {
  const result = new Date(totalSeconds * 1000).toISOString().slice(11, 19).split(':');

  return `${result[0]}:${result[1]}:${result[2]}`;
};

export const containsOnlyNumbers = (str) => {
  return /^\d+$/.test(str);
};

export const currentTime = () => {
  const now = new Date();
  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const timeString = `${hours}:${minutes}`;
  return timeString;
};

export const currencyFormate = (num, c) => num?.toLocaleString('en-US', { style: 'currency', currency: c || 'SAR' });

export const validate = (value) => {
  const matches = value.match(/^(?:0\.(?:0[0-9]|[0-9]\d?)|[0-9]\d*(?:\.\d{1,2})?)(?:e[+-]?\d+)?$/);
  return matches?.length > 0 || 'Not a Number';
};

export function calculateTimeSlotMinutes(timeSlot) {
  // Convert time strings to minutes since midnight
  const start = timeSlot?.start_time.split(':').map(Number);
  const end = timeSlot?.end_time.split(':').map(Number);

  const startMinutes = start?.[0] * 60 + start?.[1];
  const endMinutes = end?.[0] * 60 + end?.[1];

  // Calculate difference (handles overnight slots)
  let diff = endMinutes - startMinutes;
  if (diff < 0) {
    diff += 1440; // Add minutes in a day if end is next day
  }

  return diff;
}

export function calculateTimeMinutes(data) {
  const minutes = data?.map((slot) => ({
    ...slot,
    duration: calculateTimeSlotMinutes(slot),
  }));
  const diff = minutes?.reduce((sum, slot) => sum + slot.duration, 0);
  return diff;
}

export const getToday = () => new Date();

export const getDateFormate = (date) => (date ? format(date, 'dd-MM-yyyy') : null);

export const getFixedAmount = (value) => {
  let num = value?.toString();
  if (num?.indexOf('.') !== -1) {
    num = num?.slice(0, num.indexOf('.') + 3);
  }
  return num ? Number(num) : 0;
};

export const getGrossAmount = (qty, price) => Number(qty) * Number(price);

export const getNetAmount = (qty, price, disc) => getGrossAmount(qty, price) - Number(disc);

export const getDiscountAmount = (disc, qty, price) => {
  const discPercent = Number(disc) / 100;
  const discAmt = getGrossAmount(qty, price) * discPercent;
  return getFixedAmount(discAmt);
};

export const getDiscountPercent = (discAmt, qty, price) => {
  const discPercent = Number(discAmt) / (Number(price) * Number(qty));
  return getFixedAmount(discPercent * 100);
};

export const blobToDataURL = async (blobImage) => {
  return new Promise((r) => {
    let a = new FileReader();
    a.onload = r;
    a.readAsDataURL(blobImage);
  }).then((e) => e.target.result);
};

const urlToObject = async (image) => {
  const response = await fetch(image);
  const blob = await response.blob();
  const file = new File([blob], 'image.jpg', { type: blob.type });
};

export const calcSingleItem = (item) => {
  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;
  let discountAmount = 0;
  let grossValue = 0;
  let qtyValue = 0;
  let taxValue = 0;
  let netAmount = 0;
  discountAmount = parseFloat(item?.discount_amount) || 0;
  grossValue = parseFloat(item?.price);
  qtyValue = item?.quantity;
  taxValue = parseFloat(item?.tax);

  grossAmount = getGrossAmount(qtyValue, grossValue);

  // single price before vat
  singlePriceBeforeVat = grossAmount - discountAmount;
  vatAmount = (singlePriceBeforeVat / 100) * taxValue;
  netAmount = singlePriceBeforeVat + vatAmount;

  const newObj = {
    ...item,
    gross_amount: grossAmount,
    discount_amount: discountAmount,
    vat_amount: vatAmount,
    net_amount: netAmount,
    net_before_vat: singlePriceBeforeVat,
  };
  return newObj;
};

export const invoiceServicesCalc = (arr) => {
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;

  let discountAmount = 0;
  let grossValue = 0;
  let qtyValue = 0;
  let taxValue = 0;
  let netAmount = 0;
  let isMoveForward = false;
  if (arr?.length > 0) {
    var newcheckValue = arr?.findIndex((item) => item?.checkbox_status);
    arr?.forEach((item, index) => {
      if (item.checkbox_status === true) {
        discountAmount = getFixedAmount(item?.discount_amount) || 0;
        grossValue = getFixedAmount(item?.price);
        qtyValue = item?.quantity;
        taxValue = getFixedAmount(item?.tax);

        if (qtyValue < 1) isMoveForward = true;

        grossAmount = getGrossAmount(qtyValue, grossValue);

        // single price before vat
        singlePriceBeforeVat = grossAmount - discountAmount;
        vatAmount = (singlePriceBeforeVat / 100) * taxValue;

        netAmount = singlePriceBeforeVat + vatAmount;

        var indexedArr = arr[index];

        indexedArr.gross_amount = grossAmount;
        indexedArr.discount_amount = discountAmount;
        indexedArr.vat_amount = vatAmount;
        indexedArr.net_amount = netAmount;
        indexedArr.net_before_vat = singlePriceBeforeVat;

        totalGrossAmount += grossAmount;
        totalDiscountAmount += Number(discountAmount);
        totalBeforeVat += singlePriceBeforeVat;
        totalVatAmount += vatAmount;
      } else {
        if (newcheckValue < 0) isMoveForward = true;
      }
    });
  } else {
    isMoveForward = true;
  }
  var moveBtn = document.getElementById('move_forward');
  if (moveBtn) {
    moveBtn.disabled = isMoveForward;
    moveBtn.style.backgroundColor = isMoveForward ? 'rgba(0, 0, 0, 0.12)' : '#0e90a9';
  }

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,
  };
};

export const invoiceInsuranceServicesCalc = (arr, coinsurancePatientShare, coinsuranceMaximum) => {
  let totalInsuranceBeforeVat = 0;
  let totalInsuranceVatAmount = 0;

  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;

  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;
  let singlePrice = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalInsuranceReceivable = 0;
  let totalInsuranceReceivableVat = 0;
  let patientExtraValue = 0;

  let unapprovedAmount = 0;
  let unapprovedTotalAmount = 0;
  let unapprovedVat = 0;
  let unapprovedTotalVat = 0;

  let discountAmount = 0;
  let grossValue = 0;
  let qtyValue = 0;
  let taxValue = 0;
  let netAmount = 0;
  let indexedArr = null;
  let discountValue = 0;
  let approvalGrossAmount = 0;
  let approvalDiscountAmount = 0;
  let unapprovedGrossAmount = 0;
  let insuranceVatAmount = 0;
  let patientShare = 0;
  let patientVat = 0;
  let insuranceShare = 0;
  let insuranceReceivable = 0;
  let insuranceReceivableVat = 0;
  let isMoveForward = false;

  if (arr?.length > 0) {
    var newcheckValue = arr?.findIndex((item) => item?.checkbox_status);
    arr?.forEach((item, index) => {
      if (item.checkbox_status === true) {
        discountAmount = item?.discount_amount;
        grossValue = getFixedAmount(item?.price);
        qtyValue = item?.quantity;
        taxValue = getFixedAmount(item?.tax);
        discountValue = Number(item?.discount);
        approvalGrossAmount = getFixedAmount(item?.approval_gross_price || 0);

        if (qtyValue < 1) isMoveForward = true;

        grossAmount = getGrossAmount(qtyValue, grossValue);

        approvalDiscountAmount = (approvalGrossAmount / 100) * discountValue;

        // single price before vat
        singlePriceBeforeVat =
          approvalGrossAmount > 0 ? approvalGrossAmount - approvalDiscountAmount : grossAmount - discountAmount;

        singlePrice = grossAmount - discountAmount;

        unapprovedGrossAmount = grossAmount - approvalGrossAmount;
        unapprovedAmount =
          unapprovedGrossAmount > 0 ? unapprovedGrossAmount - (unapprovedGrossAmount / 100) * discountValue : 0;

        vatAmount = (singlePrice / 100) * taxValue;
        insuranceVatAmount = (singlePriceBeforeVat / 100) * taxValue;
        unapprovedVat = (unapprovedAmount / 100) * taxValue;

        // patient share one by one and total
        patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

        if (coinsuranceMaximum > patientShare) {
          coinsuranceMaximum -= patientShare;
        } else {
          patientExtraValue = patientShare - coinsuranceMaximum;
          patientShare = coinsuranceMaximum;
          coinsuranceMaximum = 0;
        }

        patientVat = (patientShare / 100) * taxValue;

        totalPatientShare += patientShare;
        totalPatientVat += patientVat;
        // end patient share

        // insurance receivable one by one in table and total
        insuranceShare = 100 - coinsurancePatientShare;
        insuranceReceivable = (singlePriceBeforeVat * insuranceShare) / 100 + patientExtraValue;

        insuranceReceivableVat = (insuranceReceivable / 100) * taxValue;

        totalInsuranceReceivable += insuranceReceivable;
        totalInsuranceReceivableVat += insuranceReceivableVat;
        // end insurance receivable

        totalInsuranceBeforeVat += singlePriceBeforeVat;
        totalInsuranceVatAmount += insuranceVatAmount;

        netAmount = singlePrice + vatAmount;

        indexedArr = arr[index];

        indexedArr.gross_amount = grossAmount;
        indexedArr.discount_amount = discountAmount;
        indexedArr.vat_amount = vatAmount;
        indexedArr.net_amount = netAmount;
        indexedArr.credit_insurance_share = insuranceReceivable;
        indexedArr.patient_share = patientShare;

        unapprovedTotalAmount += unapprovedAmount;
        unapprovedTotalVat += unapprovedVat;

        totalGrossAmount += grossAmount;
        totalDiscountAmount += Number(discountAmount);
        totalBeforeVat += singlePrice;
        totalVatAmount += vatAmount;
      } else {
        if (newcheckValue < 0) isMoveForward = true;
      }
    });
  } else {
    isMoveForward = true;
  }
  var moveBtn = document.getElementById('move_forward');
  if (moveBtn) {
    moveBtn.disabled = isMoveForward;
    moveBtn.style.backgroundColor = isMoveForward ? 'rgba(0, 0, 0, 0.12)' : '#0e90a9';
  }

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,

    totalInsuranceBeforeVat,
    totalInsuranceVatAmount,
    totalPatientShare,
    totalPatientVat,
    totalInsuranceReceivable,
    totalInsuranceReceivableVat,
    patientExtraValue,
    unapprovedTotalAmount,
    unapprovedTotalVat,
  };
};

export const invoiceCreditServicesCalc = (arr, coinsurancePatientShare, coinsuranceMaximum) => {
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;

  let grossAmount = 0;
  let vatAmount = 0;
  let singlePriceBeforeVat = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalCreditReceivable = 0;
  let totalCreditReceivableVat = 0;
  let patientExtraValue = 0;
  let isMoveForward = false;

  if (arr?.length > 0) {
    var newcheckValue = arr?.findIndex((item) => item?.checkbox_status);
    arr?.forEach((item, index) => {
      if (item.checkbox_status === true) {
        const discountAmount = item?.discount_amount;
        const grossValue = item?.price;
        const qtyValue = item?.quantity;
        const taxValue = item?.tax;

        if (qtyValue < 1) isMoveForward = true;

        grossAmount = getGrossAmount(qtyValue, grossValue);

        // single price before vat
        singlePriceBeforeVat = grossAmount - discountAmount;

        vatAmount = (singlePriceBeforeVat / 100) * taxValue;

        // patient share one by one and total
        const patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

        // credit receivable one by one in table and total
        const creditShare = 100 - coinsurancePatientShare;
        let creditReceivable = parseFloat((singlePriceBeforeVat * creditShare) / 100);

        /*
        AUTHOR RIZWAN ULLAH:
        condition to pay amount from credit company
        balance and add greater amount(patientExtraValue) to patient balance.
      */

        if (coinsuranceMaximum > creditReceivable) {
          coinsuranceMaximum -= creditReceivable;
        } else {
          patientExtraValue = creditReceivable - coinsuranceMaximum;
          creditReceivable = coinsuranceMaximum;
          coinsuranceMaximum = 0;
        }

        const patientVat = ((patientShare + patientExtraValue) / 100) * taxValue;

        totalPatientShare += patientShare + patientExtraValue;
        totalPatientVat += patientVat;
        // end patient share

        const creditReceivableVat = (creditReceivable / 100) * taxValue;

        totalCreditReceivable += creditReceivable;
        totalCreditReceivableVat += creditReceivableVat;
        // end credit receivable

        const netAmount = singlePriceBeforeVat + vatAmount;

        const indexedArr = arr[index];

        indexedArr.gross_amount = grossAmount;
        indexedArr.discount_amount = discountAmount;
        indexedArr.vat_amount = vatAmount;
        indexedArr.net_amount = netAmount;
        indexedArr.credit_insurance_share = creditReceivable;
        indexedArr.patient_share = patientShare + patientExtraValue;

        totalGrossAmount += grossAmount;
        totalDiscountAmount += Number(discountAmount);
        totalBeforeVat += singlePriceBeforeVat;
        totalVatAmount += vatAmount;

        // console.log({
        //   coinsuranceMaximum,
        //   creditReceivable,
        //   patientExtraValue,
        //   coinsurancePatientShare,
        //   creditShare,
        // });
      } else {
        if (newcheckValue < 0) isMoveForward = true;
      }
    });
  } else {
    isMoveForward = true;
  }
  var moveBtn = document.getElementById('move_forward');
  if (moveBtn) {
    moveBtn.disabled = isMoveForward;
    moveBtn.style.backgroundColor = isMoveForward ? 'rgba(0, 0, 0, 0.12)' : '#0e90a9';
  }

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,

    totalPatientShare,
    totalPatientVat,
    totalCreditReceivable,
    totalCreditReceivableVat,
    patientExtraValue,
  };
};

// credit note Calculations

export const creditNoteInsCalc = (arr, coinsuranceMaximum, coinsurancePatientShare, citizenMain) => {
  let totalInsuranceBeforeVat = 0;
  let totalInsuranceVatAmount = 0;

  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalInsuranceReceivable = 0;
  let totalInsuranceReceivableVat = 0;
  let patientExtraValue = 0;

  let unapprovedAmount = 0;
  let unapprovedTotalAmount = 0;
  let unapprovedVat = 0;
  let unapprovedTotalVat = 0;

  let approvalGrossAmount = 0;
  let approvalDiscountAmount = 0;
  let unapprovedGrossAmount = 0;
  let insuranceVatAmount = 0;
  let patientShare = 0;
  let patientVat = 0;
  let insuranceShare = 0;
  let insuranceReceivable = 0;
  let insuranceReceivableVat = 0;
  var citizenVat = 0;
  var totalCitizenVat = 0;

  arr?.forEach((item) => {
    if (item?.checkbox_status) {
      var refundQty = item?.refund_qty;
      var grossAmount = getGrossAmount(refundQty, Number(item?.unit_price));
      var discountValue = Number(item?.discount);
      var discountAmount = getDiscountAmount(item?.discount, refundQty, Number(item?.unit_price));
      var taxValue = item?.vat;
      var singlePriceBeforeVat = grossAmount - discountAmount;
      var vatAmount = (singlePriceBeforeVat / 100) * taxValue;
      var netAmount = singlePriceBeforeVat + vatAmount;

      approvalGrossAmount = getGrossAmount(refundQty, Number(item?.approved_unit_price));

      approvalDiscountAmount = (approvalGrossAmount / 100) * discountValue;

      // single price before vat
      singlePriceBeforeVat =
        approvalGrossAmount > 0 ? approvalGrossAmount - approvalDiscountAmount : grossAmount - discountAmount;

      unapprovedGrossAmount = grossAmount - approvalGrossAmount;
      unapprovedAmount =
        unapprovedGrossAmount > 0 ? unapprovedGrossAmount - (unapprovedGrossAmount / 100) * discountValue : 0;

      insuranceVatAmount = (singlePriceBeforeVat / 100) * taxValue;
      unapprovedVat = (unapprovedAmount / 100) * taxValue;

      // patient share one by one and total
      patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

      if (patientShare > coinsuranceMaximum) {
        patientExtraValue = patientShare - coinsuranceMaximum;
        patientShare = coinsuranceMaximum;
        coinsuranceMaximum = 0;
      } else {
        coinsuranceMaximum -= patientShare;
      }

      patientVat = (patientShare / 100) * taxValue;

      totalPatientShare += patientShare;
      totalPatientVat += patientVat;
      // end patient share

      // insurance receivable one by one in table and total
      insuranceShare = 100 - coinsurancePatientShare;
      insuranceReceivable = (singlePriceBeforeVat * insuranceShare) / 100 + patientExtraValue;

      insuranceReceivableVat = (insuranceReceivable / 100) * taxValue;

      totalInsuranceReceivable += insuranceReceivable;
      totalInsuranceReceivableVat += insuranceReceivableVat;
      // end insurance receivable

      totalInsuranceBeforeVat += singlePriceBeforeVat;
      totalInsuranceVatAmount += insuranceVatAmount;

      unapprovedTotalAmount += unapprovedAmount;
      unapprovedTotalVat += unapprovedVat;

      totalGrossAmount += grossAmount;
      totalDiscountAmount += Number(discountAmount);
      totalBeforeVat += singlePriceBeforeVat;
      totalVatAmount += vatAmount;

      citizenVat = citizenMain ? patientVat + unapprovedVat : 0;
      totalCitizenVat = totalCitizenVat + citizenVat;

      item.deductible_credit_insurance_amount = insuranceReceivable;
      item.deductible_co_insurance_amount = patientShare;

      item.gross_amount = grossAmount;
      item.discount_amount = discountAmount;
      item.vat_amount = vatAmount;
      item.net_amount = netAmount;
      item.net_before_vat = singlePriceBeforeVat;
    }
  });

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,
    totalInsuranceBeforeVat,
    totalInsuranceVatAmount,
    totalPatientShare,
    totalPatientVat,
    totalInsuranceReceivable,
    totalInsuranceReceivableVat,
    patientExtraValue,
    unapprovedTotalAmount,
    unapprovedTotalVat,
    totalCitizenVat,
  };
};

export const creditNoteCreditCalc = (arr, coinsuranceMaximum, coinsurancePatientShare, citizenMain) => {
  let totalGrossAmount = 0;
  let totalDiscountAmount = 0;
  let totalBeforeVat = 0;
  let totalVatAmount = 0;
  let totalCitizenVat = 0;
  let totalCitizenVatCreditCompany = 0;

  let totalPatientShare = 0;
  let totalPatientVat = 0;
  let totalCreditReceivable = 0;
  let totalCreditReceivableVat = 0;
  let patientExtraValue = 0;

  arr?.forEach((item) => {
    if (item?.checkbox_status) {
      var refundQty = item?.refund_qty;
      var grossAmount = getGrossAmount(refundQty, Number(item?.unit_price));
      var discountAmount = getDiscountAmount(item?.discount, refundQty, Number(item?.unit_price));
      var singlePriceBeforeVat = grossAmount - discountAmount;
      var vat_amount = (singlePriceBeforeVat / 100) * Number(item?.vat);
      var netAmount = singlePriceBeforeVat + vat_amount;

      var taxValue = parseFloat(item?.vat);

      // patient share one by one and total
      const patientShare = (singlePriceBeforeVat * coinsurancePatientShare) / 100;

      // credit receivable one by one in table and total
      const creditShare = 100 - coinsurancePatientShare;
      let creditReceivable = (singlePriceBeforeVat * creditShare) / 100;

      /*
          AUTHOR RIZWAN ULLAH:
          condition to pay amount from credit company
          balance and add greater amount(patientExtraValue) to patient balance.
        */

      if (coinsuranceMaximum > creditReceivable) {
        coinsuranceMaximum -= creditReceivable;
      } else {
        patientExtraValue = creditReceivable - coinsuranceMaximum;
        creditReceivable = coinsuranceMaximum;
        coinsuranceMaximum = 0;
      }

      const patientVat = ((patientShare + patientExtraValue) / 100) * taxValue;

      totalPatientShare += patientShare + patientExtraValue;
      totalPatientVat += patientVat;
      // end patient share

      const creditReceivableVat = (creditReceivable / 100) * taxValue;

      totalCreditReceivable += creditReceivable;
      totalCreditReceivableVat += creditReceivableVat;
      // end credit receivable

      var citizenVat = citizenMain > 0 ? patientVat : 0;
      totalCitizenVat = totalCitizenVat + citizenVat;

      var citizenVatCreditCompany = citizenMain > 0 ? creditReceivableVat : 0;
      totalCitizenVatCreditCompany = totalCitizenVatCreditCompany + citizenVatCreditCompany;

      item.gross_amount = grossAmount;
      item.discount_amount = discountAmount;
      item.vat_amount = vat_amount;
      item.net_before_vat = singlePriceBeforeVat;
      item.net_amount = netAmount;
      item.refund_qty = refundQty;
      item.credit_insurance_share = creditReceivable;
      item.patient_share = patientShare + patientExtraValue;

      totalGrossAmount += grossAmount;
      totalDiscountAmount += discountAmount;
      totalBeforeVat += singlePriceBeforeVat;
      totalVatAmount += vat_amount;
    }
  });

  return {
    newArr: arr,
    totalGrossAmount,
    totalDiscountAmount,
    totalBeforeVat,
    totalVatAmount,

    totalPatientShare,
    totalPatientVat,
    totalCreditReceivable,
    totalCreditReceivableVat,
    patientExtraValue,
    totalCitizenVat,
    totalCitizenVatCreditCompany,
  };
};

// a funtion to call when user stop typing to avoid bad performace
export const debounceFunc = (func, wait) => {
  let timeout;
  return (...args) => {
    const context = this;
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => {
      timeout = null;
      func.apply(context, args);
    }, wait);
  };
};

function gmod(n, m) {
  return ((n % m) + m) % m;
}

function kuwaiticalendar(today, adjust) {
  // if(adjust) {
  //     adjustmili = 1000*60*60*24*adjust;
  //     todaymili = today.getTime()+adjustmili;
  //     today = new Date(todaymili);
  // }
  // alert(today);
  var day = today.getDate();
  var month = today.getMonth();
  var year = today.getFullYear();
  var m = month + 1;
  var y = year;
  if (m < 3) {
    y -= 1;
    m += 12;
  }

  var a = Math.floor(y / 100);
  var b = 2 - a + Math.floor(a / 4);
  if (y < 1583) b = 0;
  if (y == 1582) {
    if (m > 10) b = -10;
    if (m == 10) {
      b = 0;
      if (day > 4) b = -10;
    }
  }

  var jd = Math.floor(365.25 * (y + 4716)) + Math.floor(30.6001 * (m + 1)) + day + b - 1524;

  b = 0;
  if (jd > 2299160) {
    a = Math.floor((jd - 1867216.25) / 36524.25);
    b = 1 + a - Math.floor(a / 4);
  }
  var bb = jd + b + 1524;
  var cc = Math.floor((bb - 122.1) / 365.25);
  var dd = Math.floor(365.25 * cc);
  var ee = Math.floor((bb - dd) / 30.6001);
  day = bb - dd - Math.floor(30.6001 * ee);
  month = ee - 1;
  if (ee > 13) {
    cc += 1;
    month = ee - 13;
  }
  year = cc - 4716;

  var wd = gmod(jd + 1, 7) + 1;

  var iyear = 10631 / 30;
  var epochastro = 1948084;
  var epochcivil = 1948085;

  var shift1 = 8.01 / 60;

  var z = jd - epochastro;

  var cyc = Math.floor(z / 10631);
  z = z - 10631 * cyc;
  var j = Math.floor((z - shift1) / iyear);
  var iy = 30 * cyc + j;
  z = z - Math.floor(j * iyear + shift1);
  var im = Math.floor((z + 28.5001) / 29.5);
  if (im == 13) im = 12;

  var id = z - Math.floor(29.5001 * im - 29);

  var myRes = new Array(8);

  myRes[0] = day; //calculated day (CE)
  myRes[1] = month - 1; //calculated month (CE)
  myRes[2] = year; //calculated year (CE)
  myRes[3] = jd - 1; //julian day number
  myRes[4] = wd - 1; //weekday number
  myRes[5] = id; //islamic date
  myRes[6] = im; //islamic month
  myRes[7] = iy; //islamic year

  return myRes;
}

function writeIslamicDate(date, adjustment) {
  var wdNames = new Array('Ahad', 'Ithnin', 'Thulatha', 'Arbaa', 'Khams', 'Jumuah', 'Sabt');
  var iMonthNames = new Array(
    'Muharram',
    'Safar',
    "Rabi'ul Awwal",
    "Rabi'ul Akhir",
    'Jumadal Ula',
    'Jumadal Akhira',
    'Rajab',
    "Sha'ban",
    'Ramadan',
    'Shawwal',
    "Dhul Qa'ada",
    'Dhul Hijja'
  );
  var iDate = kuwaiticalendar(date, adjustment);
  var outputIslamicDate = iDate[5] + '/' + iDate[6] + '/' + iDate[7];
  return outputIslamicDate;
}

export const isExpiryOrNotActive = (referralInformation) => {
  const today = new Date();
  const endDate = new Date(referralInformation?.end_date);
  const isExpired = endDate < today;
  const isInactive = referralInformation?.status !== 'Active';

  return isExpired || isInactive;
};

export const ageCalculator = (userinput) => {
  // collect input and convert into date format
  const dob = new Date(userinput);

  // extract the year, month, and date from user date input
  const dobYear = dob.getYear();
  const dobMonth = dob.getMonth();
  const dobDate = dob.getDate();

  // get the current date from the system
  const now = new Date();
  // extract the year, month, and date from current date
  const currentYear = now.getYear();
  const currentMonth = now.getMonth();
  const currentDate = now.getDate();

  // declare a variable to collect the age in year, month, and days
  let age = {};
  let ageString = '';
  let ageInHijri = {};

  let monthAge;
  let dateAge;

  // get years
  let yearAge = currentYear - dobYear;

  // get months
  if (currentMonth >= dobMonth)
    // get months when current month is greater
    monthAge = currentMonth - dobMonth;
  else {
    yearAge -= 1;
    monthAge = 12 + currentMonth - dobMonth;
  }

  // get days
  if (currentDate >= dobDate)
    // get days when the current date is greater
    dateAge = currentDate - dobDate;
  else {
    monthAge -= 1;
    dateAge = 31 + currentDate - dobDate;

    if (monthAge < 0) {
      monthAge = 11;
      yearAge -= 1;
    }
  }

  // group the age in a single variable
  age = {
    years: yearAge,
    months: monthAge,
    days: dateAge,
  };

  if (age.years > 0 && age.months > 0 && age.days > 0)
    ageString = ` ${age.years} years, ${age.months} months, and ${age.days} days old.`;
  else if (age.years === 0 && age.months === 0 && age.days > 0) ageString = `Only ${age.days} days old.`;
  // when current month and date is same as birth date and month
  else if (age.years > 0 && age.months === 0 && age.days === 0) ageString = ` ${age.years} years old. Happy Birthday!!`;
  else if (age.years > 0 && age.months > 0 && age.days === 0)
    ageString = `${age.years} years and ${age.months}  months old.`;
  else if (age.years === 0 && age.months > 0 && age.days > 0)
    ageString = `${age.months} months and ${age.days} days old.`;
  else if (age.years > 0 && age.months === 0 && age.days > 0)
    ageString = `${age.years} years, and ${age.days} days old.`;
  else if (age.years === 0 && age.months > 0 && age.days === 0) ageString = `${age.months} months old.`;
  // when current date is same as dob(date of birth)
  else {
    // toast.success("Welcome to Earth! It's first day on Earth!");
    ageString = 0;
  }

  // Get Hijri DOB(date of birth)
  const now1 = new Date(userinput);
  var hijri = writeIslamicDate(now1, 1);
  // const dayOfYear = Math.floor((new Date() - new Date(now1.getFullYear(), 0, 0)) / (1000 * 60 * 60 * 24));
  // const hijriDate = ((now1.getFullYear() - 621.5643) * 365.24225 + dayOfYear) / 354.36707;
  // const hijriYear = Math.floor(hijriDate);
  // const hijriMonth = Math.ceil(((hijriDate - Math.floor(hijriDate)) * 354.36707) / 29.530589);
  // const hijriDay = Math.floor(((hijriDate - Math.floor(hijriDate)) * 354.36707) % 29.530589);
  const hijriArr = hijri?.split('/');
  const hijriYear = hijriArr[2];
  const hijriMonth = hijriArr[0];
  const hijriDay = hijriArr[1];
  ageInHijri = {
    hijriYear,
    hijriMonth,
    hijriDay,
  };

  // display the calculated Values
  return { age, ageString, ageInHijri };
};

export const calcArrColumnSum = (array, property) => {
  const total = array.reduce((accumulator, object) => {
    return accumulator + Number(object[property] || 0);
  }, 0);

  return total;
};

export const getExtension = (path) => {
  const basename = path?.split(/[\\/]/).pop();
  const pos = basename.lastIndexOf('.');
  if (basename === '' || pos < 1) return '';
  return basename.slice(pos + 1);
};

export const DownloadImageLink = (linkObj, linkPath) => {
  const url = window.URL.createObjectURL(new Blob([linkObj]));
  const link = document.createElement('a');
  link.href = url;
  link.setAttribute('download', `file.${linkPath ? getExtension(linkPath) : 'pdf'}`);
  document.body.appendChild(link);
  link.click();
};

export const createImage = (url) =>
  new Promise((resolve, reject) => {
    const image = new Image();
    image.addEventListener('load', () => resolve(image));
    image.addEventListener('error', (error) => reject(error));
    image.setAttribute('crossOrigin', 'anonymous'); // needed to avoid cross-origin issues on CodeSandbox
    image.src = url;
  });

export function getRadianAngle(degreeValue) {
  return (degreeValue * Math.PI) / 180;
}

/**
 * Returns the new bounding area of a rotated rectangle.
 */
export function rotateSize(width, height, rotation) {
  const rotRad = getRadianAngle(rotation);

  return {
    width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
    height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
  };
}

/**
 * This function make Musk Email like if email is ahmed@sts.net.sa => output is ah***@gmail.com
 */
export function maskEmail(email) {
  const [user, domain] = email.split('@');
  const visible = user.slice(0, 2);
  const masked = '*'.repeat(Math.max(user.length - 2, 0));
  return `${visible}${masked}@${domain}`;
}
/**
 * This function make Musk Mobile like if mobile number is +966590497580 => output is +966*****580
 */
export function maskPhone(phone) {
  if (!phone) return '';

  // Extract prefix (e.g., +966)
  const prefixMatch = phone.match(/^\+?\d{1,4}/); // matches + and up to 4 digits
  const prefix = prefixMatch ? prefixMatch[0] : '';

  const last3 = phone.slice(-3);
  return `${prefix} *******${last3}`;
}
/**
 * This function was adapted from the one in the ReadMe of https://github.com/DominicTobias/react-image-crop
 */
export default async function getCroppedImg(
  imageSrc,
  pixelCrop,
  rotation = 0,
  flip = { horizontal: false, vertical: false }
) {
  const image = await createImage(imageSrc);
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) {
    return null;
  }

  const rotRad = getRadianAngle(rotation);

  // calculate bounding box of the rotated image
  const { width: bBoxWidth, height: bBoxHeight } = rotateSize(image.width, image.height, rotation);

  // set canvas size to match the bounding box
  canvas.width = bBoxWidth;
  canvas.height = bBoxHeight;

  // translate canvas context to a central location to allow rotating and flipping around the center
  ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
  ctx.rotate(rotRad);
  ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
  ctx.translate(-image.width / 2, -image.height / 2);

  // draw rotated image
  ctx.drawImage(image, 0, 0);

  // croppedAreaPixels values are bounding box relative
  // extract the cropped image using these values
  const data = ctx.getImageData(pixelCrop.x, pixelCrop.y, pixelCrop.width, pixelCrop.height);

  // set canvas width to final desired crop size - this will clear existing context
  canvas.width = pixelCrop.width;
  canvas.height = pixelCrop.height;

  // paste generated rotate image at the top left corner
  ctx.putImageData(data, 0, 0);

  // As Base64 string
  return canvas.toDataURL('image/jpeg');

  // As a blob
  // return new Promise((resolve, reject) => {
  //   console.log(ctx);
  //   canvas.toBlob((file) => {
  //     resolve(URL.createObjectURL(file));
  //   }, "image/jpeg");
  // });
}
