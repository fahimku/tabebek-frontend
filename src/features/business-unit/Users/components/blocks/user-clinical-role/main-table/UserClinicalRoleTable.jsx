import React, { useState, useEffect, useRef } from 'react';
import { Typography, Box, TableRow, TableCell, IconButton, MenuItem } from '@mui/material';
import { useDispatch, useSelector } from 'react-redux';
import {
  DeleteUserClinicalRole,
  GetSingleClinicalRole,
  GetUserClinicalRole,
} from 'src/features/business-unit/Users/config/UsersApi';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import MuiCheckBox from 'src/components/form/MuiCheckBox';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import MuiTable from 'src/components/ui/MuiTable';
import MuiPagination from 'src/components/form/MuiPagination';
import NoData from 'src/components/ui/NoData';
import { useParams } from 'react-router-dom';
import { SetRoleShowForm } from 'src/features/business-unit/Users/config/UsersSlice';
import DropDown from 'src/components/ui/DropDown';

const UserClinicalRoleTable = () => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef();
  const { id } = useParams();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { userClinicalRoleList, singleUserData } = useSelector((state) => state.UsersSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [menu, setMenu] = useState(null);

  const body = {
    id: singleUserData?.id || id,
    pagination: {
      start_point: page1,
      limit: rowsPerPage1,
    },
  };

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    dispatch(GetUserClinicalRole(body));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteUserClinicalRole(actionId)).then(() => {
        // dispatch(GetUserClinicalRole(body));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleUpdateClinicView = (selectedId) => {
    dispatch(GetSingleClinicalRole(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(SetRoleShowForm(true));
        }
      });
  };

  return (
    <>
      <Box marginTop={2}>
        {userClinicalRoleList?.total_rows !== 0 ? (
          <>
            <MuiTable headlist={clinicalTitles}>
              {userClinicalRoleList?.data?.map((item) => (
                <TableRow hover key={item?.id}>
                  <TableCell>
                    <MuiCheckBox value={item?.default_status} />
                  </TableCell>
                  <TableCell
                    className="styledLink"
                    sx={{ fontWeight: 'bolder' }}
                    onClick={() => handleUpdateClinicView(item?.id)}
                  >
                    {item?.business_unit_name}
                  </TableCell>
                  <TableCell>{item?.speciality_name}</TableCell>
                  <TableCell>{item?.sub_specialities}</TableCell>
                  <TableCell>{item?.permission}</TableCell>
                  <TableCell>{item?.room}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      onClick={(event) => {
                        setActionId(item?.id);
                        setMenu(event.currentTarget);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
            <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t('roles_per_page')}
              count={userClinicalRoleList?.total_rows}
            />
          </>
        ) : (
          <NoData value={t('roles')} />
        )}
      </Box>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {roleHasPermissionList?.user_clinical_role?.edit && (
            <MenuItem onClick={() => handleUpdateClinicView(actionId)}>Edit</MenuItem>
          )}
          {roleHasPermissionList?.users?.delete && <MenuItem onClick={() => setOpenDelete(true)}>Delete</MenuItem>}
        </DropDown>
      )}
      {openDelete && (
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}
    </>
  );
};

export default UserClinicalRoleTable;
const clinicalTitles = [
  'default_login',
  'business_unit',
  'speciality',
  'sub_speciality',
  'permissions',
  'room',
  'action',
];
