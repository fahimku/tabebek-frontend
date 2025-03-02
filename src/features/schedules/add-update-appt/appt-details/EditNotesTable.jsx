import { Delete, Edit, MoreVert, Save, Settings } from '@mui/icons-material';
import { IconButton, ListItemIcon, ListItemText, MenuItem, TextField } from '@mui/material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useDispatch } from 'react-redux';
import { useSelector } from 'react-redux';
import MuiTextField from 'src/components/form/MuiTextField';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { StyledDataTable, TableInputWrapper } from 'src/services/shared/sharedStyle';
import { handleNote } from '../config/AddUpdateApptSlice';
import DropDown from 'src/components/ui/DropDown';

const EditNotesTable = () => {
  const dispatch = useDispatch()

  const { notes } = useSelector((state) => state.AddUpdateApptSlice);

  const [disabled, setDisabled] = useState(false);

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
              disabled={!disabled}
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
      name: "Created By",
      sortable: false,
      omit: false,
      selector: (row) => row?.created_by || '',
    },
    {
      name: <IconButton>
        <Settings />
      </IconButton>,
      button: true,
      allowOverflow: true,
      cell: (row) => <TableAction row={row} setDisabled={setDisabled} />
    },
  ];
  return <StyledDataTable title="" data={notes} columns={tableColumns} customStyles={customStyles} />;
};

export default EditNotesTable;

const TableAction = ({ setDisabled }) => {
  const [menu, setMenu] = useState(null);
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)} >
        <MoreVert />
      </IconButton>
      <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
        <MenuItem onClick={() => setDisabled(true)}>
          <ListItemIcon>
            <Edit fontSize='small' />
          </ListItemIcon>
          <ListItemText>Edit</ListItemText>
        </MenuItem>
        <MenuItem>
          <ListItemIcon>
            <Delete fontSize='small' />
          </ListItemIcon>
          <ListItemText>Delete</ListItemText>
        </MenuItem>
      </DropDown>
    </>
  )
}
