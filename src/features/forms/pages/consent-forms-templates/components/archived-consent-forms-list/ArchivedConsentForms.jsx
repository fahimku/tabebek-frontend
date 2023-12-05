import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import MoreVerticalIcon from '@mui/icons-material/MoreVert';
import { GetArchivedConsentForms, RestoreConsentForm } from '../../config/ConsentFormsApi';
import MuiTable from 'src/components/ui/MuiTable';
import DropDown from 'src/components/ui/DropDown';
import NoData from 'src/components/ui/NoData';
import { handleConsentArchivedList } from '../../config/ConsentFormsSlice';

const ArchivedConsentForms = () => {
  const dispatch = useDispatch();
  const cleanUp = useRef(false);
  const { archivedConsentFormsList } = useSelector((state) => state.ConsentFormsSlice);

  const [menu, setMenu] = useState(null);
  const [actionId, setActionId] = useState('');

  const body = {
    start_point: 0,
    limit: 10,
    search: '',
    status: 'Archived',
  };

  useEffect(() => {
    if (cleanUp.current) return;
    cleanUp.current = true;
    dispatch(GetArchivedConsentForms(body));
  }, []);

  const handelRestore = () => {
    dispatch(RestoreConsentForm(actionId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleConsentArchivedList(actionId));
          setMenu(null);
        }
      });
  };

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          {archivedConsentFormsList?.data?.length !== 0 ? (
            <>
              <MuiTable headlist={headTitles}>
                {archivedConsentFormsList?.data?.map((item, index) => (
                  <TableRow key={item?.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>{item?.content?.name}</TableCell>
                    <TableCell>{item?.content?.description?.slice(0, 30)}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={(event) => {
                          setActionId(item?.id);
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
              count={archivedConsentFormsList}
            /> */}
            </>
          ) : (
            <NoData value={t('archived forms')} />
          )}
        </Grid>
      </Grid>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handelRestore()}>Restore</MenuItem>
        </DropDown>
      )}
    </>
  );
};

export default ArchivedConsentForms;

const headTitles = ['Sr. No.', 'name', 'description', 'action'];
