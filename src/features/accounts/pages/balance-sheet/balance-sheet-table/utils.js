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
  return Array.from(paths).sort();
};

/*********************************************************************/
/* 1-B. Build header-rows (with colSpan / rowSpan) from those paths  */
/*********************************************************************/
export const buildHeaderRows = (leafPaths) => {
  // convert ["d|Dmamm|G&A", "d|Dmamm|Test"] → tree then → rows[]
  const root = {};

  leafPaths.forEach((p) => {
    p.split('|').reduce((branch, key) => {
      branch[key] = branch[key] || {};
      return branch[key];
    }, root);
  });

  const rows = [];
  const fill = (node, depth) => {
    rows[depth] = rows[depth] || [];
    Object.entries(node).forEach(([key, child]) => {
      const leaves = countLeaves(child);
      rows[depth].push({
        key: `${key}-${depth}`,
        label: key,
        colSpan: leaves,
        rowSpan: Object.keys(child).length ? 1 : maxDepth - depth,
      });
      fill(child, depth + 1);
    });
  };

  const countLeaves = (n) => (Object.keys(n).length ? Object.values(n).reduce((s, c) => s + countLeaves(c), 0) : 1);
  console.log({ countLeaves });

  const maxDepth = leafPaths.reduce((m, p) => Math.max(m, p.split('|').length), 0);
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
 * Returns date periods based on main filter (filterType) and comparison filter.
 *
 * @param {string} filterType 'today' | 'month' | 'quarter' | 'year'
 * @param {object} comparisonObj { comparison: 'previous' | 'lastYear' | '', amount: number, cingDate: moment | string }
 * @returns {string[]} array of formatted date strings
 */
export const getComparisonPeriods = (filterType, comparisonObj) => {
  const { comparison, amount = 1, cingDate } = comparisonObj || {};
  const now = moment();
  const dates = [];

  // 1. Use baseDate depending on filterType
  let unit = 'days';
  let baseDate = now.clone();

  switch (filterType) {
    case 'today':
      unit = 'days';
      baseDate = now.clone(); // today
      break;

    case 'month':
      unit = 'months';
      baseDate = now.clone().subtract(1, 'month').endOf('month'); // ✅ end of last month
      break;

    case 'quarter':
      unit = 'quarters';
      baseDate = now.clone().subtract(1, 'quarter').endOf('quarter'); // ✅ end of last quarter
      break;

    case 'year':
      unit = 'years';
      baseDate = now.clone().subtract(1, 'year').endOf('year'); // ✅ end of last year
      break;

    default:
      return [];
  }
  console.log({ baseDate });
  dates.push(baseDate.format('DD-MM-YYYY'));

  // 2. Manual date case

  if (comparison === '') {
    if (cingDate && moment(cingDate).isValid()) {
      dates.push(moment(cingDate).format('DD-MM-YYYY'));
      return dates;
    }
    return [];
  }

  // 3. Comparison: Previous
  if (comparison === 'previous') {
    for (let i = 1; i <= amount; i++) {
      const date = baseDate.clone().subtract(i, unit);
      dates.push(date.format('DD-MM-YYYY'));
    }
  }

  // 4. Comparison: Last Year(s)
  else if (comparison === 'lastYear') {
    for (let i = 1; i <= amount; i++) {
      const date = baseDate.clone().subtract(i, 'years');
      dates.push(date.format('DD-MM-YYYY'));
    }
  }

  return dates;
};
