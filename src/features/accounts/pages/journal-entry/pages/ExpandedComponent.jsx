import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Box,
  Paper,
  TableContainer,
  Typography,
} from '@mui/material';
import React from 'react';
import { accountTableStyle } from 'src/features/accounts/styles';

export default function ExpandedComponent({ selectedItem }) {
  return (
    <>
      <Box p={2.5} bgcolor={'rgb(244, 246, 248)'}>
        <Typography mt={0.5} color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Draft Number :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.draft_number || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
        <Typography mt={0.5} color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Approvel Number :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.entry_number || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
        <Typography color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Created By :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.created_information?.name || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
        <Typography mt={0.5} color={'#4fb6bb'} fontSize={'0.875rem'}>
          {' '}
          Approved By :{' '}
          <Typography component={'span'} color={'#000'} fontSize={'0.875rem'}>
            {selectedItem?.approved_date || 'N/A'}
          </Typography>{' '}
        </Typography>{' '}
      </Box>
      <Box sx={{ p: '1rem', pt: '0 !important', borderRadius: '0.0625rem !important', bgcolor: 'rgb(244, 246, 248)' }}>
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
      </Box>
    </>
  );
}
