/*********************************************************************/
/* 1-A. Recursively collect every unique “path” that ends in          */
/*      a { debit, credit } leaf.  Each path starts with the DATE.   */
/*********************************************************************/
export const collectLeafPaths = (nodes) => {
  const paths = new Set(); // e.g. "11-06-2025|Dmamm|G&A|Functional"

  const digBalance = (date, obj, acc = []) => {
    if (obj && typeof obj === 'object' && !('debit' in obj)) {
      Object.entries(obj).forEach(([k, v]) => digBalance(date, v, [...acc, k]));
    } else {
      paths.add([date, ...acc].join('|'));
    }
  };

  const walk = (node) => {
    if (node.balance) {
      Object.entries(node.balance).forEach(([date, nested]) => digBalance(date, nested));
    }
    (node.accounts || []).forEach(walk);
    (node.children || []).forEach(walk);
  };

  nodes.forEach(walk);
  return Array.from(paths).sort(); // stable order for columns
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

  const pick = (obj, keys) => {
    if (!obj || typeof obj !== 'object') return 0;
    if (!keys.length) {
      const { debit, credit } = aggregateDebitCredit(obj);
      return Math.abs(debit - credit);
    }
    const [k, ...tail] = keys;
    return pick(obj[k], tail);
  };

  // sum this node’s own balance + its accounts + its children
  let total = 0;

  const add = (balObj) => {
    if (balObj && balObj[date]) total += pick(balObj[date], rest);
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

// import moment from 'moment';

// /**
//  * Recursively walk any nested object and accumulate debit / credit.
//  * Works whether the first level already has {debit,credit} OR they
//  * are several levels deeper.
//  */
// export const aggregateDebitCredit = (node) => {
//   let debit = 0;
//   let credit = 0;

//   const dive = (n) => {
//     if (n && typeof n === 'object') {
//       if ('debit' in n && 'credit' in n) {
//         debit += Number(n.debit) || 0;
//         credit += Number(n.credit) || 0;
//       } else {
//         Object.values(n).forEach(dive);
//       }
//     }
//   };

//   dive(node);
//   return { debit, credit };
// };

// export const extractUniqueDates = (nodes, dates = new Set()) => {
//   if (!nodes || !Array.isArray(nodes)) return [];

//   nodes.forEach((node) => {
//     // If the node has accounts, check each account's balance
//     if (node.accounts?.length) {
//       node.accounts.forEach((account) => {
//         if (account.balance) {
//           Object.keys(account.balance).forEach((date) => dates.add(date));
//         }
//       });
//     }

//     // If the node itself has a balance (edge case)
//     if (node.balance) {
//       Object.keys(node.balance).forEach((date) => dates.add(date));
//     }

//     // Recurse into children
//     if (node.children?.length) {
//       extractUniqueDates(node.children, dates);
//     }
//   });

//   return [...dates].sort(); // optional: returns sorted dates
// };

// export const calcBalance = (debit, credit) => {
//   if (debit > credit) {
//     return Number(debit || 0) - Number(credit || 0);
//   }
//   if (credit > debit) {
//     return Number(credit || 0) - Number(debit || 0);
//   }
//   return 0; // this is important!
// };

// export const getNodeTotalBalance = (node, dateColumns) => {
//   const totals = {};

//   const addToTotals = (balance) => {
//     Object.entries(balance || {}).forEach(([date, { debit = 0, credit = 0 }]) => {
//       if (!totals[date]) {
//         totals[date] = { debit: 0, credit: 0, balance: 0 };
//       }
//       totals[date].debit += debit;
//       totals[date].credit += credit;
//       totals[date].balance += Math.abs(debit - credit);
//     });
//   };

//   // If this node is an account with balance
//   if (node?.balance) {
//     addToTotals(node.balance);
//   }

//   // If this node has accounts (leaf nodes)
//   (node?.accounts || []).forEach((account) => {
//     if (account?.balance) {
//       addToTotals(account.balance);
//     }
//   });

//   // Recursively process children
//   (node?.children || []).forEach((child) => {
//     const childTotals = getNodeTotalBalance(child, dateColumns);
//     Object.entries(childTotals).forEach(([date, values]) => {
//       if (!totals[date]) {
//         totals[date] = { debit: 0, credit: 0, balance: 0 };
//       }
//       totals[date].debit += values.debit;
//       totals[date].credit += values.credit;
//       totals[date].balance += values.balance;
//     });
//   });

//   return totals;
// };

// /**
//  * Get all comparison period dates
//  * @param {string} filterType 'today' | 'month' | 'quarter' | 'year'
//  * @param {string} comparisonType 'none' | 'previous' | 'lastYear'
//  * @param {number} period Number of periods to go back
//  * @returns {string[]} List of dates in DD-MM-YYYY format
//  */
// export const getComparisonPeriods = (filterType, comparisonType, period = 1) => {
//   const now = moment();
//   const dates = [];
//   console.log({ filterType, comparisonType, period });

//   let unit = 'days';
//   let baseDate;

//   switch (filterType) {
//     case 'today':
//       unit = 'days';
//       baseDate = now.clone();
//       break;
//     case 'month':
//       unit = 'months';
//       baseDate = now.clone().endOf('month').subtract(1, 'month');
//       break;
//     case 'quarter':
//       unit = 'quarters';
//       baseDate = now.clone().endOf('quarter');
//       break;
//     case 'year':
//       unit = 'years';
//       baseDate = now.clone().endOf('year');
//       break;
//     default:
//       return [];
//   }

//   // Always include base date
//   dates.push(baseDate.format('DD-MM-YYYY'));

//   // Add comparison periods
//   if (comparisonType === 'previous') {
//     for (let i = 1; i <= period; i++) {
//       const date = filterType === 'today' ? now.clone().subtract(i, unit) : now.clone().endOf(unit).subtract(i, unit);

//       dates.push(date.format('DD-MM-YYYY'));
//     }
//   } else if (comparisonType === 'lastYear') {
//     for (let i = 1; i <= period; i++) {
//       const date = baseDate.clone().subtract(i, 'years');
//       dates.push(date.format('DD-MM-YYYY'));
//     }
//   }

//   return dates;
// };

// // export const getNodeTotalBalance = (node, dateColumns) => {
// //   const totals = {};

// //   const collectBalances = (n) => {
// //     if (n?.accounts?.length) {
// //       n.accounts.forEach((acc) => {
// //         Object.entries(acc.balance || {}).forEach(([date, val]) => {
// //           if (!totals[date]) {
// //             totals[date] = { debit: 0, credit: 0, balance: 0 };
// //           }

// //           const debit = val.debit || 0;
// //           const credit = val.credit || 0;
// //           totals[date].debit += debit;
// //           totals[date].credit += credit;
// //           totals[date].balance += calcBalance(debit, credit);
// //         });
// //       });
// //     }

// //     if (n?.children?.length) {
// //       n.children.forEach(collectBalances);
// //     }
// //   };

// //   collectBalances(node);

// //   // Ensure all dates exist (even with 0)
// //   dateColumns.forEach((date) => {
// //     if (!totals[date]) {
// //       totals[date] = { debit: 0, credit: 0, balance: 0 };
// //     }
// //   });

// //   return totals;
// // };
