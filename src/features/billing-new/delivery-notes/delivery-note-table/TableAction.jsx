import * as React from 'react';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { Box, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';

import DropDown from 'src/components/ui/DropDown';

import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';

import AttendanceCertificatePrint from './AttendanceCertificatePrint';
import { dnAttendanceCertificate } from '../config/DeliveryNoteApi';

const TableAction = ({ row }) => {
  const dispatch = useDispatch();

  const { singleServiceOrderObj, footerTotalObj, servicePkgList } = useSelector((state) => state.ServiceOrderSlice);
  const { roleHasPermissionList, userData } = useSelector((state) => state.AuthSlice);

  const isStatus = singleServiceOrderObj?.status;

  const [anchorEl, setAnchorEl] = React.useState(null);
  const [printableObj, setPrintableObj] = React.useState(null);

  const handleOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handlePrint = React.useCallback(() => {
    setPrintableObj({});
    dispatch(dnAttendanceCertificate(row.id))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintableObj(data?.data);
          console.log('data?.data', data?.data);
        }
      });
  }, [singleServiceOrderObj]);

  //  state?.status ||

  return (
    <Box display="flex">
      <InvoiceToolbar handleOpen={() => handlePrint()}>
        {printableObj && <AttendanceCertificatePrint printObj={printableObj} />}
      </InvoiceToolbar>

      <IconButton onClick={(event) => handleOpen(event)}>
        <MoreVertIcon />
      </IconButton>

      <DropDown ddlist={[]} control={anchorEl} setcontrol={setAnchorEl}>
        <MenuItem onClick={() => console.log(';hjelo')}>Attendance Certificate</MenuItem>
      </DropDown>
    </Box>
  );
};
export default TableAction;
