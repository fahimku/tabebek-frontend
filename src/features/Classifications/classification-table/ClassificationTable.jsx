import React, { useState, useCallback } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Box,
  Typography,
  TextField,
} from '@mui/material';
import { useSelector } from 'react-redux';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import { accountTableStyle } from 'src/features/accounts/styles';
import Action from './Action';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import i18next from 'i18next';

const ClassificationTable = ({
  show,
  setShow,
  mode,
  setMode,
  loading,
  setLoading,
  isShowFilter,
  searchTerm,
  setSearchTerm,
}) => {
  const { classificationsList } = useSelector((s) => s.ClassificationSlice);

  const filteredList = classificationsList.filter(
    (item) =>
      item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (item.sub_classification &&
        item.sub_classification.some((sub) => sub.name.toLowerCase().includes(searchTerm.toLowerCase())))
  );

  const tableColumns = [
    {
      name: 'Name',
      sortable: false,
      minWidth: '30%',
      cell: (row) => row[i18next.dir() === 'ltr' ? 'name' : 'other_name'],
    },
    {
      name: 'Action',
      cell: (row, index) => (
        <Action index={index} data={row} {...{ show, setShow, mode, setMode, loading, setLoading }} />
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(
    ({ data }) => (
      <>
        {data?.sub_classification && data?.sub_classification.length > 0 ? (
          <Box sx={{ p: 2 }}>
            <Paper sx={accountTableStyle}>
              <TableContainer size="small">
                <Table stickyHeader aria-label="sticky table">
                  <TableHead>
                    <TableRow>
                      <TableCell>Sub Classification</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {data?.sub_classification &&
                      data?.sub_classification.length > 0 &&
                      data?.sub_classification.map((v) => (
                        <TableRow hover>
                          <TableCell>{v.name}</TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>
          </Box>
        ) : (
          <Box sx={{ p: 4, width: '100%', display: 'flex', justifyContent: 'center' }}>
            <Typography sx={{ textAlign: 'center' }} textAlign={'center'} variant="p">
              No Records to Display
            </Typography>
          </Box>
        )}
      </>
    ),
    []
  );

  return (
    <>
      <Box sx={{ mb: 2 }} display={isShowFilter ? 'block' : 'none'}>
        <TextField
          sx={{ width: { sm: '80%', md: '50%', xs: '100%' } }}
          label="Search Classifications"
          fullWidth
          InputLabelProps={{ shrink: true }}
          variant="outlined"
          size="small"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </Box>
      <StyledDataTable
        title=""
        paginationComponent={CustomTablePagination}
        pagination
        columns={tableColumns}
        data={filteredList}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
      />
    </>
  );
};

export default ClassificationTable;
