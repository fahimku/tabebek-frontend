import React from 'react';
import { Paper, Table, TableCell, TableHead, TableRow } from '@material-ui/core';
import { TableBody, TableContainer } from '@mui/material';
import { t } from 'i18next';
import { TableWrapper } from '../../../services/shared/sharedStyle';

const MuiTable = (props) => {
  const { children, headlist, height, id } = props;
  return (
    <TableWrapper component={Paper} sx={{ width: '100%', overflow: 'hidden' }}>
      <TableContainer sx={{ maxHeight: height }}>
        <Table stickyHeader aria-label="simple table">
          <TableHead>
            <TableRow>
              {headlist?.map((item, index) =>
                typeof item === 'string' ? (
                  <TableCell
                    key={index}
                    align={item.toLowerCase() === 'action' ? 'center' : ''}
                    width={item.toLowerCase() === 'action' ? 170 : ''}
                    // sx={{
                    //   "& .MuiTableCell-root": {
                    //   },
                    // }}
                  >
                    {t(item)}
                  </TableCell>
                ) : (
                  <TableCell key={index}>{item}</TableCell>
                )
              )}
            </TableRow>
          </TableHead>
          <TableBody id={id}>{children}</TableBody>
        </Table>
      </TableContainer>
    </TableWrapper>
  );
};

export default MuiTable;
