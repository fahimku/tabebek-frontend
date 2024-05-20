import { IconButton, MenuItem } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import React from 'react';
import DropDown from 'src/components/ui/DropDown';
import ImportModal from 'src/components/ui/ImportModal';
import { useDispatch } from 'react-redux';
import { ExportFile } from 'src/services/shared/SharedApi';
import { useSelector } from 'react-redux';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import BreakTimeModalNew from 'src/features/break-time-modal/BreakTimeModal';

const ApptMoreDropDown = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const isApptImport = roleHasPermissionList?.appointment_import;
  const isApptExport = roleHasPermissionList?.appointment_export;

  const [show, setShow] = useState(null);
  const [openBreak, setOpenBreak] = useState(false);
  const [importShow, setImportShow] = useState(false);
  const [isBreak, setBreak] = useState(false);

  return (
    <>
      <IconButton onClick={(e) => setShow(e.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {/* appt more dropdown */}
      <DropDown ddlist={[]} ddWidth="13rem" control={show} setcontrol={setShow}>
        {isApptImport?.add && (
          <MenuItem disabled onClick={() => setImportShow(true)}>
            Import
          </MenuItem>
        )}
        {isApptExport?.view && <MenuItem onClick={() => dispatch(ExportFile('appointment'))}>Export</MenuItem>}
        <MenuItem onClick={() => navigate('/appointment-classes')}>Classes</MenuItem>
        <MenuItem onClick={() => navigate('/bulk-appointment')}>Bulk Appointments</MenuItem>
        <MenuItem
          onClick={() => {
            setBreak(true);
            setShow(null);
          }}
        >
          Break Time
        </MenuItem>
        <MenuItem onClick={() => navigate('/waiting-appointments')}>Waiting List</MenuItem>
        <MenuItem onClick={() => navigate('/appointment-referrals')}>Referrals</MenuItem>
        {/* <MenuItem onClick={() => navigate('/new-appointment')}>Lite Calendar</MenuItem> */}
      </DropDown>
      {isBreak && <BreakTimeModalNew open={isBreak} close={() => setBreak(false)} />}
    </>
  );
};

export default ApptMoreDropDown;
