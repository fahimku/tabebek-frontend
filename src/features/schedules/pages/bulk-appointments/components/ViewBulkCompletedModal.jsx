import React, { useState } from 'react';
import { IconButton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTable from 'src/components/ui/MuiTable';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { ViewBulkAppointment } from 'src/features/schedules/pages/bulk-appointments/config/BulkAppointmentApi';

const ViewBulkCompletedModal = ({ selectedItem, show, setShow }) => {
  const dispatch = useDispatch();
  const {
    singleCompletedBulk: { bulkApppoinent },
  } = useSelector((state) => state.BulkAppointmentSlice);
  //   console.log(bulkApppoinent);

  // const handleViewBulk = () => {
  //   setShow(true);
  //   dispatch(ViewBulkAppointment(selectedItem?.id));
  //   // .unwrap()
  //   // .then(({ data }) => {
  //   //   if (data?.success) {
  //   //   }
  //   // });
  // };

  return (
    <>
      <IconButton
        onClick={() => handleViewBulk()}
        sx={{
          ':hover': {
            color: (t) => t.palette.primary.main,
          },
        }}
      >
        <RemoveRedEyeIcon />
      </IconButton>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Bulk Services ')} size="lg">
        <MuiTable headlist={titles}>
          {bulkApppoinent?.map((item, index) => (
            <TableRow key={item?.id}>
              <TableCell>{index + 1}.</TableCell>
              <TableCell>{item?.practitioner_name || '-'}</TableCell>
              <TableCell>{item?.practitioner_name || '-'}</TableCell>
              <TableCell>{item?.practitioner_name || '-'}</TableCell>
              <TableCell>{item?.date || '-'}</TableCell>
              <TableCell>{item?.start_time?.slice(0, 5) || '-'}</TableCell>
              <TableCell>{item?.end_time?.slice(0, 5) || '-'}</TableCell>
              <TableCell>{item?.status || '-'}</TableCell>
            </TableRow>
          ))}
        </MuiTable>
      </MuiDialog>
    </>
  );
};

export default ViewBulkCompletedModal;
const titles = ['Sr#', 'practitioner', 'Appointment Date', 'Start Time', 'End Time', 'Status'];
