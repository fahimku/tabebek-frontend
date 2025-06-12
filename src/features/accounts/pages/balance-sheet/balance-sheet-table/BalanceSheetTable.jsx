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
  // Extract all dates used across the tree
  const dateColumns = useMemo(() => extractUniqueDates(tableData), [tableData]);
  /* ✨ NEW ✨ all unique DATE|…|… leaf paths */
  const leafPaths = useMemo(() => collectLeafPaths(tableData), [tableData]);
  /* ✨ NEW ✨ header-row metadata for <TableHead> */
  const headerRows = useMemo(() => buildHeaderRows(leafPaths), [leafPaths]);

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
      Object.entries(node.balance).forEach(([date, nested]) => {
        const { debit, credit } = aggregateDebitCredit(nested);

        if (!accTotals[date]) accTotals[date] = { debit: 0, credit: 0, balance: 0 };

        accTotals[date].debit += debit;
        accTotals[date].credit += credit;
        accTotals[date].balance += calcBalance(debit, credit);
      });
    }

    // if (node?.balance) {
    //   Object.entries(node?.balance).forEach(([date, values]) => {
    //     if (!accTotals[date]) {
    //       accTotals[date] = { debit: 0, credit: 0, balance: 0 };
    //     }
    //     accTotals[date].debit += values.debit || 0;
    //     accTotals[date].credit += values.credit || 0;
    //     accTotals[date].balance += calcBalance(values?.debit, values?.credit);
    //   });
    // }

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
              {/* {dateColumns?.map((date) => (
                <TableCell
                  key={date}
                  sx={{ py: 1, pl: level * 2 + 1, ...rowStyle }}
                ></TableCell>
              ))} */}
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
              {leafPaths.map((p) => {
                const value = node.balance
                  ? getBalanceForPath(node, p) // account row
                  : getBalanceForPath(node, p); // total rows use same helper
                return (
                  <TableCell key={p} sx={{ py: 0.75 }} align="center">
                    {value.toFixed(2)}
                  </TableCell>
                );
              })}
              {/* {dateColumns?.map((date) => {
                const balance = accTotals?.[date]?.balance || 0;
                const totalBalance = totals?.[date]?.balance || 0;
                return (
                  <TableCell key={date} sx={{ py: 0.75 }}>
                    {node?.balance ? balance?.toFixed(2) : totalBalance.toFixed(2)}
                  </TableCell>
                );
              })} */}
            </>
          )}
        </TableRow>

        {/* Render children */}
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
                    <TableCell
                      key={date}
                      colSpan={leafPaths.length + 1}
                      sx={{ fontWeight: 'bold', backgroundColor: '#f7f7f7' }}
                    >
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
    <TableContainer component={Paper} sx={{ ...balanceSheetTableStyle, overflowX: 'auto' }}>
      <Table size="small" aria-label="balance sheet table">
        <TableHead>
          {/* <TableCell size="small"></TableCell> */}
          {headerRows.map((row, r) => (
            <TableRow key={r}>
              {/* one left-hand empty cell only in first header row */}
              {r === 0 && <TableCell rowSpan={headerRows.length}></TableCell>}
              {row.map((cell) => (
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
          {/* {dateColumns?.map((date) => (
              <TableCell key={date}>{date}</TableCell>
            ))} */}
        </TableHead>
        <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
      </Table>
    </TableContainer>
  );
};

export default BalanceSheetTable;
