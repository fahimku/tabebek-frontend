import { Table, TableContainer, TableBody, TableCell, TableHead, TableRow, Paper, Box, Grid } from '@mui/material';
import React, { useState } from 'react';
import { customTable, iconStyle } from '../../comapny-profile/profile.style';
import AddIcon from '@mui/icons-material/Add';
// import MuiBreadCrumbs from "../../shared/shared-components/MuiBreadCrumbs";
import { useDispatch, useSelector } from 'react-redux';
import BorderColorIcon from '@mui/icons-material/BorderColor';
import DeleteIcon from '@mui/icons-material/Delete';
import { Link, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { DeleteRole, GetRolesList } from './config/RolesApi';
import NoData from '../../../components/ui/NoData';
import MuiPagination from '../../../components/form/MuiPagination';
import MuiModal from '../../../components/ui/MuiModal';
import { HeadTitle, TitleWrapper, boxWrapper } from '../../../services/shared/sharedStyle';
import GoBack from '../../../components/ui/GoBack';
import { t } from 'i18next';
import MuiSubmitBtn from '../../../components/form/MuiSubmitBtn';
import ManageRoleTable from './components/ManageRoleTable';

const Roles = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { rolesList } = useSelector((state) => state.RolesSlice);

  const [page1, setPage1] = useState(0);
  const [rowsPerPage1, setRowsPerPage1] = useState(10);
  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [loading, setLoading] = useState(false)
  const [totalRows, setTotalRows] = useState(0)

  const body = {
    start_point: page1,
    limit: rowsPerPage1,
  };

  useEffect(() => {
    setLoading(true)
    dispatch(GetRolesList(body)).then(({ data }) => {
      if (data) {
        setTotalRows(data?.total_rows)
      }
      setLoading(false)
    })
  }, [page1, rowsPerPage1]);





  return (
    <>
      <>
        <TitleWrapper>
          <HeadTitle>
            <GoBack to="/users" />
            {t('manage roles')}
          </HeadTitle>
          <MuiSubmitBtn
            text={t('new role')}
            type="button"
            width="8rem"
            onClick={() => navigate('/users/roles/create')}
            startIcon={<AddIcon />}
          />
        </TitleWrapper>
        <Box sx={boxWrapper} >
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <ManageRoleTable
                tableData={rolesList?.data}
                body={body}
                loading={loading}
                totalRows={totalRows}
              />
              {/* {rolesList?.total_rows !== 0 ? (
                <>
                  <TableContainer sx={customTable} component={Paper}>
                    <Table aria-label="simple table">
                      <TableHead>
                        <TableRow>
                          <TableCell>Role</TableCell>
                          <TableCell>Number of Users</TableCell>
                          <TableCell align="center">Action</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {rolesList?.data?.map((item) => (
                          <TableRow hover key={item.id}>
                            <TableCell>{item.role}</TableCell>
                            <TableCell>{item.userCount}</TableCell>
                            <TableCell align="center">
                              <DeleteIcon
                                sx={iconStyle}
                                onClick={() => {
                                  setActionId(item.id);
                                  setOpenDelete(true);
                                }}
                              />
                              <Link to={`/users/roles/update/${item?.id}`}>
                                <BorderColorIcon sx={iconStyle} />
                              </Link>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                  <MuiPagination
                    page={page1}
                    rowsPerPage={rowsPerPage1}
                    setPage={setPage1}
                    setRowsPerPage={setRowsPerPage1}
                    label="Roles Per Page"
                    count={rolesList?.total_rows}
                  />
                  {console.log(rolesList)}
                </>
              ) : (
                <NoData value="Roles" />
              )} */}
            </Grid>
          </Grid>
        </Box>
      </>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}></MuiModal>
    </>
  );
};

export default Roles;
