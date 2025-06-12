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
