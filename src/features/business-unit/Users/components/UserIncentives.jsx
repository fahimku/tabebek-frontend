import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import MuiTable from 'src/components/ui/MuiTable';
import { HeadTitle, TitleWrapper } from 'src/services/shared/sharedStyle';
import { useDispatch, useSelector } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import NoData from 'src/components/ui/NoData';
import DropDown from 'src/components/ui/DropDown';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { GetUserIncentives } from '../config/UsersApi';
import { useParams } from 'react-router-dom';
import UserIncentiveModal from './utils/UserIncentiveModal';

const UserIncentives = () => {
  const dispatch = useDispatch();
  const dataFetchRef = useRef(false);
  const { id } = useParams();
  const { userIncentivesList } = useSelector((state) => state.UsersSlice);

  const [selectedItem, setSelectedItem] = useState({});
  const [menu1, setMenu1] = useState(null);
  const [isEdit, setIsEdit] = useState(false);

  useEffect(() => {
    if (dataFetchRef.current) return;
    dataFetchRef.current = true;
    dispatch(GetUserIncentives(id));
  }, []);

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          {userIncentivesList?.length !== 0 ? (
            <MuiTable headlist={tableHead}>
              {userIncentivesList?.map((item, index) => (
                <TableRow key={`${item?.id}_${index}`}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{item?.incentive_name}</TableCell>
                  <TableCell>{item?.speciality_name}</TableCell>
                  <TableCell align="center">
                    <IconButton
                      onClick={(event) => {
                        setSelectedItem(item);
                        setMenu1(event.currentTarget);
                      }}
                    >
                      <MoreHorizIcon />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </MuiTable>
          ) : (
            <NoData value={t('user incentives')} />
          )}
        </Grid>
      </Grid>
      <DropDown ddlist={[]} ddWidth="7rem" control={menu1} setcontrol={setMenu1}>
        <MenuItem
          onClick={() => {
            setMenu1(null);
            setIsEdit(true);
          }}
        >
          Edit
        </MenuItem>
      </DropDown>
      {isEdit && <UserIncentiveModal isEdit={isEdit} setIsEdit={setIsEdit} selectedItem={selectedItem} />}
    </>
  );
};

export default UserIncentives;

const tableHead = ['Sr.', 'Incentive Name', 'Speciality Name', 'Action'];
