import { useNavigate } from 'react-router-dom';
import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import { useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { useDispatch } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import { IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import { DeleteMaterialRequest, GetSingleMaterialRequest } from '../config/MaterialRequestApi';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import PrintIcon from '@mui/icons-material/Print';
import PrintComponent from 'src/components/ui/PrintComponent';
import MaterialRequestPrint from './MaterialRequestPrint';

const TableAction = ({ selectedItem, index, fetchList }) => {
  const { userData, roleHasPermissionList } = useSelector((state) => state.AuthSlice);

  const { customers } = roleHasPermissionList;
  const [openPrint, setOpenPrint] = useState(false);
  const [printData, setPrintData] = useState(null);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteMaterialRequest(selectedItem?.id))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);
            setOpenDelete(false);
            fetchList();
          }
        });
    }
  }, [isConfirm]);

  //   const handleCustomerStatus = (statusId) => {
  //     dispatch(ChangeCustomerStatus(statusId)).then(() => {
  //       fetchList();
  //       setMenu(null);
  //     });
  //   };

  const handleEdit = () => {
    navigate(`/buying/material-request/${selectedItem?.id}`);
    setMenu(null);
  };
  const handleView = () => {
    navigate(`/buying/material-request-view/${selectedItem?.id}`);
    setMenu(null);
  };

  const handleClone = () => {
    // dispatch(handleServiceClone(selectedItem?.id));
    navigate(`/services/create`);
    setMenu(null);
  };

  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };
  const handlePrint = () => {
    setOpenPrint(true);
    dispatch(GetSingleMaterialRequest(selectedItem.id || ''))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintData(data?.data);
        }
      });
  };

  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>

      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {/* {customers?.view && (
            <MenuItem onClick={() => navigate(`/customers/view/${selectedItem?.main_id}`)}>View</MenuItem>
          )} */}

          {selectedItem.status === 'Draft' && (
            <>
              {customers?.edit && (
                <MenuItem onClick={() => handleEdit()}>
                  <ListItemIcon>
                    <EditIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>{t('edit')}</ListItemText>
                </MenuItem>
              )}
            </>
          )}

          {selectedItem.status === 'Approved' && (
            <>
              {customers?.edit && (
                <MenuItem onClick={() => handleView()}>
                  <ListItemIcon>
                    <VisibilityIcon fontSize="small" />
                  </ListItemIcon>
                  <ListItemText>{t('view')}</ListItemText>
                </MenuItem>
              )}
            </>
          )}
          {customers?.edit && (
            <MenuItem onClick={() => handlePrint()}>
              <ListItemIcon>
                <PrintIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText> Print</ListItemText>
            </MenuItem>
          )}
          {selectedItem?.status !== "Approved" && (
            <MenuItem onClick={() => handleDelete()}>
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t('delete')}</ListItemText>
            </MenuItem>
          )}
        </DropDown>
      )}
      {openPrint && printData && (
        <PrintComponent
          text={''}
          onPrintOpen={() => {
            setOpenPrint(false);
          }}
          child={<MaterialRequestPrint printerName={userData?.name || ''} invoice={printData || null} />}
        />
      )}

      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default TableAction;
