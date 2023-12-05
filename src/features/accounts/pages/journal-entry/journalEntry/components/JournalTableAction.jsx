import React from 'react';
import { IconButton, MenuItem, Typography } from '@mui/material';
import DropDown from 'src/components/ui/DropDown';
import { useState } from 'react';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import { useNavigate } from 'react-router-dom';
import DeleteModal from './DeleteModal';
import { DeleteEmployee } from '../../../dimentions/config/DimentionsApi';
import { handleEmployee } from '../../../dimentions/config/DimentionsSlice';

const JournalTableAction = ({ row, setShow, setMode, setActionID, fetchList }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [item, setItem] = useState({});
  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteEmployee(item.id)).then(() => {
        dispatch(
          handleEmployee({
            check: 'delete',
            item: item,
          })
        );
      });
      setIsConfirm(false);
      setOpenDelete(false);
      setActionID({});
    }
  }, [isConfirm]);

  const handleEdit = (row) => {
    setMode('Edit');
    setShow(true);
    setActionID(row);
  };

  const handleDelete = (row) => {
    setItem(row);
    setOpenDelete(true);
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreIcon color="primary" />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row && row.entry_status === 'Draft' ? (
            <MenuItem
              onClick={() => {
                navigate(`journal-edit/${row?.id}`);
                setMenu(null);
              }}
            >
              <EditOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" /> Edit
            </MenuItem>
          ) : null}
          {row && row.entry_status === 'Draft' ? (
            <MenuItem
              onClick={() => {
                handleDelete(row);
                setMenu(null);
              }}
            >
              <DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '5px' }} size="sm" /> Delete
            </MenuItem>
          ) : null}
        </DropDown>
      )}
      {openDelete && ( 
        <DeleteModal fetchList={fetchList} setShow={setOpenDelete} show={openDelete} row={row} />
      )}
    </>
  );
};

export default JournalTableAction;
