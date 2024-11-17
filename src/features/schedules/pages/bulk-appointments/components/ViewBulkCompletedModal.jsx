import React, { useState } from 'react';
import { IconButton, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiTable from 'src/components/ui/MuiTable';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { ViewBulkAppointment } from 'src/features/schedules/pages/bulk-appointments/config/BulkAppointmentApi';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';

const ViewBulkCompletedModal = ({ selectedItem, show, setShow }) => {
  const dispatch = useDispatch();
  const {
    singleCompletedBulk: { bulkApppoinent },
  } = useSelector((state) => state.BulkAppointmentSlice);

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
      <MuiDialog close={() => setShow(false)} open={show} title={t('Bulk Services')} size="lg">
        <MuiTable headlist={titles}>
          {bulkApppoinent?.map((item, index) => (
            <TableRow key={item?.id}>
              <TableCell>{index + 1}.</TableCell>
              <TableCell>{item?.staff_information?.name || '-'}</TableCell>
              <TableCell>{item?.speciality_information?.speciality_name || '-'}</TableCell>
              <TableCell>{item?.sub_specialty_information?.name || '-'}</TableCell>
              <TableCell>{item?.date ? moment(item?.date).format('DD-MM-YYYY') : '-'}</TableCell>
              <TableCell>{fTimeString(item?.start_time) || '-'}</TableCell>
              <TableCell>{fTimeString(item?.end_time) || '-'}</TableCell>
              <TableCell>{item?.bulk_status_information?.name || '-'}</TableCell>
            </TableRow>
          ))}
        </MuiTable>
      </MuiDialog>
    </>
  );
};

export default ViewBulkCompletedModal;
const titles = [
  '#',
  'practitioner',
  'Specialty',
  'Sub Specialty',
  'Appointment Date',
  'Start Time',
  'End Time',
  'Status',
];
