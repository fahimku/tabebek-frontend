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
 * Get all comparison period dates
 * @param {string} filterType 'today' | 'month' | 'quarter' | 'year'
 * @param {string} comparisonType 'none' | 'previous' | 'lastYear'
 * @param {number} period Number of periods to go back
 * @returns {string[]} List of dates in DD-MM-YYYY format
 */
export const getComparisonPeriods = (filterType, comparisonType, period = 1) => {
  const now = moment();
  const dates = [];
  console.log({ filterType, comparisonType, period });

  let unit = 'days';
  let baseDate;

  switch (filterType) {
    case 'today':
      unit = 'days';
      baseDate = now.clone();
      break;
    case 'month':
      unit = 'months';
      baseDate = now.clone().endOf('month').subtract(1, 'month');
      break;
    case 'quarter':
      unit = 'quarters';
      baseDate = now.clone().endOf('quarter');
      break;
    case 'year':
      unit = 'years';
      baseDate = now.clone().endOf('year');
      break;
    default:
      return [];
  }

  // Always include base date
  dates.push(baseDate.format('DD-MM-YYYY'));

  // Add comparison periods
  if (comparisonType === 'previous') {
    for (let i = 1; i <= period; i++) {
      const date = filterType === 'today' ? now.clone().subtract(i, unit) : now.clone().endOf(unit).subtract(i, unit);

      dates.push(date.format('DD-MM-YYYY'));
    }
  } else if (comparisonType === 'lastYear') {
    for (let i = 1; i <= period; i++) {
      const date = baseDate.clone().subtract(i, 'years');
      dates.push(date.format('DD-MM-YYYY'));
    }
  }

  return dates;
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
