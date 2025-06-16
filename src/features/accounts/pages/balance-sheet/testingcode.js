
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
// //////////////////////////////////////////////////////////////////// TABLE 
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
import { balanceSheetTableStyle } from '../styles';
import {
  aggregateDebitCredit,
  buildHeaderRows,
  calcBalance,
  collectLeafPaths,
  extractUniqueDates,
  getBalanceForPath,
  getNodeTotalBalance,
} from './utils';

const BalanceSheetTable = ({ tableData }) => {
  const [expandedRows, setExpandedRows] = useState({});
  /* ✨ NEW ✨ all unique DATE|…|… leaf paths */
  const leafPaths = useMemo(() => {
    return collectLeafPaths(JSON.parse(JSON.stringify(tableData)));
  }, [tableData]);
  /* ✨ NEW ✨ header-row metadata for <TableHead> */
  const headerRows = useMemo(() => buildHeaderRows(leafPaths), [leafPaths]);
  console.log({ leafPaths });

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  };

  const renderTree = (node, level = 0) => {
    const isExpanded = expandedRows[node?.id];
    const isDropdown = node?.accounts?.length > 0;

    const accTotals = {};
    // Case 1: This node has its own balance (account row)
    if (node?.balance) {
      Object.entries(node.balance).forEach(([date, nested]) => {
        const { debit, credit } = aggregateDebitCredit(nested);

        if (!accTotals[date]) accTotals[date] = { debit: 0, credit: 0, balance: 0 };

        accTotals[date].debit += debit;
        accTotals[date].credit += credit;
        accTotals[date].balance += calcBalance(debit, credit);
      });
    }

    const rowStyle =
      level === 0 ? { backgroundColor: '#e2e2e2', fontWeight: 'bold' } : level === 1 ? { fontWeight: 'bold' } : {};
    return (
      <>
        <TableRow key={node.id} hover>
          {level < 2 ? (
            <>
              <TableCell colSpan={leafPaths.length + 1} sx={{ py: 1, pl: level * 2 + 1, ...rowStyle }}>
                {`${node?.account_category || ''} / ${node?.arabic_account_category || ''}`}
              </TableCell>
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
              {leafPaths?.map((p) => {
                const raw = getBalanceForPath(node, p); // always call once
                const isTotal = p.endsWith('|'); // total columns have empty heading

                let display = '-';
                if (typeof raw === 'number') {
                  display = raw.toFixed(2);
                } else if (typeof raw === 'object' && raw !== null) {
                  display = raw.label || (typeof raw.value === 'number' ? raw.value.toFixed(2) : '-');
                }

                return (
                  <TableCell
                    key={p}
                    sx={{
                      py: 0.75,
                      fontWeight: isTotal ? 'bold' : 'normal',
                      backgroundColor: isTotal ? '#f9f9f9' : 'transparent',
                    }}
                    align="center"
                  >
                    {display}
                  </TableCell>
                );
              })}
            </>
          )}
        </TableRow>

        {/* Render children */}
        {(isExpanded || level < 2) && (
          <>
            {(node?.accounts || node?.children || []).map((child) => renderTree(child, level + 1))}

            {/* Total Row for Parent Node */}
            {((node?.accounts?.length || 0) > 0 || (node?.children?.length || 0) > 0) && (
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

                {leafPaths?.map((path) => {
                  const result = getBalanceForPath(node, path); // could be number or object
                  const isTotal = path.endsWith('|');

                  let display = '-';

                  if (typeof result === 'number') {
                    display = result.toFixed(2);
                  } else if (result && typeof result === 'object') {
                    display = result.label || (typeof result.value === 'number' ? result.value.toFixed(2) : '-');
                  }

                  return (
                    <TableCell
                      align="center"
                      key={path}
                      sx={{
                        fontWeight: 'bold',
                        backgroundColor: '#f7f7f7',
                      }}
                    >
                      {display}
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
    <TableContainer component={Paper} sx={{ ...balanceSheetTableStyle, overflowX: 'auto' }}>
      <Table size="small" aria-label="balance sheet table">
        <TableHead>
          {headerRows?.map((row, r) => (
            <TableRow key={row?.map((c) => c.key).join('-')}>
              {/* one left-hand empty cell only in first header row */}
              {r === 0 && <TableCell rowSpan={headerRows?.length}></TableCell>}
              {row?.map((cell) => (
                <TableCell
                  key={cell.key}
                  align="center"
                  colSpan={cell.colSpan}
                  rowSpan={cell.rowSpan}
                  sx={{
                    fontWeight: 'bold',
                    border: '1px solid #bfbfbf !important',
                  }}
                >
                  {cell.label}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
      </Table>
    </TableContainer>
  );
};

export default BalanceSheetTable;
