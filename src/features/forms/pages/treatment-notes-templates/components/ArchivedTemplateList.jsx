import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import {
  DeleteTreatmentNote,
  GetArchivedTemplateNotes,
  RestoreTreatmentNote,
} from '../config/TreatmentNotesTemplatesApi';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import MuiModal from 'src/components/ui/MuiModal';
import { handleArchivedList } from '../config/TreatmentNotesTemplatesSlice';

const ArchivedTemplateList = () => {
  const dispatch = useDispatch();
  const cleanUp = useRef(false);
  const { archivedTemplateNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);

  const [menu, setMenu] = useState(null);
  const [selectedItem, setSelectedItem] = useState(null);
  const [actionId, setActionId] = useState('');
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);

  const body = {
    start_point: 0,
    limit: 10,
    search: '',
    status: 'Archive',
  };

  useEffect(() => {
    if (cleanUp.current) return;
    cleanUp.current = true;
    dispatch(GetArchivedTemplateNotes(body));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      const deleteObj = {
        id: actionId,
        type: 'forceDelete',
      };
      dispatch(DeleteTreatmentNote(deleteObj)).then(() => {
        dispatch(handleArchivedList(actionId));
        setMenu(null);
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handelRestore = () => {
    dispatch(RestoreTreatmentNote(actionId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          dispatch(handleArchivedList(actionId));
          setMenu(null);
        }
      });
  };

  return (
    <>
      <Grid container spacing={2} marginTop>
        <Grid item xs={12}>
          {archivedTemplateNotesList?.length !== 0 ? (
            <>
              <MuiTable headlist={headTitles}>
                {archivedTemplateNotesList?.map((item) => (
                  <TableRow key={item?.id}>
                    <TableCell>{item?.name}</TableCell>
                    <TableCell>{item?.section_count}</TableCell>
                    <TableCell>{item?.question_count}</TableCell>
                    <TableCell>{item?.include_print}</TableCell>
                    <TableCell align="center">
                      <IconButton
                        onClick={(event) => {
                          setActionId(item?.id);
                          setSelectedItem(item);
                          setMenu(event.currentTarget);
                        }}
                      >
                        <MoreHorizIcon />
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
              count={archivedTemplateNotesList}
            /> */}
            </>
          ) : (
            <NoData value={t('archived templates')} />
          )}
        </Grid>
      </Grid>
      {menu && (
        <DropDown ddlist={[]} control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handelRestore()}>Restore</MenuItem>
          {/* <MenuItem
            onClick={() => {
              setActionId(selectedItem?.id);
              setOpenDelete(true);
              setMenu(null);
            }}
          >
            Permanent Delete
          </MenuItem> */}
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('delete_confirmation_msg')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ArchivedTemplateList;

const headTitles = ['name', '# of Sections', '#of questions', 'include when printing', 'action'];
