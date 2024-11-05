import { Skeleton, TableCell, TableRow } from '@mui/material';
import React from 'react';
import MuiTable from 'src/components/ui/MuiTable';

const PerformaSkeleton = () => {
  return (
    <>
      <MuiTable headlist={['', '', '', '', '', '', '', '', '', '']}>
        {[1, 2, 3]?.map((item) => (
          <TableRow key={item}>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} /> 
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '1.5rem' }} />
            </TableCell>
          </TableRow>
        ))}
      </MuiTable>
    </>
  );
};

export default PerformaSkeleton;
