import React, { useEffect, useState } from 'react';
import { Button, TextField, Grid, Typography } from '@mui/material';
import { customInput, customTable, iconStyle, tableCellIcons } from '../../../comapny-profile/profile.style';
import DeleteIcon from '@mui/icons-material/Delete';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import FlipCameraAndroidIcon from '@mui/icons-material/FlipCameraAndroid';
import { useDispatch, useSelector } from 'react-redux';
import {
  AddClassifications,
  DeleteClassification,
  GetClassification,
  GetSubClassification,
  UpdateClassification,
} from '../config/BusinessUnitApi';
import NoData from '../../../../components/ui/NoData';
import AddSubClassificationModal from './AddSubClassificationModal';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { useParams } from 'react-router-dom';
import MuiModal from '../../../../components/ui/MuiModal';
import { t } from 'i18next';
import MuiPagination from '../../../../components/form/MuiPagination';
import { HeadTitle, TableWrapper, TitleWrapper } from '../../../../services/shared/sharedStyle';
import PermissionsGate from '../../../../routes/permissions/PermissionsGate';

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
  }, []);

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

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
    const body = {
      id: id || singleBusinessUnitData?.id,
      pagination: {
        start_point: newPage,
        limit: rowsPerPage,
      },
    };
    dispatch(GetClassification(body));
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value));
    setPage(0);
    const body = {
      id: id || singleBusinessUnitData?.id,
      pagination: {
        start_point: page,
        limit: parseInt(event.target.value),
      },
    };
    dispatch(GetClassification(body));
  };

  return (
    <>
      <PermissionsGate access={business_unit_classification?.edit || business_unit_classification?.add}>
        <Grid container spacing={2} marginBottom={1} marginTop>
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
              variant="contained"
              sx={{
                fontSize: '12px',
                height: '40px',
                width: { xs: '100%', md: '8rem' },
                backgroundColor: '#FF706F',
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
          <TableWrapper>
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
                      {business_unit_classification?.add && (
                        <AddBoxIcon
                          sx={iconStyle}
                          onClick={() => {
                            dispatch(
                              GetSubClassification({
                                id: item?.id,
                                pagination: {
                                  start_point: page,
                                  limit: rowsPerPage,
                                },
                              })
                            );
                            setOpen(true);
                            setParentId(item?.id);
                          }}
                        />
                      )}
                      {business_unit_classification?.edit && (
                        <BorderColorIcon
                          sx={iconStyle}
                          onClick={() => {
                            setUpdateItem(item);
                            setClassificationName(item?.name);
                          }}
                        />
                      )}
                      {business_unit_classification?.delete && (
                        <DeleteIcon
                          sx={iconStyle}
                          onClick={() => {
                            setActionId(item?.id);
                            setOpenDelete(true);
                          }}
                        />
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableWrapper>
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
    </>
  );
};

export default Classifications;
