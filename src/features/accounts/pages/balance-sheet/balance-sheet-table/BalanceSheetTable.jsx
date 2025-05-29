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
import { useState } from 'react';
import { balanceSheetTableStyle } from '../styles';

const BalanceSheetTable = ({ tableData }) => {
  const [expandedRows, setExpandedRows] = useState({});

  const toggleRow = (rowId) => {
    setExpandedRows((prev) => ({
      ...prev,
      [rowId]: !prev[rowId],
    }));
  };

  const renderTree = (node, level = 0) => {
    const isExpanded = expandedRows[node?.id];
    const isDropdown = node?.accounts?.length > 0 || node?.accounts?.length > 0;
    var accDebit = 0;
    var accCredit = 0;
    var accBalance = 0;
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
                  //   fontWeight: node?.account_code ? '400' : '500',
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
              <TableCell sx={{ py: 0.75 }}>00.00</TableCell>
            </>
          )}
        </TableRow>

        {/* Render children */}
        {node?.accounts?.length > 0
          ? (level < 2 || isExpanded) && node.accounts?.map((child) => renderTree(child, level + 1))
          : (level < 2 || isExpanded) && node.children?.map((child) => renderTree(child, level + 1))}
      </>
    );
  };

  return (
    <TableContainer component={Paper} sx={{ ...balanceSheetTableStyle, overflowX: 'auto' }}>
      <Table size="small" aria-label="balance sheet table">
        <TableHead>
          <TableRow>
            <TableCell size="small"></TableCell>
            <TableCell size="small">Balance</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
      </Table>
    </TableContainer>
  );
};

export default BalanceSheetTable;
