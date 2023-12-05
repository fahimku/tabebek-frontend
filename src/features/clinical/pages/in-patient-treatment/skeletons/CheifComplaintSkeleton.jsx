import * as React from 'react';
import Skeleton from '@mui/material/Skeleton';
import { Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import MuiTable from 'src/components/ui/MuiTable';

export default function CheifComplaintSkeleton() {
  const tableHead = [
    <Skeleton variant="text" sx={{ fontSize: '2rem' }} />,
    <Skeleton variant="text" sx={{ fontSize: '2rem' }} />,
    <Skeleton variant="text" sx={{ fontSize: '2rem' }} />,
    <Skeleton variant="text" sx={{ fontSize: '2rem' }} />,
    <Skeleton variant="text" sx={{ fontSize: '2rem' }} />,
  ];
  return (
    <>
      <MuiTable headlist={tableHead}>
        {[1, 2, 3, 4]?.map((item) => (
          <TableRow key={item}>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
            </TableCell>
            <TableCell>
              <Skeleton variant="text" sx={{ fontSize: '2rem' }} />
            </TableCell>
          </TableRow>
        ))}
      </MuiTable>
    </>
  );
}
