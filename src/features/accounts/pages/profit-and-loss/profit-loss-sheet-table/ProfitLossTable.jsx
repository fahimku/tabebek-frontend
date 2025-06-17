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
import {
  aggregateDebitCredit,
  buildHeaderRows,
  calcBalance,
  collectLeafPaths,
  extractUniqueDates,
  getBalanceForPath,
  getNodeTotalBalance,
} from './utils';
import { useSelector } from 'react-redux';
import moment from 'moment';

const ProfitLossTable = ({ tableData }) => {
  const { profitLossFilters } = useSelector((state) => state.ProfitAndLossSlice);
  const [expandedRows, setExpandedRows] = useState({});
  /* ✨ NEW ✨ all unique DATE|…|… leaf paths */
  const leafPaths = useMemo(() => {
    return collectLeafPaths(JSON.parse(JSON.stringify(tableData)));
  }, [tableData]);
  /* ✨ NEW ✨ header-row metadata for <TableHead> */
  const headerRows = useMemo(() => buildHeaderRows(leafPaths), [leafPaths]);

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
    <TableContainer component={Paper} sx={{ ...profitLossTableTableStyle, overflowX: 'auto' }}>
      <Table size="small" aria-label="balance sheet table">
        <TableHead>
          {headerRows?.map((row, r) => (
            <TableRow key={row?.map((c) => c.key).join('-')}>
              {/* one left-hand empty cell only in first header row */}
              {r === 0 && <TableCell rowSpan={headerRows?.length}></TableCell>}
              {row?.map((cell) => {
                let filterType = profitLossFilters?.filter_date_date_type;
                let displayLabel = cell.label;

                // Always extract start date if label contains a comma
                const [startDateRaw] = cell.label.split(',');
                const startDate = moment(startDateRaw, 'DD-MM-YYYY');

                if (startDate.isValid()) {
                  if (filterType === 'this_month' || filterType === 'last_month') {
                    displayLabel = startDate.format('MMMM YYYY'); // May 2025
                  } else if (filterType === 'this_quarter' || filterType === 'last_quarter') {
                    const quarter = Math.floor(startDate.month() / 3) + 1;
                    displayLabel = `Q${quarter}, ${startDate.year()}`; // Q2, 2025
                  } else if (filterType === 'this_financial_year' || filterType === 'last_financial_year') {
                    displayLabel = startDate.format('YYYY'); // 2025
                  } else if (filterType === 'custom') {
                    const d = cell.label.split(',');
                    console.log({ d });
                    displayLabel = moment(d[0], 'DD-MM-YYYY').format('MMMM YYYY');
                    displayLabel = moment(d[1], 'DD-MM-YYYY').format('MMMM YYYY');
                  }
                }

                return (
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
                    {displayLabel}
                  </TableCell>
                );
              })}
            </TableRow>
          ))}
        </TableHead>
        <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
      </Table>
    </TableContainer>
  );
};

export default ProfitLossTable;
