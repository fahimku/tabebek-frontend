import { Add, Delete, Edit, ExpandMore, MoreVert, Save, Settings, Undo } from '@mui/icons-material';
import { AccordionDetails, AccordionSummary, Box, Grid, IconButton, ListItemIcon, ListItemText, MenuItem, TextField, Typography } from '@mui/material';
import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { AccordionStyle, HeadTitle, StyledDataTable, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { handleNote } from '../config/AddUpdateApptSlice';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import { CreatePatientNote, DeletePatientNote, EditPatientNote } from '../../pages/appointments/config/AppointmentApi';
import { ViewSingleAppt } from '../config/AddUpdateApptApi';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';

const EditNotesTable = () => {
  const dispatch = useDispatch();

  const { notes, singleApptData } = useSelector((state) => state.AddUpdateApptSlice);
  const [edit, setEdit] = useState(false);
  const [editIndex, setEditIndex] = useState(-1);

  console.log(notes)

  const { watch, control, setValue } = useForm({
    defaultValues: {
      notes: {},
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


  console.log(watch("note"));

  const tableColumns = [
    {
      name: 'Notes',
      sortable: false,
      omit: false,
      // selector: (row) => row?.note || '',
      cell: (row, index) => {
        return (
          <TableInputWrapper>
            <MuiTextField
              name={`notes.${index}.note`}
              inputValue={!edit ? row?.note : watch(`notes.${index}.note`)}
              disabled={editIndex !== index}
              type="text"
              changehandler={(newValue) => setValue(`notes.${index}.note`, newValue)}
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
        singleApptData={singleApptData}
        setValue={setValue}
        setEdit={setEdit}
        watch={watch}
      />,
    },
  ];
  return (
    <Grid item xs={12} marginTop={2} >
      <AccordionStyle>
        <AccordionSummary
          expandIcon={
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <ExpandMore />
            </Box>
          }
          aria-controls="panel1a-content"
          id="panel1a-header"
          onClick={(e) => {
            // Only allow expanding through the expand icon
            if (!e.target.closest('.add-note-button')) {
              e.stopPropagation();
            }
          }}
        >
          <HeadTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              Notes
              <Box sx={{ display: "flex", justifyContent: "center", borderRadius: "50%", fontSize: 14, alignItems: "center", width: 20, height: 20, color: "white", background: t => t.palette.primary.main, p: 1 }} >
                {singleApptData?.notes?.length}
              </Box>
            </Box>
            <IconButton
              className="add-note-button"
              onClick={e => {
                e.preventDefault();
                e.stopPropagation();
                dispatch(handleNote({ check: "ADD_NOTE" }));
                setEditIndex(notes?.length);
              }}
              onMouseDown={e => e.stopPropagation()}
              sx={{ p: 0 }}
            >
              <Add />
            </IconButton>
          </HeadTitle>
        </AccordionSummary>
        <AccordionDetails>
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
        </AccordionDetails>
      </AccordionStyle>
    </Grid >

  );
};

export default EditNotesTable;

const TableAction = ({ setEditIndex, editIndex, row, rowIndex, singleApptData, setValue, setEdit, watch }) => {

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
      comment: watch(`notes.${rowIndex}.note`),
      note_id: row?.id,
    };
    dispatch(EditPatientNote(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setEditIndex(-1); // Reset edit state after saving
          dispatch(ViewSingleAppt(singleApptData?.id));
          setEdit(false);
          setValue(`notes.${rowIndex}.note`, "")
        }
      });
  };


  const handleRevert = () => {
    setEditIndex(-1);
    setValue("notes", singleApptData?.notes)
  }

  const createNote = () => {
    const body = {
      appointment_id: singleApptData?.id,
      comment: watch(`notes.${rowIndex}.note`),
    };
    dispatch(CreatePatientNote(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setEditIndex(-1); // Reset edit state after saving
          dispatch(ViewSingleAppt(singleApptData?.id));
          setEdit(false);
          setValue(`notes.${rowIndex}.note`, "")
        }
      });
  }

  return (
    <>
      {editIndex !== rowIndex && row?.id && (
        <IconButton onClick={() => {
          setEditIndex(rowIndex)
          setEdit(true);
          setValue(`notes`, singleApptData?.notes);
        }}>
          <Edit fontSize="small" />
        </IconButton>
      )}

      {editIndex === rowIndex && row?.id && (
        <>
          <IconButton onClick={editNote}>
            <Save fontSize="small" />
          </IconButton>
          <IconButton onClick={handleRevert}>
            <Undo fontSize="small" />
          </IconButton>
        </>
      )}

      {editIndex !== rowIndex && row?.id && (
        <IconButton onClick={handleDeleteNote}>
          <Delete fontSize="small" />
        </IconButton>
      )}

      {!row?.id && <IconButton onClick={createNote}>
        <Save fontSize="small" />
      </IconButton>}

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
