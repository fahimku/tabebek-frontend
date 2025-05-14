import { current } from '@reduxjs/toolkit';

// Process ledger entries
const cashKeywordOrder = [
  'Default Sale Account',
  'Default Discount Account',
  'Default Tax Account',
  'Default Tax Exemption Account',
  'Default Receivable Account',
];

const insKeywordOrder = [
  {
    type: 'Insurance',
    keyword: 'Default Sale Account',
  },
  {
    type: 'Insurance',
    keyword: 'Default Discount Account',
  },
  {
    type: 'Cash',
    keyword: 'Default Tax Account',
  },
  {
    type: 'Cash',
    keyword: 'Default Tax Exemption Account',
  },
  {
    type: 'Cash',
    keyword: 'Default Receivable Account',
  },
  {
    type: 'Insurance',
    keyword: 'Default Tax Account',
  },
  {
    type: 'Insurance',
    keyword: 'Default Unbilled/Performa Receivable Account',
  },
];

const creditKeywordOrder = [
  {
    type: 'Credit',
    keyword: 'Default Sale Account',
  },
  {
    type: 'Credit',
    keyword: 'Default Discount Account',
  },
  {
    type: 'Cash',
    keyword: 'Default Tax Account',
  },
  {
    type: 'Cash',
    keyword: 'Default Tax Exemption Account',
  },
  {
    type: 'Cash',
    keyword: 'Default Receivable Account',
  },
  {
    type: 'Credit',
    keyword: 'Default Tax Account',
  },
  {
    type: 'Credit',
    keyword: 'Default Tax Exemption Account',
  },
  {
    type: 'Credit',
    keyword: 'Default Unbilled/Performa Receivable Account',
  },
];

export const handleInvUpdateGE = (GElist) => {
  var geList = [];
  GElist?.forEach((pItem) => {
    var newObj = {
      ...pItem,
      account_id: pItem?.account_information || null,
    };
    geList.push(newObj);
  });
  return { geList };
};

export const handleProductGL = (newArr) => {
  var glList = [];
  var itemBalance = 0;
  newArr?.forEach((pItem) => {
    if (pItem?.type === 'Product') {
      var rateAmt = Number(pItem?.net_amount) || 0;
      var debitObj = {
        id: '',
        reference_id: '',
        reference_section: '',
        against_voucher_type: '',
        against_voucher_id: '',
        account_id: pItem?.warehouse_id?.account_information || null,
        warehouse_id: pItem?.warehouse_id?.warehouse_id || '',
        debit: 0,
        credit: 0,
        balance: 0,
        description: pItem?.description || '',
        party_type: '',
        party_id: '',
        cost_center_id: '',
        dimension_type: '',
        dimension_id: '',
      };
      debitObj.credit = rateAmt;
      debitObj.debit = 0;
      itemBalance -= rateAmt;
      debitObj.balance = itemBalance;

      var creditObj = {
        id: '',
        reference_id: '',
        reference_section: '',
        against_voucher_type: '',
        against_voucher_id: '',
        account_id: pItem?.cogs_account_information || null,
        warehouse_id: pItem?.warehouse_id?.warehouse_id || '',
        debit: 0,
        credit: 0,
        balance: 0,
        description: '',
        party_type: '',
        party_id: '',
        cost_center_id: '',
        dimension_type: '',
        dimension_id: '',
      };
      creditObj.credit = 0;
      creditObj.debit = rateAmt;
      itemBalance += rateAmt;
      creditObj.balance = itemBalance;
      glList.push(debitObj, creditObj);
    }
  });
  return { glList };
};

export const cashInvGE = (customersArr, invFooterObj, list) => {
  var ledgerEntries = [];
  var netBalance = 0;
  list?.forEach((item) => {});

  const pushEntry = (entry, debit = 0, credit = 0, CID) => {
    const obj = {
      id: '',
      reference_id: '',
      reference_section: '',
      against_voucher_type: '',
      against_voucher_id: '',
      account_id: entry?.account_information,
      debit,
      credit,
      balance: 0,
      party_type: 'Customer',
      party_id: CID,
      description: '',
      cost_center_id: '',
      dimension_type: '',
      dimension_id: '',
    };

    netBalance += Number(debit) - Number(credit);
    obj.balance = netBalance;
    ledgerEntries.push(obj);
  };

  cashKeywordOrder.forEach((keyword) => {
    customersArr?.map((mainItem) => {
      var customerAccs = mainItem?.customer_information?.account_information || [];
      customerAccs
        .filter((entry) => entry?.keyword === keyword)
        .forEach((entry, index) => {
          // --- condition checks ---
          if (entry?.keyword === 'Default Sale Account' && invFooterObj?.gross_amount > 0) {
            pushEntry(entry, 0, invFooterObj?.gross_amount || 0, index, mainItem?.customer_id);
          }

          if (entry?.keyword === 'Default Discount Account' && invFooterObj?.discount_amount > 0) {
            pushEntry(entry, invFooterObj?.discount_amount || 0, 0, index, mainItem?.customer_id);
          }

          if (entry?.keyword === 'Default Tax Account' && invFooterObj?.vat > 0) {
            pushEntry(entry, 0, invFooterObj?.vat || 0, index, mainItem?.customer_id);
          }

          if (entry?.keyword === 'Default Tax Exemption Account' && invFooterObj?.citizen_vat_exemption > 0) {
            pushEntry(entry, invFooterObj?.citizen_vat_exemption || 0, 0, index, mainItem?.customer_id);
          }

          if (entry?.keyword === 'Default Receivable Account' && invFooterObj?.net_amount > 0) {
            pushEntry(entry, invFooterObj?.net_amount || 0, 0, index, mainItem?.customer_id);
          }
        });
    });
  });
  return { ledgerEntries };
};

export const insuranceInvGE = (customersArr, invFooterObj) => {
  var ledgerEntries = [];
  var netBalance = 0;

  const pushEntry = (entry, debit = 0, credit = 0, CID) => {
    const obj = {
      id: '',
      reference_id: '',
      reference_section: '',
      against_voucher_type: '',
      against_voucher_id: '',
      account_id: entry?.account_information,
      debit,
      credit,
      balance: 0,
      party_type: 'Customer',
      party_id: CID,
      description: '',
      cost_center_id: '',
      dimension_type: '',
      dimension_id: '',
    };

    netBalance += Number(debit) - Number(credit);
    obj.balance = netBalance;
    ledgerEntries.push(obj);
  };

  insKeywordOrder?.forEach((insItem) => {
    var findAcc = customersArr?.find((accItem) => accItem?.bill_type || accItem?.actual_type === insItem?.type);
    var customerAccs = findAcc?.customer_information?.account_information || [];
    var entry = customerAccs.find((entry) => entry?.keyword === insItem?.keyword);
    // --- condition checks ---
    if (entry?.keyword === 'Default Sale Account' && invFooterObj?.gross_amount > 0) {
      pushEntry(entry, 0, invFooterObj?.gross_amount || 0, findAcc?.customer_id);
    } else if (entry?.keyword === 'Default Discount Account' && invFooterObj?.discount_amount > 0) {
      pushEntry(entry, invFooterObj?.discount_amount || 0, 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Tax Account' &&
      invFooterObj?.vat_on_co_insurance > 0 &&
      insItem?.type === 'Cash'
    ) {
      pushEntry(entry, 0, invFooterObj?.vat_on_co_insurance || 0, findAcc?.customer_id);
    } else if (entry?.keyword === 'Default Tax Exemption Account' && invFooterObj?.citizen_vat_exemption > 0) {
      pushEntry(entry, invFooterObj?.citizen_vat_exemption || 0, 0, findAcc?.customer_id);
    } else if (entry?.keyword === 'Default Receivable Account' && invFooterObj?.net_amount > 0) {
      pushEntry(entry, invFooterObj?.net_amount || 0, 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Tax Account' &&
      invFooterObj?.vat_on_insurance_credit_receivable > 0 &&
      insItem?.type === 'Insurance'
    ) {
      pushEntry(entry, 0, invFooterObj?.vat_on_insurance_credit_receivable || 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Unbilled/Performa Receivable Account' &&
      invFooterObj?.net_insurance_credit_receivable > 0
    ) {
      pushEntry(entry, invFooterObj?.net_insurance_credit_receivable || 0, 0, findAcc?.customer_id);
    }
  });
  return { ledgerEntries };
};

export const creditInvGE = (customersArr, invFooterObj) => {
  var ledgerEntries = [];
  var netBalance = 0;

  const pushEntry = (entry, debit = 0, credit = 0, CID) => {
    const obj = {
      id: '',
      reference_id: '',
      reference_section: '',
      against_voucher_type: '',
      against_voucher_id: '',
      account_id: entry?.account_information,
      debit,
      credit,
      balance: 0,
      party_type: 'Customer',
      party_id: CID,
      description: '',
      cost_center_id: '',
      dimension_type: '',
      dimension_id: '',
    };

    netBalance += Number(debit) - Number(credit);
    obj.balance = netBalance;
    ledgerEntries.push(obj);
  };

  creditKeywordOrder?.forEach((creditItem) => {
    var findAcc = customersArr?.find((accItem) => accItem?.bill_type || accItem?.actual_type === creditItem?.type);
    var customerAccs = findAcc?.customer_information?.account_information || [];
    var entry = customerAccs.find((entry) => entry?.keyword === creditItem?.keyword);
    // --- condition checks ---
    if (entry?.keyword === 'Default Sale Account' && invFooterObj?.gross_amount > 0) {
      pushEntry(entry, 0, invFooterObj?.gross_amount || 0, findAcc?.customer_id);
    } else if (entry?.keyword === 'Default Discount Account' && invFooterObj?.discount_amount > 0) {
      pushEntry(entry, invFooterObj?.discount_amount || 0, 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Tax Account' &&
      invFooterObj?.vat_on_co_insurance > 0 &&
      creditItem?.type === 'Cash'
    ) {
      pushEntry(entry, 0, invFooterObj?.vat_on_co_insurance || 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Tax Exemption Account' &&
      invFooterObj?.citizen_vat_exemption > 0 &&
      creditItem?.type === 'Cash'
    ) {
      pushEntry(entry, invFooterObj?.citizen_vat_exemption || 0, 0, findAcc?.customer_id);
    } else if (entry?.keyword === 'Default Receivable Account' && invFooterObj?.net_amount > 0) {
      pushEntry(entry, invFooterObj?.net_amount || 0, 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Tax Account' &&
      invFooterObj?.vat_on_insurance_credit_receivable > 0 &&
      creditItem?.type === 'Credit'
    ) {
      pushEntry(entry, 0, invFooterObj?.vat_on_insurance_credit_receivable || 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Tax Exemption Account' &&
      invFooterObj?.citizen_vat_exemption_insurance_credit_receivable > 0 &&
      creditItem?.type === 'Credit'
    ) {
      pushEntry(entry, invFooterObj?.citizen_vat_exemption_insurance_credit_receivable || 0, 0, findAcc?.customer_id);
    } else if (
      entry?.keyword === 'Default Unbilled/Performa Receivable Account' &&
      invFooterObj?.net_insurance_credit_receivable > 0
    ) {
      pushEntry(entry, invFooterObj?.net_insurance_credit_receivable || 0, 0, findAcc?.customer_id);
    }
  });
  return { ledgerEntries };
};
