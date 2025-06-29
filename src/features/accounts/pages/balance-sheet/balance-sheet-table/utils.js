/*********************************************************************/
/* 1-A. Recursively collect every unique “path” that ends in          */
/*      a { debit, credit } leaf.  Each path starts with the DATE.   */

import moment from 'moment';
import * as XLSX from 'xlsx';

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

  const startDate = moment(key, 'DD-MM-YYYY');

  if (startDate.isValid()) {
    if (comparison === '' && isLast) {
      label = `${startDate.format('DD MMM YYYY')}`;
    } else {
      if (filterType === 'month') {
        label = startDate.format('MMMM YYYY');
      } else if (filterType === 'quarter') {
        const quarter = Math.floor(startDate.month() / 3) + 1;
        label = `Q${quarter}, ${startDate.year()}`;
      } else if (filterType === 'year') {
        label = startDate.format('YYYY');
      } else if (filterType === 'custom') {
        label = `${startDate.format('DD MMM YYYY')}`;
      }
    }
  }

  return label;
};

/*********************************************************************/
/* 1-B. Build header-rows (with colSpan / rowSpan) from those paths  */
/*********************************************************************/
export const buildHeaderRows = (leafPaths, filterType, comparison) => {
  // convert ["d|Dmamm|G&A", "d|Dmamm|Test"] → tree then → rows[]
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
 * Returns date periods based on main filter (filterType) and comparison filter.
 *
 * @param {string} filterType 'today' | 'month' | 'quarter' | 'year'
 * @param {object} comparisonObj { comparison: 'previous' | 'lastYear' | '', amount: number, cingDate: moment | string }
 * @returns {string[]} array of formatted date strings
 */
export const getComparisonPeriods = (filterType, fDate, comparisonObj) => {
  const { comparison, amount = 1, cingDate } = comparisonObj || {};
  const dates = [];

  if (!fDate || !moment(fDate).isValid()) return [];

  let baseDate = moment();
  let unit = 'days';

  // Adjust baseDate based on filter type logic, but still using fDate as base
  switch (filterType) {
    case 'today':
      unit = 'days';
      break;

    case 'month':
      unit = 'months';
      baseDate = baseDate.clone().subtract(1, 'month').endOf('month');
      break;

    case 'quarter':
      unit = 'quarters';
      baseDate = baseDate.clone().subtract(1, 'quarter').endOf('quarter');
      break;

    case 'year':
      unit = 'years';
      baseDate = baseDate.clone().subtract(1, 'year').endOf('year');
      break;

    default:
      // just use fDate as-is
      break;
  }

  // Push baseDate
  dates.push(baseDate.format('DD-MM-YYYY'));

  // Manual single date comparison
  if (comparison === '') {
    if (cingDate && moment(cingDate).isValid()) {
      dates.push(moment(cingDate).format('DD-MM-YYYY'));
      return dates;
    }
    return [];
  }

  // Comparison: Previous
  if (comparison === 'previous') {
    for (let i = 1; i <= amount; i++) {
      const date = baseDate.clone().subtract(i, unit);
      dates.push(date.format('DD-MM-YYYY'));
    }
  }

  // Comparison: Last Year(s)
  else if (comparison === 'lastYear') {
    for (let i = 1; i <= amount; i++) {
      const date = baseDate.clone().subtract(i, 'years');
      dates.push(date.format('DD-MM-YYYY'));
    }
  }

  return dates;
};

const buildExcelHeaderRows = (leafPaths) => {
  const headerRow1 = ['Account'];
  const headerRow2 = [''];
  const headerRow3 = [''];

  // Group by top-level date (e.g., "May 2025")
  const groupedByDate = {};

  leafPaths.forEach((path) => {
    const [date, costCenter, user] = path.split('|');
    if (!groupedByDate[date]) groupedByDate[date] = [];
    groupedByDate[date].push({ path, costCenter, user });
  });

  Object.entries(groupedByDate).forEach(([date, items]) => {
    const count = items.length;

    // Header Row 1: Date with colSpan = items + 1 for Total
    headerRow1.push(date, ...Array(count - 1).fill(''), ''); // leave colSpan

    // Header Row 2: Cost center
    items.forEach(({ costCenter }) => headerRow2.push(costCenter));
    headerRow2.push(''); // for Total

    // Header Row 3: Users
    items.forEach(({ user }) => headerRow3.push(user));
    headerRow3.push('Total');
  });
  console.log({ headerRow1, headerRow2, headerRow3 });
  return [headerRow1, headerRow2, headerRow3];
};

export const exportBalanceSheetToExcel = (tableData, leafPaths) => {
  const headerRows = buildExcelHeaderRows(leafPaths);
  const rows = [];

  // Reuse your renderTree logic for rows, just adjust label/indent
  const renderRow = (node, level = 0) => {
    const row = [];

    // Indent with spaces
    const label = node?.account_code
      ? `${' '.repeat(level * 2)}${node.account_code} - ${node.english_name}`
      : `${' '.repeat(level * 2)}${node.account_category} / ${node.arabic_account_category}`;
    row.push(label);

    // Each leafPath result
    leafPaths.forEach((path) => {
      const result = getBalanceForPath(node, path);
      let value = '';
      if (typeof result === 'number') value = result.toFixed(2);
      else if (result?.value) value = result.value.toFixed(2);
      else if (result?.label) value = result.label;
      row.push(value);
    });

    // Push total
    const total = leafPaths.reduce((sum, p) => {
      const res = getBalanceForPath(node, p);
      const val = typeof res === 'number' ? res : res?.value;
      return sum + (val || 0);
    }, 0);
    row.push(total.toFixed(2));

    rows.push(row);

    (node?.accounts || node?.children || []).forEach((child) => renderRow(child, level + 1));
  };

  tableData.forEach((node) => renderRow(node));
  // return;

  const finalSheet = [...headerRows, ...rows];
  const ws = XLSX.utils.aoa_to_sheet(finalSheet);
  const wb = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(wb, ws, 'BalanceSheet');

  XLSX.writeFile(wb, 'BalanceSheet.xlsx');
};

// export const handleBalanceSheetExcelDownload = (tableData, leafPaths) => {
//   const excelData = [];

//   const renderExcelTree = (node, level = 0) => {
//     const row = [];

//     // Indented account/category name
//     const label = node?.account_code
//       ? `${' '.repeat(level * 2)}${node.account_code} - ${node.english_name}`
//       : `${' '.repeat(level * 2)}${node.account_category || ''} / ${node.arabic_account_category || ''}`;

//     row.push(label);

//     // Balance values for each column
//     leafPaths.forEach((path) => {
//       const result = getBalanceForPath(node, path);
//       let val = '';

//       if (typeof result === 'number') val = result.toFixed(2);
//       else if (result && typeof result === 'object') {
//         val = typeof result.value === 'number' ? result.value.toFixed(2) : result.label || '';
//       }

//       row.push(val);
//     });

//     excelData.push(row);

//     // Recursively handle accounts or children
//     (node?.accounts || node?.children || []).forEach((child) => {
//       renderExcelTree(child, level + 1);
//     });

//     // Totals Row (same logic as Table)
//     if ((node?.accounts?.length || 0) > 0 || (node?.children?.length || 0) > 0) {
//       const totalRow = [`Total of ${node.account_category || node.english_name}`];

//       leafPaths.forEach((path) => {
//         const result = getBalanceForPath(node, path);
//         let val = '';

//         if (typeof result === 'number') val = result.toFixed(2);
//         else if (result && typeof result === 'object') {
//           val = typeof result.value === 'number' ? result.value.toFixed(2) : result.label || '';
//         }

//         totalRow.push(val);
//       });

//       excelData.push(totalRow);
//     }
//   };

//   tableData.forEach((node) => renderExcelTree(node));

//   // Header row
//   const headers = ['Account', ...leafPaths.map((p) => p.split('|')[0])];

//   const ws = XLSX.utils.aoa_to_sheet([headers, ...excelData]);
//   const wb = XLSX.utils.book_new();
//   XLSX.utils.book_append_sheet(wb, ws, 'BalanceSheet');

//   XLSX.writeFile(wb, 'BalanceSheet.xlsx');
// };
