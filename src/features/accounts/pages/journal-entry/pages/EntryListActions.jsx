import { useNavigate } from 'react-router-dom';
import MoreVertIcon from '@mui/icons-material/MoreVert';

const EntryListActions = ({ row, setItem, fetchList }) => {
  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);
  const handleDelete = (row) => {
    setItem(row);
    setOpenDelete(true);
  };

  const navigate = useNavigate();
  return (
    <div>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon color="primary" />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row && row.entry_status === 'Draft' && (
            <MenuItem
              onClick={() => {
                navigate(`/accounts/journal-entry/${row?.id}`);
                setMenu(null);
              }}
            >
              <EditOutlinedIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> Edit
            </MenuItem>
          )}
          {row && row.entry_status === 'Draft' ? (
            <MenuItem
              onClick={() => {
                handleDelete(row);
                setMenu(null);
              }}
            >
              <DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> Delete
            </MenuItem>
          ) : null}
        </DropDown>
      )}
      {openDelete && <DeleteModal setShow={setOpenDelete} show={openDelete} row={row} fetchList={fetchList} />}
    </div>
  );
};
export default EntryListActions;
