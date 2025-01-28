import React, { useEffect, useRef, useState } from 'react';
import { Grid, IconButton, MenuItem, TableCell, TableRow, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DropDown from 'src/components/ui/DropDown';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import { DeleteTreatmentNote, GetActiveTemplateNotes } from '../config/TreatmentNotesTemplatesApi';
import MuiTable from 'src/components/ui/MuiTable';
import NoData from 'src/components/ui/NoData';
import MuiModal from 'src/components/ui/MuiModal';
import { handleActiveList } from '../config/TreatmentNotesTemplatesSlice';
import { useNavigate } from 'react-router-dom';

const ActiveTemplateList = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const cleanUp = useRef(false);
  const { activeTemplateNotesList } = useSelector((state) => state.TreatmentNotesTemplatesSlice);
console.log(activeTemplateNotesList)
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
    dispatch(GetActiveTemplateNotes(body));
  }, []);

  useEffect(() => {
    if (isConfirm) {
      const deleteObj = {
        id: actionId,
        type: 'delete',
      };
      dispatch(DeleteTreatmentNote(deleteObj)).then(() => {
        dispatch(handleActiveList(actionId));
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  return (
    <>
      <Grid container spacing={2} marginTop> 
        <Grid item xs={12}>
          {activeTemplateNotesList?.length !== 0 ? (
            <>
              <MuiTable headlist={headTitles}>
                {activeTemplateNotesList?.map((item) => (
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
              count={activeTemplateNotesList}
            /> */}
            </>
          ) : (
            <NoData value={t('active templates')} />
          )}
        </Grid>
      </Grid>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem
            onClick={() => {
              navigate(`/forms/update-treatement-note/${actionId}`);
            }}
          >
            Edit
          </MenuItem>
          <MenuItem
            onClick={() => {
              setActionId(selectedItem?.id);
              setOpenDelete(true);
              setMenu(null);
            }}
          >
            Archive
          </MenuItem>
        </DropDown>
      )}
      {openDelete && (
        <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
          <Typography align="center">{t('Are you sure you want to archive?')}</Typography>
        </MuiModal>
      )}
    </>
  );
};

export default ActiveTemplateList;

const headTitles = ['name', '# of Sections', '#of questions', 'include when printing', 'action'];
