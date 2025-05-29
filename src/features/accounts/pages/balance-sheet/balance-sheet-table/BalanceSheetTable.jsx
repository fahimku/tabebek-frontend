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
    const isDeeper = level >= 2; // 3rd level or more
    const hasChildren = node?.children?.length > 0;
    const isExpandable = isDeeper;
    const isExpanded = expandedRows[node?.id];

    const parentStyle = {
      paddingLeft: `${level * 2}rem`,
      fontWeight: level === 0 ? 'bold' : '',
      backgroundColor: level === 0 ? '#f5f5f5' : 'inherit',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      '.MuiIconButton-root': {
        padding: 0,
      },
    };

    return (
      <>
        <TableRow hover sx={{ '&:hover': { backgroundColor: '#f0f0f0' } }}>
          <TableCell size="small">
            <Box sx={parentStyle}>
              {isExpandable ? (
                <IconButton onClick={() => toggleRow(node?.id)} size="small">
                  {isExpanded ? <ExpandMoreIcon /> : <ChevronRightIcon />}
                </IconButton>
              ) : (
                level >= 2 && <Box sx={{ width: 32 }} />
              )}
              {`${node?.account_category} / ${node?.arabic_account_category}`}
            </Box>
          </TableCell>
          <TableCell size="small" sx={{ fontWeight: !node?.parent_account_information?.id ? 'bold' : '' }}>
            0.00
          </TableCell>
        </TableRow>

        {/* Render next level children */}
        {node?.children?.map((child) => {
          if (!isDeeper || isExpanded) {
            return renderTree(child, level + 1);
          }
          return null;
        })}
      </>
    );
  };

  return (
    <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
      <Table size="small" aria-label="balance sheet table">
        <TableHead>
          <TableRow>
            <TableCell size="small">Account</TableCell>
            <TableCell size="small">Balance</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>{tableData?.map((node) => renderTree(node))}</TableBody>
      </Table>
    </TableContainer>
  );
};

export default BalanceSheetTable;
