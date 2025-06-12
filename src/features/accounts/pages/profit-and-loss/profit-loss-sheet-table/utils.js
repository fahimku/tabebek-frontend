import moment from 'moment';

export const extractUniqueDates = (nodes, dates = new Set()) => {
  if (!nodes || !Array.isArray(nodes)) return [];

  nodes.forEach((node) => {
    // If the node has accounts, check each account's balance
    if (node.accounts?.length) {
      node.accounts.forEach((account) => {
        if (account.balance) {
          Object.keys(account.balance).forEach((date) => dates.add(date));
        }
      });
    }

    // If the node itself has a balance (edge case)
    if (node.balance) {
      Object.keys(node.balance).forEach((date) => dates.add(date));
    }

    // Recurse into children
    if (node.children?.length) {
      extractUniqueDates(node.children, dates);
    }
  });

  return [...dates].sort(); // optional: returns sorted dates
};

export const calcBalance = (debit, credit) => {
  if (debit > credit) {
    return Number(debit || 0) - Number(credit || 0);
  }
  if (credit > debit) {
    return Number(credit || 0) - Number(debit || 0);
  }
  return 0; // this is important!
};

export const getNodeTotalBalance = (node, dateColumns) => {
  const totals = {};

  const addToTotals = (balance) => {
    Object.entries(balance || {}).forEach(([date, { debit = 0, credit = 0 }]) => {
      if (!totals[date]) {
        totals[date] = { debit: 0, credit: 0, balance: 0 };
      }
      totals[date].debit += debit;
      totals[date].credit += credit;
      totals[date].balance += Math.abs(debit - credit);
    });
  };

  // If this node is an account with balance
  if (node?.balance) {
    addToTotals(node.balance);
  }

  // If this node has accounts (leaf nodes)
  (node?.accounts || []).forEach((account) => {
    if (account?.balance) {
      addToTotals(account.balance);
    }
  });

  // Recursively process children
  (node?.children || []).forEach((child) => {
    const childTotals = getNodeTotalBalance(child, dateColumns);
    Object.entries(childTotals).forEach(([date, values]) => {
      if (!totals[date]) {
        totals[date] = { debit: 0, credit: 0, balance: 0 };
      }
      totals[date].debit += values.debit;
      totals[date].credit += values.credit;
      totals[date].balance += values.balance;
    });
  });

  return totals;
};

/**
 * Get all comparison period date ranges
 * @param {string} filterType 'today' | 'month' | 'quarter' | 'year'
 * @param {string} comparisonType 'none' | 'previous' | 'lastYear'
 * @param {number} period Number of periods to go back
 * @returns {{start_date: string, end_date: string}[]} List of date ranges
 */
export const getComparisonPeriods = (filterType, comparisonType, period = 1) => {
  const now = moment();
  const ranges = [];

  const getRange = (date, type) => {
    let start = date.clone();
    let end = date.clone();

    switch (type) {
      case 'today':
        start = end = date.clone();
        break;
      case 'month':
        start = date.clone().startOf('month');
        end = date.clone().endOf('month');
        break;
      case 'quarter':
        start = date.clone().startOf('quarter');
        end = date.clone().endOf('quarter');
        break;
      case 'year':
        start = date.clone().startOf('year');
        end = date.clone().endOf('year');
        break;
    }

    return {
      start_date: start.format('DD-MM-YYYY'),
      end_date: end.format('DD-MM-YYYY'),
    };
  };

  // Main/current range
  if (comparisonType === 'none') {
    ranges.push(getRange(now.clone(), filterType));
  }

  // Previous periods
  if (comparisonType === 'previous') {
    for (let i = 1; i <= period; i++) {
      const shifted = now.clone().subtract(i, filterType === 'today' ? 'days' : filterType);
      ranges.push(getRange(shifted, filterType));
    }
  }

  // Same period from last year
  if (comparisonType === 'lastYear') {
    for (let i = 1; i <= period; i++) {
      const shifted = now.clone().subtract(i, 'years');
      ranges.push(getRange(shifted, filterType));
    }
  }

  return ranges;
};

// export const getNodeTotalBalance = (node, dateColumns) => {
//   const totals = {};

//   const collectBalances = (n) => {
//     if (n?.accounts?.length) {
//       n.accounts.forEach((acc) => {
//         Object.entries(acc.balance || {}).forEach(([date, val]) => {
//           if (!totals[date]) {
//             totals[date] = { debit: 0, credit: 0, balance: 0 };
//           }

//           const debit = val.debit || 0;
//           const credit = val.credit || 0;
//           totals[date].debit += debit;
//           totals[date].credit += credit;
//           totals[date].balance += calcBalance(debit, credit);
//         });
//       });
//     }

//     if (n?.children?.length) {
//       n.children.forEach(collectBalances);
//     }
//   };

//   collectBalances(node);

//   // Ensure all dates exist (even with 0)
//   dateColumns.forEach((date) => {
//     if (!totals[date]) {
//       totals[date] = { debit: 0, credit: 0, balance: 0 };
//     }
//   });

//   return totals;
// };
