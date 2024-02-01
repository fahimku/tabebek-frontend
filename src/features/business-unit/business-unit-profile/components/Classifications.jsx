import React, { useEffect, useState } from 'react';
import { Button, TextField, Grid, Typography, IconButton, MenuItem, TableContainer, Paper } from '@mui/material';
import { customInput, customTable } from '../../../comapny-profile/profile.style';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { useDispatch, useSelector } from 'react-redux';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import {
  AddClassifications,
  DeleteClassification,
  GetClassification,
  GetSubClassification,
  UpdateClassification,
} from '../config/BusinessUnitApi';
import NoData from '../../../../components/ui/NoData';
import AddSubClassificationModal from './AddSubClassificationModal';
import { useParams } from 'react-router-dom';
import MuiModal from '../../../../components/ui/MuiModal';
import { t } from 'i18next';
import MuiPagination from '../../../../components/form/MuiPagination';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';
import DropDown from 'src/components/ui/DropDown';

const Classifications = () => {
  const dispatch = useDispatch();
  const { id } = useParams();
  const { classificationsList, singleBusinessUnitData } = useSelector((state) => state.BusinessUnitProfileSlice);
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  // console.log(classificationsList);
  const { business_unit_classification } = roleHasPermissionList;

  const [classificationName, setClassificationName] = useState();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [open, setOpen] = useState(false);
  const [updateItem, setUpdateItem] = useState(null);
  const [parentId, setParentId] = useState(null);
  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [menu, setMenu] = useState(null);

  let body = {
    id: singleBusinessUnitData?.id,
    pagination: {
      start_point: page,
      limit: rowsPerPage,
    },
  };

  useEffect(() => {
    if (singleBusinessUnitData?.id) {
      dispatch(GetClassification(body));
    }
  }, [page, , rowsPerPage]);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteClassification(actionId)).then(() => {
        dispatch(GetClassification(body));
        setClassificationName('');
        setUpdateItem(null);
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleClassification = () => {
    if (updateItem !== null) {
      const addObj = {
        name: classificationName,
        parent_id: '',
        id: updateItem.id,
        business_unit_id: id || singleBusinessUnitData?.id,
      };
      dispatch(UpdateClassification(addObj)).then(() => {
        dispatch(GetClassification(body));
        setClassificationName('');
        setUpdateItem(null);
      });
    } else {
      const addObj = {
        name: classificationName,
        parent_id: '',
        business_unit_id: id || singleBusinessUnitData?.id,
      };
      dispatch(AddClassifications(addObj)).then(() => {
        dispatch(GetClassification(body));
        setClassificationName('');
        setUpdateItem(null);
      });
    }
  };

  return (
    <>
      <PermissionsGate access={business_unit_classification?.edit || business_unit_classification?.add}>
        <Grid container spacing={2} marginBottom={4} marginTop>
          <Grid item xs={12} md={4}>
            <TextField
              fullWidth
              focused
              placeholder="Classification Name"
              sx={customInput}
              label={t('Classification')}
              variant="outlined"
              size="small"
              value={classificationName}
              onChange={(e) => setClassificationName(e.target.value)}
            />
          </Grid>
          <Grid item xs={12} md={4}>
            <Button
              variant="contained"
              sx={{
                fontSize: '12px',
                marginRight: { xs: '0', md: '1rem' },
                marginBottom: { xs: '1rem', md: '0' },
                height: '40px',
                width: { xs: '100%', md: '8rem' },
              }}
              onClick={handleClassification}
            >
              {updateItem ? t('update') : t('save')}
            </Button>
            <Button
              variant="outlined"
              sx={{
                fontSize: '12px',
                height: '40px',
                width: { xs: '100%', md: '8rem' },
                // backgroundColor: '#FF706F',
              }}
              endIcon={<FlipCameraAndroidIcon />}
              onClick={() => {
                setClassificationName('');
                setUpdateItem(null);
              }}
            >
              {t('reset')}
            </Button>
          </Grid>
        </Grid>
      </PermissionsGate>
      {classificationsList?.total_rows !== 0 ? (
        <>
          <TableContainer sx={customTable} component={Paper}>
            <Table aria-label="simple table">
              <TableHead>
                <TableRow>
                  <TableCell>{t('classification')}</TableCell>
                  <TableCell>{t('sub_classification')}</TableCell>
                  <TableCell align="center">{t('action')}</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {classificationsList?.data?.map((item) => (
                  <TableRow hover key={item?.id}>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.sub_classification}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={(event) => {
                          setUpdateItem(item);
                          setMenu(event.currentTarget);
                        }}
                      >
                        <MoreVertIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <MuiPagination
            page={page}
            rowsPerPage={rowsPerPage}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            label={t('classifications_per_page')}
            count={classificationsList?.total_rows}
          />
        </>
      ) : (
        <NoData value={t('classification')} />
      )}
      {open && <AddSubClassificationModal open={open} close={() => setOpen(false)} parent_id={parentId} />}
      {openDelete && (
        <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center" fontSize={18}>
            {t('delete_confirmation_msg')}
          </Typography>
        </MuiModal>
      )}

      {menu && (
        <DropDown ddlist={[]} ddWidth="11rem" control={menu} setcontrol={setMenu}>
          {business_unit_classification?.add && (
            <MenuItem
              onClick={() => {
                setMenu(null);
                setClassificationName(updateItem?.name);
              }}
            >
              Edit
            </MenuItem>
          )}
          {business_unit_classification?.add && (
            <MenuItem
              onClick={() => {
                setMenu(null);
                dispatch(
                  GetSubClassification({
                    id: updateItem?.id,
                    pagination: {
                      start_point: page,
                      limit: rowsPerPage,
                    },
                  })
                );
                setOpen(true);
                setParentId(updateItem?.id);
              }}
            >
              Add Sub Classification
            </MenuItem>
          )}
          {business_unit_classification?.add && (
            <MenuItem
              onClick={() => {
                setMenu(null);
                setActionId(updateItem?.id);
                setOpenDelete(true);
              }}
            >
              Delete
            </MenuItem>
          )}
        </DropDown>
      )}
    </>
  );
};

export default Classifications;

// const handleChangePage = (event, newPage) => {
//   setPage(newPage);
//   const body = {
//     id: id || singleBusinessUnitData?.id,
//     pagination: {
//       start_point: newPage,
//       limit: rowsPerPage,
//     },
//   };
//   dispatch(GetClassification(body));
// };

// const handleChangeRowsPerPage = (event) => {
//   setRowsPerPage(parseInt(event.target.value));
//   setPage(0);
//   const body = {
//     id: id || singleBusinessUnitData?.id,
//     pagination: {
//       start_point: page,
//       limit: parseInt(event.target.value),
//     },
//   };
//   dispatch(GetClassification(body));
// };
