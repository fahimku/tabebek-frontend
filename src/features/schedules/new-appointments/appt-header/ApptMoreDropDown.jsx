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
import { t } from 'i18next';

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
            {t('import')}
          </MenuItem>
        )}
        {isApptExport?.view && <MenuItem onClick={() => dispatch(ExportFile('appointment'))}>{t('export')}</MenuItem>}
        <MenuItem onClick={() => navigate('/appointment-classes')}>{t('classes')}</MenuItem>
        <MenuItem onClick={() => navigate('/bulk-appointment')}>{t('bulk_appts')}</MenuItem>
        <MenuItem
          onClick={() => {
            setBreak(true);
            setShow(null);
          }}
        >
          {t('break_time')}
        </MenuItem>
        <MenuItem onClick={() => navigate('/waiting-appointments')}>{t('waiting_list')}</MenuItem>
        <MenuItem onClick={() => navigate('/appointment-referrals')}>{t('referrals')}</MenuItem>
        {/* <MenuItem onClick={() => navigate('/new-appointment')}>Lite Calendar</MenuItem> */}
      </DropDown>
      {isBreak && <BreakTimeModalNew open={isBreak} close={() => setBreak(false)} />}
    </>
  );
};

export default ApptMoreDropDown;
