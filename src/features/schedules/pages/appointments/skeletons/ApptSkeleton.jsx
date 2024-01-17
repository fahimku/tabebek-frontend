import { Paper, Skeleton, Table, TableBody, TableCell, TableHead, TableRow } from '@mui/material';
import React from 'react';
import { AppointmentCalendarWrapper } from 'src/features/schedules/styles';

const ApptSkeleton = () => {
  const arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  const arr2 = [1, 2, 3, 4, 5];
  return (
    <>
      <AppointmentCalendarWrapper component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              {arr2?.map((i) => (
                <TableCell>
                  <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {arr1?.map((item) => (
              <TableRow key={item}>
                {arr2?.map((i) => (
                  <TableCell>
                    <Skeleton variant="text" sx={{ fontSize: '2.5rem' }} />
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </AppointmentCalendarWrapper>
    </>
  );
};

export default ApptSkeleton;
