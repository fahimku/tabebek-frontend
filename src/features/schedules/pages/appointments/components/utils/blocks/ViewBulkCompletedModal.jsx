import React, { useState } from 'react';
import { TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MuiDialog from '../../../../../../../components/form/MuiDialog';
import MuiTable from '../../../../../../../components/ui/MuiTable';
import MuiIcon from 'src/components/ui/MuiIcon';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import { ViewBulkAppointment } from 'src/features/schedules/pages/bulk-appointments/config/BulkAppointmentApi';

const ViewBulkCompletedModal = ({ selectedItem }) => {
  const dispatch = useDispatch();
  const {
    singleCompletedBulk: { bulkApppoinent },
  } = useSelector((state) => state.BulkAppointmentSlice);
  //   console.log(bulkApppoinent);
  const [show, setShow] = useState(false);

  const handleViewBulk = () => {
    setShow(true);
    dispatch(ViewBulkAppointment(selectedItem?.id));
    // .unwrap()
    // .then(({ data }) => {
    //   if (data?.success) {
    //   }
    // }); 
  }; 

  return (
    <>
      <MuiIcon statusImage={<RemoveRedEyeIcon onClick={() => handleViewBulk()} />} />
      <MuiDialog close={() => setShow(false)} open={show} title={t('Bulk Services')} size="lg">
        <MuiTable headlist={titles}>
          {bulkApppoinent?.map((item, index) => (
            <TableRow key={item?.id}>
              <TableCell>{index + 1}</TableCell>
              <TableCell>{`${item?.date} & ${item?.start_time}-${item?.end_time}` || '-'}</TableCell>
              <TableCell>{item?.practitioner_name || '-'}</TableCell>
              <TableCell>{item?.status || '-'}</TableCell>
            </TableRow>
          ))}
        </MuiTable>
      </MuiDialog>
    </>
  );
};

export default ViewBulkCompletedModal;
const titles = ['No', 'Scheduled Date & Time', 'Doctor', 'Status'];
