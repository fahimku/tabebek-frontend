import React, { useEffect, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTable from 'src/components/ui/MuiTable';
import IncentiveModal from './utils/IncentiveModal';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import { DeleteIncentive, GetIncentives, GetSpecialityAndUsers, SingleViewIncentive } from '../config/BusinessUnitApi';
import MuiPagination from 'src/components/form/MuiPagination';
import MuiModal from 'src/components/ui/MuiModal';
import NoData from 'src/components/ui/NoData';
import DropDown from 'src/components/ui/DropDown';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const BUIncentives = () => {
  const dispatch = useDispatch();
  const { incentivesList, specialityAndUsersList } = useSelector((state) => state.BusinessUnitProfileSlice);
  // console.log(specialityAndUsersList);

  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [actionId, setActionId] = useState('');
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [menu1, setMenu1] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    dispatch(
      GetIncentives({
        start_point: 0,
        limit: 10,
      })
    );
    dispatch(GetSpecialityAndUsers());
  }, []);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteIncentive(actionId)).then(() => {
        dispatch(
          GetIncentives({
            start_point: 0,
            limit: 10,
          })
        );
        setIsConfirm(false);
        setOpenDelete(false);
        setMenu1(null);
      });
    }
  }, [isConfirm]);

  return (
    <>
      <Grid container spacing={2}>
        <Grid item xs={12}>
          <TitleWrapper>
            <HeadTitle>{t('incentives')}</HeadTitle>
            <IncentiveModal isEdit={isEdit} setIsEdit={setIsEdit} actionId={actionId} />
          </TitleWrapper>
        </Grid>
        <Grid item xs={12}>
          {incentivesList?.total_rows !== 0 ? (
            <MuiTable headlist={tableHead}>
              {incentivesList?.data?.map((item, index) => (
                <TableRow key={`${item?.id}_${index}`}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.incentive_name}</TableCell>
                  <TableCell>{item?.speciality_name}</TableCell>
                  <TableCell>{item?.practitioner_name}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      onClick={(event) => {
                        setActionId(item.id);
                        setMenu1(event.currentTarget);
                      }}
                    >
                      <MoreVertIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('incentives')} />
          )}
          <MuiPagination
            page={page}
            rowsPerPage={rowsPerPage}
            setPage={setPage}
            setRowsPerPage={setRowsPerPage}
            label={t('Incentives Per Page')}
            count={incentivesList?.total_rows}
          />
        </Grid>
      </Grid>
      <MuiModal open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center" fontSize={18}>
          {t('delete_confirmation_msg')}
        </Typography>
      </MuiModal>
      <DropDown ddlist={[]} ddWidth="7rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem
          onClick={() => {
            dispatch(SingleViewIncentive(actionId)).then(() => {
              setIsEdit(true);
              setMenu1(null);
            });
          }}
        >
          Edit
        </MenuItem>
        <MenuItem
          onClick={() => {
            setOpenDelete(true);
          }}
        >
          Delete
        </MenuItem>
      </DropDown>
    </>
  );
};

export default BUIncentives;

const tableHead = ['Sr.', 'Incentive Name', 'Speciality Name', 'Practitioner Name', 'Action'];
