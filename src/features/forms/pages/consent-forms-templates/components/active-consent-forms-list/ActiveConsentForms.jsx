import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MoreVerticalIcon from '@mui/icons-material/MoreVert';
import { useNavigate } from 'react-router-dom';
import { DeleteConsentForm, GetActiveConsentForms } from '../../config/ConsentFormsApi';
import MuiTable from 'src/components/ui/MuiTable';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import NoData from 'src/components/ui/NoData';
import { handleConsentActiveList } from '../../config/ConsentFormsSlice';

const ActiveConsentForms = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(false);
  const { activeConsentFormsList } = useSelector((state) => state.ConsentFormsSlice);
  // console.log(activeConsentFormsList);

  const [menu, setMenu] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    start_point: 0,
    limit: 10,
    search: '',
    status: 'Active',
  };

  useEffect(() => {
    if (cleanUp.current) return;
    cleanUp.current = true;
    dispatch(GetActiveConsentForms(body));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      const deleteObj = {
        id: actionId,
        type: 'delete',
      };
      dispatch(DeleteConsentForm(deleteObj)).then(() => {
        dispatch(handleConsentActiveList(actionId));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleDelete = () => {
    setActionId(selectedItem?.id);
    setOpenDelete(true);
    setMenu(null);
  };

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          {activeConsentFormsList?.data?.length !== 0 ? (
            <>
              <MuiTable headlist={headTitles}>
                {activeConsentFormsList?.data?.map((item, index) => (
                  <TableRow hover key={item?.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <Typography
                        sx={{
                          ':hover': {
                            color: (t) => t.palette.primary.main,
                            cursor: 'pointer',
                          },
                        }}
                        onClick={() => navigate(`forms/add-update-consent-forms/${item?.id}`)}
                      >
                        {item?.content?.name}
                      </Typography>
                    </TableCell>
                    <TableCell>{item?.content?.description?.slice(0, 30)}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={(event) => {
                          setActionId(item?.id);
                          setSelectedItem(item);
                          setMenu(event.currentTarget);
                        }}
                      >
                        <MoreVerticalIcon />
                      </IconButton>
                    </TableCell>
                  </TableRow>
                ))}
              </MuiTable>
              {/* <MuiPagination
              page={page1}
              rowsPerPage={rowsPerPage1}
              setPage={setPage1}
              setRowsPerPage={setRowsPerPage1}
              label={t("Patients per page")}
              count={activeConsentFormsList}
            /> */}
            </>
          ) : (
            <NoData value={t('active forms')} />
          )}
        </Grid>
      </Grid>
      {menu && (
        <DropDown ddlist={[]} ddWidth="8rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => navigate(`/forms/add-update-consent-forms/${actionId}`)}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Archive</MenuItem>
        </DropDown>
      )}

      {openDelete && (
        <MuiModal
          size="xs"
          text2="Archived"
          open={openDelete}
          close={() => setOpenDelete(false)}
          isdelete={setIsConfirm}
        >
          <Typography align="center">{t('Are you sure you want to archive?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ActiveConsentForms;

const headTitles = ['Sr. No.', 'name', 'description', 'action'];
