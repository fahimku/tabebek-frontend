import { Delete, Edit, MoreVert, Save, Settings, Undo } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { handleNote } from '../config/AddUpdateApptSlice';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { DeletePatientNote, EditPatientNote } from '../../pages/appointments/config/AppointmentApi';
import { ViewSingleAppt } from '../config/AddUpdateApptApi';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const EditNotesTable = () => {
  const dispatch = useDispatch();

  const { notes, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);

  const [editIndex, setEditIndex] = useState(-1);

  console.log(notes)

  const { watch, control } = useForm({
    defaultValues: {
      note: '',
    },
  });

  const handleNoteChanges = (newValue, index) => {
    dispatch(
      handleNote({
        check: 'EDIT_NOTE',
        newValue,
        index,
      })
    );
  };

  const tableColumns = [
    {
      name: 'Notes',
      sortable: false,
      omit: false,
      selector: (row) => row?.note || '',
      cell: (row, index) => {
        return (
          <TableInputWrapper>
            <MuiTextField
              name="note"
              inputValue={row?.note || ''}
              disabled={editIndex !== index}
              type="text"
              changehandler={(newValue) => handleNoteChanges(newValue, index)}
              control={control}
              rules={{
                required: false,
              }}
            />
          </TableInputWrapper>
        );
      },
      conditionalCellStyles: [
        {
          when: (row) => row?.note,
          style: {
            padding: '0',
          },
        },
      ],
    },
    {
      name: (
        <IconButton>
          <Settings />
        </IconButton>
      ),
      button: true,
      allowOverflow: true,
      cell: (row, index) => <TableAction row={row}
        editIndex={editIndex}
        setEditIndex={setEditIndex}
        rowIndex={index}
        singleApptData={singleApptData} />,
    },
  ];
  return (
    <StyledDataTable
      title=""
      data={notes}
      columns={tableColumns}
      customStyles={customStyles}
      direction="auto"
      responsive
      progressComponent={<LinearIndeterminate />}
      subHeaderAlign="right"
      subHeaderWrap
      fixedHeader
      highlightOnHover
      pointerOnHover
    />
  );
};

export default EditNotesTable;

const TableAction = ({ setEditIndex, editIndex, row, rowIndex, singleApptData }) => {

  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const [originalNote, setOriginalNote] = useState(row?.note);

  const dispatch = useDispatch();

  const handleDeleteNote = () => {
    setOpenDelete(true);
  };

  useEffect(() => {
    const body = {
      appointment_id: singleApptData?.id,
      note_id: row?.id,
    };
    if (isConfirm) {
      dispatch(DeletePatientNote(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            setIsConfirm(false);
            setOpenDelete(false);
            dispatch(ViewSingleAppt(singleApptData?.id));
          }
        });
    }
  }, [isConfirm]);

  const editNote = () => {
    const body = {
      appointment_id: singleApptData?.id,
      comment: row?.note,
      note_id: row?.id,
    };
    dispatch(EditPatientNote(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setEditIndex(-1); // Reset edit state after saving
          dispatch(ViewSingleAppt(singleApptData?.id));
        }
      });
  };


  const handleRevert = () => {
    setEditIndex(-1);
    dispatch(
      handleNote({
        check: 'EDIT_NOTE',
        newValue: originalNote,
        index: editIndex,
      })
    );
  }
  return (
    <>
      {editIndex !== rowIndex && (
        <IconButton onClick={() => setEditIndex(rowIndex)}>
          <Edit fontSize="small" />
        </IconButton>
      )}

      {editIndex === rowIndex && (
        <>
          <IconButton onClick={editNote}>
            <Save fontSize="small" />
          </IconButton>
          <IconButton onClick={handleRevert}>
            <Undo fontSize="small" />
          </IconButton>
        </>
      )}

      {editIndex !== rowIndex && (
        <IconButton onClick={handleDeleteNote}>
          <Delete fontSize="small" />
        </IconButton>
      )}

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
