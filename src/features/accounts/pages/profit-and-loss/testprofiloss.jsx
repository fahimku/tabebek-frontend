import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Box,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useMemo, useState } from 'react';
import { profitLossTableTableStyle } from '../styles';
import { calcBalance, extractUniqueDates, getNodeTotalBalance } from './utils';

const ProfitLossTable = ({ tableData }) => {
  const [expandedRows, setExpandedRows] = useState({});
  // Extract all dates used across the tree
  const dateColumns = useMemo(() => extractUniqueDates(tableData), [tableData]);
  const nodeTotals = useMemo(() => {
    const map = {};

    const traverseAndCollect = (node) => {
      const total = getNodeTotalBalance(node, dateColumns);
      map[node.id] = total;

      (node.children || []).forEach(traverseAndCollect);
      (node.accounts || []).forEach(() => {}); // no children inside accounts
    };

    tableData.forEach(traverseAndCollect);

    return map;
  }, [tableData, dateColumns]);

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  };

  const renderTree = (node, level = 0) => {
    const isExpanded = expandedRows[node?.id];
    const isDropdown = node?.accounts?.length > 0;
    const totals = nodeTotals[node.id] || {};

    const accTotals = {};
    // Case 1: This node has its own balance (account row)
    if (node?.balance) {
      Object.entries(node?.balance).forEach(([date, values]) => {
        if (!accTotals[date]) {
          accTotals[date] = { debit: 0, credit: 0, balance: 0 };
        }
        accTotals[date].debit += values.debit || 0;
        accTotals[date].credit += values.credit || 0;
        accTotals[date].balance += calcBalance(values?.debit, values?.credit);
      });
    }
    // // Case 2: This node has accounts → sum balances of children
    // if (node.accounts?.length) {
    //   node.accounts.forEach((child) => {
    //     Object.entries(child.balance || {}).forEach(([date, values]) => {
    //       if (!totals[date]) {
    //         totals[date] = { debit: 0, credit: 0, balance: 0 };
    //       }
    //       totals[date].debit += values.debit || 0;
    //       totals[date].credit += values.credit || 0;
    //       totals[date].balance += calcBalance(values?.debit, values?.credit);
    //     });
    //   });
    // }

    const rowStyle =
      level === 0 ? { backgroundColor: '#e2e2e2', fontWeight: 'bold' } : level === 1 ? { fontWeight: 'bold' } : {};
    return (
      <>
        <TableRow key={node.id} hover>
          {level < 2 ? (
            <>
              <TableCell
                //  colSpan={2}
                sx={{ py: 1, pl: level * 2 + 1, ...rowStyle }}
              >
                {`${node?.account_category || ''} / ${node?.arabic_account_category || ''}`}
              </TableCell>
              {dateColumns?.map((date) => (
                <TableCell
                  key={date}
                  // colSpan={2}
                  sx={{ py: 1, pl: level * 2 + 1, ...rowStyle }}
                ></TableCell>
              ))}
            </>
          ) : (
            <>
              <TableCell
                sx={{
                  py: 0.75,
                  pl: !node?.account_code ? `${level * 0.8}rem !important` : `${level * 1.5}rem !important`,
                }}
              >
                {isDropdown && (
                  <IconButton p={0} size="small" onClick={() => toggleRow(node?.id)}>
                    {isExpanded ? <ExpandMoreIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
                  </IconButton>
                )}
                {node?.account_code
                  ? `${node?.account_code || ''} - ${node?.english_name || ''}`
                  : `${node?.account_category || ''} / ${node?.arabic_account_category || ''}`}
              </TableCell>
              {dateColumns?.map((date) => {
                const balance = accTotals?.[date]?.balance || 0;
                const totalBalance = totals?.[date]?.balance || 0;
                return (
                  <TableCell key={date} sx={{ py: 0.75 }}>
                    {node?.balance ? balance?.toFixed(2) : totalBalance.toFixed(2)}
                  </TableCell>
                );
              })}
              {/* {isDropdown
                ? dateColumns?.map((date) => {
                    const balance = accTotals?.[date]?.balance || 0;
                    const totalBalance = totals?.[date]?.balance || 0;
                    return (
                      <TableCell key={date} sx={{ py: 0.75 }}>
                        {node?.balance ? balance?.toFixed(2) : totalBalance.toFixed(2)}
                      </TableCell>
                    );
                  })
                : dateColumns.map((date) => {
                    const totalBalance = totals?.[date]?.balance || 0;
                    return (
                      <TableCell key={date} sx={{ fontWeight: 'bold', backgroundColor: '#f7f7f7' }}>
                        {totalBalance.toFixed(2)}
                      </TableCell>
                    );
                  })} */}
            </>
          )}
        </TableRow>

        {/* Render children */}
        {/* {(isExpanded || level < 2) &&
          (node?.accounts || node?.children || [])?.map((child) => renderTree(child, level + 1))} */}
        {(isExpanded || level < 2) && (
          <>
            {(node?.accounts || node?.children || []).map((child) => renderTree(child, level + 1))}

            {/* Total Row for Parent Node */}
            {(node?.accounts || node?.children)?.length > 0 && (
              <TableRow>
                <TableCell
                  sx={{
                    pl: `${(level + 1) * 1.5}rem`,
                    fontWeight: 'bold',
                    backgroundColor: '#f7f7f7',
                  }}
                >
                  Total of {node?.account_category || node?.english_name}
                </TableCell>
                {dateColumns.map((date) => {
                  const totalBalance = totals?.[date]?.balance || 0;
                  return (
                    <TableCell key={date} sx={{ fontWeight: 'bold', backgroundColor: '#f7f7f7' }}>
                      {totalBalance.toFixed(2)}
                    </TableCell>
                  );
                })}
              </TableRow>
            )}
          </>
        )}
      </>
    );
  };

  return (
    <TableContainer component={Paper} sx={{ ...profitLossTableTableStyle, overflowX: 'auto' }}>
      <Table size="small" aria-label="balance sheet table">
        <TableHead>
          <TableRow>
            <TableCell size="small"></TableCell>
            {dateColumns?.map((date) => (
              <TableCell key={date}>{date}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProfitLossTable;

////////////////////////////////////////////////////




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
