import { Grid, Table, TableContainer, TableCell, TableHead, TableRow, Paper, TextField, Box } from '@mui/material';
import React, { useState, useEffect } from 'react';
import { customTable, customInput } from '../../../comapny-profile/profile.style';
import { useDispatch, useSelector } from 'react-redux';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { AddRole, GetSingleRole, RolePermissions, UpdateRole } from '../config/RolesApi';
import PermissionsTable from './PermissionsTable';
import { useNavigate, useParams } from 'react-router-dom';
import { handlePermissions } from '../config/RolesSlice';
import MuiCheckBox from '../../../../components/form/MuiCheckBox';
import { toast } from 'react-toastify';
import { boxWrapper, HeadTitle, TitleWrapper } from '../../../../services/shared/sharedStyle';
import { t } from 'i18next';
import GoBack from '../../../../components/ui/GoBack';
import MuiSubmitBtn from '../../../../components/form/MuiSubmitBtn';

const AddNewRole = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const navigate = useNavigate();
  const { permissionsList } = useSelector((state) => state.RolesSlice);

  const [roleName, setRoleName] = useState('');
  const [perRead, setPerRead] = useState(false);
  const [perWrite, setPerWrite] = useState(false);
  const [perDelete, setPerDelete] = useState(false);
  const [perApprove, setPerApprove] = useState(false);

  useEffect(() => {
    if (id) {
      dispatch(GetSingleRole(id)).then(
        ({
          payload: {
            data: { data },
          },
        }) => {
          setRoleName(data.role);
        }
      );
    } else {
      dispatch(RolePermissions());
    }
  }, []);
  // console.log(permissionsList);

  const handleAddNewRole = () => {
    var arr = [];
    permissionsList?.map((item) => {
      if (item?.approve || item?.read || item?.write || item?.delete) {
        arr.push(item);
      }
      item?.subList?.map((subItem) => {
        if (subItem?.approve || subItem?.read || subItem?.write || subItem?.delete) {
          arr.push(subItem);
        }
      });
    });
    if (arr?.length !== 0) {
      if (id) {
        dispatch(
          UpdateRole({
            id,
            obj: {
              role: roleName,
              permission: permissionsList,
            },
          })
        ).then(() => {
          navigate('/users/roles');
        });
      } else {
        dispatch(
          AddRole({
            role: roleName,
            permission: permissionsList,
          })
        ).then(() => {
          navigate('/users/roles');
        });
      }
    } else {
      toast.warn('please select atleast one permission.');
    }
  };

  const handleAllPermissions = (value, name) => {
    const newState = permissionsList.map((obj) => {
      const newValue = obj?.subList.map((subItem) => {
        return {
          ...subItem,
          [name]: value,
        };
      });
      return {
        ...obj,
        [name]: value,
        subList: newValue,
      };
    });
    dispatch(handlePermissions(newState));
  };

  return (
    <>
      <Grid container spacing={2} marginBottom={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>
              <GoBack to="/users/roles" />
              {t(id ? 'Update Role' : 'Add New Role')}
            </HeadTitle>
          </TitleWrapper>
        </Grid>
      </Grid>

      <Box sx={boxWrapper}>
        <Grid container spacing={2}>
          <Grid item xs={12} lg={4}>
            <TextField
              fullWidth
              focused
              sx={customInput}
              label="Role Name"
              variant="outlined"
              size="small"
              name="date_format"
              value={roleName}
              onChange={(e) => setRoleName(e.target.value)}
            />
          </Grid>
          <Grid item xs={12}>
            <TableContainer sx={customTable} component={Paper}>
              <Table aria-label="simple table">
                <TableHead>
                  <TableRow>
                    <TableCell>Module Name</TableCell>
                    <TableCell>
                      <MuiCheckBox
                        label="View"
                        value={perRead}
                        changehandler={(value) => {
                          setPerRead(value);
                          handleAllPermissions(value, 'read');
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <MuiCheckBox
                        label="Add"
                        value={perWrite}
                        changehandler={(value) => {
                          setPerWrite(value);
                          handleAllPermissions(value, 'write');
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <MuiCheckBox
                        label="Delete"
                        value={perDelete}
                        changehandler={(value) => {
                          setPerDelete(value);
                          handleAllPermissions(value, 'delete');
                        }}
                      />
                    </TableCell>
                    <TableCell>
                      <MuiCheckBox
                        label="Update"
                        value={perApprove}
                        changehandler={(value) => {
                          setPerApprove(value);
                          handleAllPermissions(value, 'approve');
                        }}
                      />
                    </TableCell>
                  </TableRow>
                </TableHead>
                <PermissionsTable />
              </Table>
            </TableContainer>
          </Grid>
          <Grid item xs={12} align="right">
            {/* <MuiSubmitBtn text={t('Reset')} endIcon={<FlipCameraAndroidIcon />} onClick={() => setRoleName('')} /> */}
            <MuiSubmitBtn variant="contained" text={t(id ? 'Update' : 'SAVE')} onClick={() => handleAddNewRole()} />
          </Grid>
        </Grid>
      </Box>
    </>
  );
};

export default AddNewRole;
