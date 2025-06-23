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
  Typography,
} from '@mui/material';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import { useEffect, useMemo, useState } from 'react';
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
import ProfitLossAccountDropdown from './ProfitLossAccountDropdown';
import moment from 'moment';

const ProfitLossTable = ({ tableData }) => {
  const { profitLossFilters } = useSelector((state) => state.ProfitAndLossSlice);
  const [expandedRows, setExpandedRows] = useState({});

  /* ✨ NEW ✨ all unique DATE|…|… leaf paths */
  const leafPaths = useMemo(() => {
    return collectLeafPaths(JSON.parse(JSON.stringify(tableData)));
  }, [tableData]);
  /* ✨ NEW ✨ header-row metadata for <TableHead> */
  const headerRows = useMemo(
    () =>
      buildHeaderRows(
        leafPaths,
        profitLossFilters?.filter_date_date_type,
        profitLossFilters?.comparisonObj?.comparison
      ),
    [leafPaths]
  );

  // Apply unfold/fold logic on filter change
  useEffect(() => {
    if (!Array.isArray(profitLossFilters?.filterKeys)) return;
    console.log('ASf');

    const isUnfold = profitLossFilters.filterKeys.includes('unfold_all');
    const isFold = profitLossFilters.filterKeys.includes('fold_all');

    if (isUnfold) {
      const all = {};
      const markAllExpanded = (nodes) => {
        nodes.forEach((n) => {
          all[n.id] = true;
          if (n.children) markAllExpanded(n.children);
        });
      };
      markAllExpanded(tableData);
      setExpandedRows(all);
    } else if (isFold) {
      setExpandedRows({});
    }
  }, [profitLossFilters?.filterKeys, tableData]);

  const isRowAllZeros = (node) => {
    return leafPaths.every((p) => {
      const result = getBalanceForPath(node, p);
      const val = typeof result === 'number' ? result : result?.value;
      return !val || Number(val) === 0;
    });
  };

  // console.log({ leafPaths });

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  };

  const renderTree = (node, level = 0) => {
    if (profitLossFilters?.filterKey === 'hide_zero' && isRowAllZeros(node)) return null;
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
      level === 0
        ? { backgroundColor: '#b2b2b2', fontWeight: 'bold' }
        : level === 1
          ? { backgroundColor: '#dcdcdc', fontWeight: 'bold' }
          : {};
    return (
      <>
        <TableRow key={node.id} hover sx={{ borderBottom: '1px solid #ccc' }}>
          {level < 2 ? (
            <>
              <TableCell
                colSpan={leafPaths.length + 1}
                sx={{
                  position: 'sticky',
                  left: 0,
                  zIndex: 5,
                  py: 1,
                  pl: level * 2 + 1,
                  whiteSpace: 'nowrap',
                  ...rowStyle,
                }}
              >
                {`${node?.account_category || ''} / ${node?.arabic_account_category || ''}`}
              </TableCell>
              {/* <TableCell
                sx={{
                  position: 'sticky',
                  left: 0,
                  zIndex: 3,
                  py: 1,
                  pl: level * 2 + 1,
                  whiteSpace: 'nowrap',
                  backgroundColor: rowStyle.backgroundColor || '#fff',
                  fontWeight: rowStyle.fontWeight || 'normal',
                  borderRight: '1px solid #ccc',
                  minWidth: 240,
                }}
              >
                {`${node?.account_category || ''} / ${node?.arabic_account_category || ''}`}
              </TableCell> */}
            </>
          ) : (
            <>
              <TableCell
                sx={{
                  // position: 'sticky',
                  // left: 0,
                  // zIndex: 4,
                  py: 0.75,
                  backgroundColor: '#ffffff',
                  pl: !node?.account_code ? `${level * 0.8}rem !important` : `${level * 1.5}rem !important`,
                  whiteSpace: 'nowrap', // ← force single line
                }}
              >
                {isDropdown && (
                  <IconButton p={0} size="small" onClick={() => toggleRow(node?.id)}>
                    {isExpanded ? <ExpandMoreIcon fontSize="small" /> : <ChevronRightIcon fontSize="small" />}
                  </IconButton>
                )}
                {/*  <Typography component="p"></Typography> */}
                {node?.account_code
                  ? `${node?.account_code || ''} - ${node?.english_name || ''}`
                  : `${node?.account_category || ''} / ${node?.arabic_account_category || ''}`}
                {!isDropdown && <ProfitLossAccountDropdown />}
              </TableCell>
              {leafPaths?.map((p, i) => {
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
                      // backgroundColor: isTotal ? '#f9f9f9' : 'transparent',
                      backgroundColor: isTotal
                        ? '#f9f9f9'
                        : i % 2 === 0
                          ? '#fcfcfc' // even column
                          : '#f2f2f2', // odd column
                      width: '120px', // ← fix column width
                      textAlign: 'right', // ← right-align numbers
                      whiteSpace: 'nowrap', // ← avoid wrapping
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
              <TableRow sx={{ borderBottom: '1px solid #ccc' }}>
                <TableCell
                  sx={{
                    // position: 'sticky',
                    // left: 0,
                    // zIndex: 4,
                    pl: `${(level + 1) * 1.5}rem`,
                    fontWeight: 'bold',
                    backgroundColor: '#f7f7f7',
                    width: '120px',
                    whiteSpace: 'nowrap',
                  }}
                >
                  Total of {node?.account_category || node?.english_name}
                </TableCell>

                {leafPaths?.map((path, i) => {
                  const result = getBalanceForPath(node, path); // could be number or object
                  const isTotal = path.endsWith('|');
                  console.log({ result });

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
                        // backgroundColor: '#f7f7f7',
                        backgroundColor: i % 2 === 0 ? '#f6f6f6' : '#eaeaea',
                        width: '120px',
                        textAlign: 'right', // ← right-align numbers
                        whiteSpace: 'nowrap',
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
    <TableContainer
      component={Paper}
      sx={{ ...profitLossTableTableStyle, overflowX: 'auto', borderRadius: '0px !important' }}
    >
      <Table
        size="small"
        aria-label="balance sheet table"
        sx={{
          width: '50%',
          margin: 'auto',
          border: '1px solid #ccc',
        }}
      >
        <TableHead>
          {headerRows?.map((row, r) => (
            <TableRow key={row?.map((c) => c.key).join('-')}>
              {r === 0 && (
                <TableCell
                  rowSpan={headerRows?.length}
                  // sx={{
                  //   position: 'sticky',
                  //   left: 0,
                  //   zIndex: 4,
                  //   background: 'red',
                  // }}
                ></TableCell>
              )}
              {row?.map((cell) => {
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
                    {cell.label}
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
