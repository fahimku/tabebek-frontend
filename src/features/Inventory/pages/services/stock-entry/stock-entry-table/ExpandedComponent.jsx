import { Box, Typography, Grid } from '@mui/material';
import React from 'react';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { CollapseStyle, StyledDataTable } from 'src/services/shared/sharedStyle';

const InnerTable = ({ tableData }) => {
  const tableColums = [
    {
      name: 'Account Information',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.account_information?.account_code} - ${row?.account_information?.english_name}` || '-',
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.debit.toLocaleString('en-US', {
          style: 'decimal',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }) || 0,
    },
    {
      name: 'Credit',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.credit.toLocaleString('en-US', {
          style: 'decimal',
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }) || 0,
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.description || "-",
    },
    {
      name: 'Cost Center',
      sortable: false,
      omit: false,
      selector: (row) => row?.cost_center_information?.cost_center_name,
    },
  ];
  return (
    <StyledDataTable
      columns={tableColums}
      data={tableData}
      direction="auto"
      responsive
      subHeaderAlign="right"
      subHeaderWrap
      fixedHeader
      highlightOnHover
      striped
      pointerOnHover
      dense
      customStyles={customStyles}
    />
  );
};

const StockInnerTable = ({ tableData }) => {
  const tableColums = [
    {
      name: 'Target Warehouse',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.target_warehouse_information?.code} - ${row?.target_warehouse_information?.name}` || '-',
    },
    {
      name: 'Item Code',
      sortable: false,
      omit: false,
      selector: (row) => `${row?.reference_section_information?.product_code} - ${row?.reference_section_information?.product_name}` || '-',
    },
    {
      name: 'Description',
      sortable: false,
      omit: false,
      selector: (row) => row?.description || 0,
    },
    {
      name: 'Unit Of Measurement',
      sortable: false,
      omit: false,
      selector: (row) => row?.unit_of_measure_infromation?.representation,
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.stock_quantity,
    },
    {
      name: 'Basic Rate (as per Stock UO)',
      sortable: false,
      omit: false,
      selector: (row) => row?.incoming_rate,
    },
  ];
  return (
    <StyledDataTable
      columns={tableColums}
      data={tableData}
      direction="auto"
      responsive
      subHeaderAlign="right"
      subHeaderWrap
      fixedHeader
      highlightOnHover
      striped
      pointerOnHover
      dense
      customStyles={customStyles}
    />
  );
};


export default function ExpandedComponent({ selectedItem }) {  
  return (
    <>
      <Grid
        container
        sx={{
          padding: '1rem',
          backgroundColor: 'rgb(244, 246, 248)',
        }}
      >
        <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Draft No.:</Typography>
            <Typography className="content">{selectedItem?.draft_number || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Approval No.:</Typography>
            <Typography className="content">{selectedItem?.entry_number || '-'}</Typography>
          </CollapseStyle>
        </Grid>
        <Grid item xs={12} md={6} xl={3}>
          <CollapseStyle>
            <Typography className="title">Created By:</Typography>
            <Typography className="content">{selectedItem?.created_information?.name || '-'}</Typography>
          </CollapseStyle>
          <CollapseStyle>
            <Typography className="title">Approved By:</Typography>
            <Typography className="content">{selectedItem?.approved_date || '-'}</Typography>
          </CollapseStyle>
        </Grid>
        <Grid item xs={12}>
          <Typography 
            sx={{
              fontSize: "13px",
              fontWeight: "bold",
              marginTop: "1rem",
              marginBottom:"0.5rem"
            }}
          >
            General Ledger
          </Typography>
          <Box
            sx={{
              // margin: '1rem 0',
              marginBottom: "1rem",
              border: (t) => `1px solid ${t.palette.grey[300]}`,
              borderRadius: '10px',
            }}
          >
            
            <InnerTable tableData={selectedItem?.general_ledger && selectedItem?.general_ledger?.ledger} />
          </Box>
        </Grid>
        <Grid item xs={12}>
          <Typography 
            sx={{
              fontSize: "13px",
              fontWeight: "bold",
              marginTop: "1rem",
              marginBottom:"0.5rem"
            }}
          >
            Stock Ledger
          </Typography>
          <Box
            sx={{
              // margin: '1rem 0',
              marginBottom: "1rem",
              border: (t) => `1px solid ${t.palette.grey[300]}`,
              borderRadius: '10px',
            }}
          >
            
            <StockInnerTable tableData={selectedItem?.stock_ledger && selectedItem?.stock_ledger?.ledger} />
          </Box>
        </Grid>
      </Grid>

      {/* <Box sx={{ p: '1rem', pt: '0 !important', borderRadius: '0.0625rem !important', bgcolor: 'rgb(244, 246, 248)' }}>
        <Paper
          sx={accountTableStyle}
          style={{ border: '1px solid rgba(0, 0, 0, 0.12)', borderRadius: '0.0625rem !important' }}
        >
          <TableContainer size="small">
            <Table stickyHeader aria-label="sticky table">
              <TableHead>
                <TableRow>
                  <TableCell>Account Information</TableCell>
                  <TableCell>Debit</TableCell>
                  <TableCell>Credit</TableCell>
                  <TableCell>Description</TableCell>
                </TableRow>
              </TableHead>

              <TableBody>
                {selectedItem?.items &&
                  selectedItem?.items.length > 0 &&
                  selectedItem?.items.map((val, i) => (
                    <TableRow hover key={i}>
                      <TableCell>
                        {val?.account_information?.account_code + ' - ' + val?.account_information?.english_name || ''}
                      </TableCell>
                      <TableCell>
                        {val?.debit.toLocaleString('en-US', {
                          style: 'decimal',
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }) || 0}
                      </TableCell>
                      <TableCell>
                        {val?.credit.toLocaleString('en-US', {
                          style: 'decimal',
                          minimumFractionDigits: 2,
                          maximumFractionDigits: 2,
                        }) || 0}
                      </TableCell>
                      <TableCell>{val?.description || '-'}</TableCell>
                    </TableRow>
                  ))}
              </TableBody>
            </Table>
          </TableContainer>
        </Paper>
      </Box> */}
    </>
  );
}
