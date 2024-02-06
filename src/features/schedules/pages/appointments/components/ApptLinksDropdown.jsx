import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import React from 'react';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import OnlineAptRequest from '../../temporary-appointments/components/OnlineAptRequest';
// import SearchAppointmentModal from './utils/blocks/SearchAppointmentModal';
import ImportModal from 'src/components/ui/ImportModal';
import { useDispatch } from 'react-redux';
import { ExportFile } from 'src/services/shared/SharedApi';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import BreakTimeModal from './utils/blocks/break-time-modal/BreakTimeModal';

const ApptLinksDropdown = ({ setIsTempPatient, setTempAptData }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { appointment_import, appointment_export } = roleHasPermissionList;

  const [show, setShow] = useState(null);
  const [openBreak, setOpenBreak] = useState(false);
  const [importShow, setImportShow] = useState(false);

  return (
    <>
      <IconButton onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* three dot dropdown */}
      <DropDown ddlist={[]} control={show} setcontrol={setShow}>
        {appointment_import?.add && <MenuItem onClick={() => setImportShow(true)}>Import</MenuItem>}
        {appointment_export?.view && <MenuItem onClick={() => dispatch(ExportFile('appointment'))}>Export</MenuItem>}
        <MenuItem onClick={() => navigate('/appointment-classes')}>Classes</MenuItem>
        <MenuItem onClick={() => navigate('/bulk-appointment')}>Bulk Appointments</MenuItem>
        {/* online appointment request */}
        {/* <OnlineAptRequest setIsTempPatient={setIsTempPatient} setTempAptData={setTempAptData} /> */}
        {/* <SearchAppointmentModal close={() => setShow(null)} /> */}
        <MenuItem
          onClick={() => {
            setOpenBreak(true);
            setShow(null);
          }}
        >
          Break Time
        </MenuItem>
        <MenuItem onClick={() => navigate('/appointment-referrals')}>Referrals</MenuItem>
      </DropDown>
      {importShow && (
        <ImportModal open={importShow} close={() => setImportShow(false)} name="appointments" type="appointment" />
      )}
      {openBreak && <BreakTimeModal open={openBreak} close={() => setOpenBreak(false)} />}
    </>
  );
};

export default React.memo(ApptLinksDropdown);
