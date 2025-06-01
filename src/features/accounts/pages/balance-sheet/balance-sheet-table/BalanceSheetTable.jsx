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
import { calcBalance, extractUniqueDates } from './utils';

const BalanceSheetTable = ({ tableData }) => {
  const [expandedRows, setExpandedRows] = useState({});
  // Extract all dates used across the tree
  const dateColumns = useMemo(() => extractUniqueDates(tableData), [tableData]);
  // Precompute total balances for each node

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  };

  const renderTree = (node, level = 0) => {
    const isExpanded = expandedRows[node?.id];
    const isDropdown = node?.accounts?.length > 0;
    const totals = {};
    if (isDropdown) {
      node?.accounts?.map((child) => {
        Object.entries(child?.balance).forEach(([date, values]) => {
          if (!totals[date]) {
            totals[date] = { debit: 0, credit: 0, balance: 0 };
          }
          //   console.log({ values });
          totals[date].debit += values.debit || 0;
          totals[date].credit += values.credit || 0;
          totals[date].balance += calcBalance(values?.debit, values?.credit);
        });
      });
    }

    const rowStyle =
      level === 0 ? { backgroundColor: '#e2e2e2', fontWeight: 'bold' } : level === 1 ? { fontWeight: 'bold' } : {};
    return (
      <>
        <TableRow key={node.id} hover>
          {level < 2 ? (
            <>
              <TableCell colSpan={2} sx={{ py: 1, pl: level * 2 + 1, ...rowStyle }}>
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
              {isDropdown
                ? dateColumns?.map((date) => {
                    const balance = totals?.[date]?.balance || 0;
                    return (
                      <TableCell key={date} sx={{ py: 0.75 }}>
                        {balance?.toFixed(2)}
                      </TableCell>
                    );
                  })
                : dateColumns?.map((date) => {
                    const accDebit = node?.balance?.[date]?.debit || 0;
                    const accCredit = node?.balance?.[date]?.credit || 0;
                    const balance = calcBalance(accDebit, accCredit);
                    // console.log(node?.balance, accDebit, accCredit, balance);
                    return (
                      <TableCell key={date} sx={{ py: 0.75 }}>
                        {balance?.toFixed(2)}
                      </TableCell>
                    );
                  })}
            </>
          )}
        </TableRow>

        {/* Render children */}
        {(isExpanded || level < 2) &&
          (node?.accounts || node?.children || [])?.map((child) => renderTree(child, level + 1))}
      </>
    );
  };

  return (
    <TableContainer component={Paper} sx={{ ...balanceSheetTableStyle, overflowX: 'auto' }}>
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

export default BalanceSheetTable;
