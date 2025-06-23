/*********************************************************************/
/* 1-A. Recursively collect every unique “path” that ends in          */
/*      a { debit, credit } leaf.  Each path starts with the DATE.   */

import moment from 'moment';

/*********************************************************************/
export const collectLeafPaths = (nodes) => {
  const paths = new Set();

  const digBalance = (date, obj, acc = [], hasTotal = { added: false }) => {
    if (obj && typeof obj === 'object' && !('debit' in obj)) {
      Object.entries(obj).forEach(([k, v]) => {
        if (k === 'balance_debit' || k === 'balance_credit') {
          if (!hasTotal.added) {
            paths.add(`${date}|total`);
            hasTotal.added = true;
          }
        } else {
          digBalance(date, v, [...acc, k], hasTotal);
        }
      });
    } else if ('debit' in obj && 'credit' in obj) {
      paths.add([date, ...acc].join('|'));
    }
  };

  const walk = (node) => {
    if (node.balance) {
      Object.entries(node.balance).forEach(([date, nested]) => {
        digBalance(date, nested);
      });
    }
    (node.accounts || []).forEach(walk);
    (node.children || []).forEach(walk);
  };

  nodes.forEach(walk);
  return Array.from(paths); //.sort();
};

const formatLabelForCell = (key, filterType, comparison = '', isLast = false) => {
  let label = key;

  if (key.includes(',')) {
    const [startRaw, endRaw] = key.split(',');
    const startDate = moment(startRaw, 'DD-MM-YYYY');
    const endDate = moment(endRaw, 'DD-MM-YYYY');

    if (startDate.isValid()) {
      if (comparison === '' && isLast) {
        label = `${startDate.format('DD MMM YYYY')} - ${endDate.format('DD MMM YYYY')}`;
      } else {
        if (filterType === 'this_month' || filterType === 'last_month') {
          label = startDate.format('MMMM YYYY');
        } else if (filterType === 'this_quarter' || filterType === 'last_quarter') {
          const quarter = Math.floor(startDate.month() / 3) + 1;
          label = `Q${quarter}, ${startDate.year()}`;
        } else if (filterType === 'this_financial_year' || filterType === 'last_financial_year') {
          label = startDate.format('YYYY');
        } else if (filterType === 'custom') {
          label = `${startDate.format('DD MMM YYYY')} - ${endDate.format('DD MMM YYYY')}`;
        }
      }
    }
  }

  return label;
};

/*********************************************************************/
/* 1-B. Build header-rows (with colSpan / rowSpan) from those paths  */
/*********************************************************************/
export const buildHeaderRows = (leafPaths, filterType, comparison) => {
  const root = {};

  leafPaths.forEach((p) => {
    p.split('|').reduce((branch, key) => {
      branch[key] = branch[key] || {};
      return branch[key];
    }, root);
  });

  const rows = [];
  const countLeaves = (n) => (Object.keys(n).length ? Object.values(n).reduce((s, c) => s + countLeaves(c), 0) : 1);

  const maxDepth = leafPaths.reduce((m, p) => Math.max(m, p.split('|').length), 0);

  const fill = (node, depth, parentPath = []) => {
    rows[depth] = rows[depth] || [];

    const entries = Object.entries(node);
    const isLastDepthLevel = depth === maxDepth - 1;

    entries.forEach(([key, child], idx) => {
      const leaves = countLeaves(child);
      const fullKey = [...parentPath, key].join('|');

      const isLast = comparison === '' && isLastDepthLevel && idx === entries.length - 1;
      const label = formatLabelForCell(key, filterType, comparison, isLast);

      rows[depth].push({
        key: `${fullKey}-${depth}`,
        label,
        colSpan: leaves,
        rowSpan: Object.keys(child).length ? 1 : maxDepth - depth,
      });

      fill(child, depth + 1, [...parentPath, key]);
    });
  };

  fill(root, 0);
  return rows;
};

/*********************************************************************/
/* 1-C. Traverse any nested “balance” object and return debit/credit */
/*********************************************************************/
export const aggregateDebitCredit = (obj) => {
  let debit = 0,
    credit = 0;
  const dive = (o) => {
    if (!o || typeof o !== 'object') return;
    if ('debit' in o) {
      debit += Number(o.debit) || 0;
      credit += Number(o.credit) || 0;
    } else {
      Object.values(o).forEach(dive);
    }
  };
  dive(obj);
  return { debit, credit };
};

/*********************************************************************/
/* 1-D. Given a node + leafPath ("d|Dmamm|G&A|Functional")           */
/*      return that node’s balance for that path                     */
/*********************************************************************/
export const getBalanceForPath = (node, leafPath) => {
  const [date, ...rest] = leafPath.split('|');

  // If it's a TOTAL column
  const isTotalPath = rest.length === 1 && rest[0] === 'total';

  if (isTotalPath) {
    // Sum up total balance_debit and balance_credit from this node + accounts + children
    let balance_debit = 0;
    let balance_credit = 0;

    const sumTotals = (balance) => {
      if (balance?.[date]) {
        const bd = Number(balance[date]?.balance_debit || 0);
        const bc = Number(balance[date]?.balance_credit || 0);
        balance_debit += bd;
        balance_credit += bc;
      }
    };

    sumTotals(node.balance);
    (node.accounts || []).forEach((a) => sumTotals(a.balance));
    (node.children || []).forEach((c) => {
      const childValue = getBalanceForPath(c, leafPath);
      balance_debit += childValue._bd || 0;
      balance_credit += childValue._bc || 0;
    });

    const balance = balance_debit > balance_credit ? balance_debit - balance_credit : balance_credit - balance_debit;

    // 🧠 Note: we also return _bd and _bc to support nested parent aggregation
    return { value: balance, _bd: balance_debit, _bc: balance_credit };
  }

  // 💡 Otherwise, this is a normal path, use original logic
  const pick = (obj, keys) => {
    if (!obj || typeof obj !== 'object') return 0;
    if (!keys.length) {
      const { debit, credit } = aggregateDebitCredit(obj);
      return Math.abs(debit - credit);
    }
    const [k, ...tail] = keys;
    return pick(obj[k], tail);
  };

  let total = 0;
  const add = (balObj) => {
    if (balObj?.[date]) {
      total += pick(balObj[date], rest);
    }
  };

  add(node.balance);
  (node.accounts || []).forEach((a) => add(a.balance));
  (node.children || []).forEach((c) => {
    total += getBalanceForPath(c, leafPath);
  });

  return total;
};
// export const getBalanceForPath = (node, leafPath) => {
//   const [date, ...rest] = leafPath.split('|');

//   // If it's a TOTAL column
//   const isTotalPath = rest.length === 1 && rest[0] === 'total';
//   // console.log({  });

//   if (isTotalPath) {
//     const orgMap = {}; // e.g., { "STS": 0, "Specialized Technology Solutions": 0 }

//     const sumOrgBalances = (balance) => {
//       const bal = balance?.[date];
//       if (bal) {
//         Object.keys(bal).forEach((key) => {
//           if (key === 'balance_debit' || key === 'balance_credit') return;

//           const orgDebit = Number(bal[key]?.debit || 0);
//           const orgCredit = Number(bal[key]?.credit || 0);
//           const diff = Math.abs(orgDebit - orgCredit);

//           orgMap[key] = (orgMap[key] || 0) + diff;
//         });
//       }
//     };

//     sumOrgBalances(node.balance);
//     (node.accounts || []).forEach((a) => sumOrgBalances(a.balance));
//     (node.children || []).forEach((c) => {
//       const childValue = getBalanceForPath(c, leafPath);
//       if (typeof childValue === 'object') {
//         Object.entries(childValue.orgMap || {}).forEach(([org, val]) => {
//           orgMap[org] = (orgMap[org] || 0) + val;
//         });
//       }
//     });

//     // Final total
//     const value = Object.values(orgMap).reduce((a, b) => a + b, 0);

//     return {
//       value,
//       orgMap, // 👈 per-organization totals
//     };
//   }

//   // 💡 Otherwise, this is a normal path, use original logic
//   const pick = (obj, keys) => {
//     if (!obj || typeof obj !== 'object') return 0;
//     if (!keys.length) {
//       const { debit, credit } = aggregateDebitCredit(obj);
//       return Math.abs(debit - credit);
//     }
//     const [k, ...tail] = keys;
//     return pick(obj[k], tail);
//   };

//   let total = 0;
//   const add = (balObj) => {
//     if (balObj?.[date]) {
//       total += pick(balObj[date], rest);
//     }
//   };

//   add(node.balance);
//   (node.accounts || []).forEach((a) => add(a.balance));
//   (node.children || []).forEach((c) => {
//     total += getBalanceForPath(c, leafPath);
//   });

//   return total;
// };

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

  return [...dates]; //.sort(); // optional: returns sorted dates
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

export const calcBalance = (debit, credit) => {
  if (debit > credit) {
    return Number(debit || 0) - Number(credit || 0);
  }
  if (credit > debit) {
    return Number(credit || 0) - Number(debit || 0);
  }
  return 0; // this is important!
};

/**
 * Get comparison periods based on filterType, comparison selection, and custom range
 * @param {string} filterType
 * @param {object} comparisonObj
 * @param {{ start: Date, end: Date }} filterDateRange
 * @returns {{ start: string, end: string }[]}
 */
export const getComparisonPeriods = (filterType, comparisonObj, filterDateRange) => {
  const { comparison = 'none', amount = 1, cingDate } = comparisonObj || {};

  const now = moment();
  let baseStart, baseEnd;
  let unit = '';

  // Step 1: Determine base period from filterType
  switch (filterType) {
    case 'this_month':
      unit = 'months';
      baseStart = now.clone().startOf('month');
      baseEnd = now.clone().endOf('month');
      break;

    case 'last_month':
      unit = 'months';
      baseStart = now.clone().subtract(1, 'month').startOf('month');
      baseEnd = now.clone().subtract(1, 'month').endOf('month');
      break;

    case 'this_quarter':
      unit = 'quarters';
      baseStart = now.clone().startOf('quarter');
      baseEnd = now.clone().endOf('quarter');
      break;

    case 'last_quarter':
      unit = 'quarters';
      baseStart = now.clone().subtract(1, 'quarter').startOf('quarter');
      baseEnd = now.clone().subtract(1, 'quarter').endOf('quarter');
      break;

    case 'this_financial_year':
      unit = 'years';
      baseStart = moment().startOf('year');
      baseEnd = moment().endOf('year');
      break;

    case 'last_financial_year':
      unit = 'years';
      baseStart = moment().subtract(1, 'year').startOf('year'); // 01-Jan of last year
      baseEnd = moment().subtract(1, 'year').endOf('year'); // 31-Dec of last year
      break;

    case 'custom':
      if (filterDateRange?.start && filterDateRange?.end) {
        baseStart = moment(filterDateRange.start);
        baseEnd = moment(filterDateRange.end);

        if (comparison === 'lastYear') {
          unit = 'years';
        } else {
          unit = 'months';
        }
      } else {
        return [];
      }
      break;

    default:
      return [];
  }

  const periods = [];

  // ✅ If user manually selected a custom range from filter2 (cingDate?.start + cingDate?.end)
  if (comparison === '' && cingDate?.start && cingDate?.end) {
    return [
      {
        start_date: baseStart.format('DD-MM-YYYY'),
        end_date: baseEnd.format('DD-MM-YYYY'),
      },
      {
        start_date: moment(cingDate?.start).format('DD-MM-YYYY'),
        end_date: moment(cingDate?.end).format('DD-MM-YYYY'),
      },
    ];
  }

  // ✅ If no comparison selected at all → use only filter 1's base range
  if ((comparison === '' || comparison === 'none') && (!cingDate?.start || !cingDate?.end)) {
    return [
      {
        start_date: baseStart.format('DD-MM-YYYY'),
        end_date: baseEnd.format('DD-MM-YYYY'),
      },
    ];
  }

  // ✅ First item is always filter1’s base range
  periods.push({
    start_date: baseStart.format('DD-MM-YYYY'),
    end_date: baseEnd.format('DD-MM-YYYY'),
  });

  // ✅ Comparison logic
  if (comparison === 'previous') {
    for (let i = 1; i <= amount; i++) {
      const prevStart = baseStart.clone().subtract(i, unit);
      const prevEnd = baseEnd.clone().subtract(i, unit);
      periods.push({
        start_date: prevStart.format('DD-MM-YYYY'),
        end_date: prevEnd.format('DD-MM-YYYY'),
      });
    }
  } else if (comparison === 'lastYear') {
    for (let i = 1; i <= amount; i++) {
      const lyStart = baseStart.clone().subtract(i, 'years');
      const lyEnd = baseEnd.clone().subtract(i, 'years');
      periods.push({
        start_date: lyStart.format('DD-MM-YYYY'),
        end_date: lyEnd.format('DD-MM-YYYY'),
      });
    }
  }

  return periods;
};
