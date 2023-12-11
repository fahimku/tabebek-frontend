import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { useSelector, useDispatch } from 'react-redux';
import { t } from 'i18next';
import { useForm } from 'react-hook-form';
import { toast } from 'react-toastify';
import { IconButton, MenuItem, Typography, Grid } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';

import {
  customStyles,
  LinearIndeterminate,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import { MoreIcon } from 'src/services/shared/sharedStyle';
import StatusChip from './StatusChip';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DropDown from 'src/components/ui/DropDown';
import MuiDialog from 'src/components/form/MuiDialog';
import MuiAutoComplete from 'src/components/form/MuiAutoComplete';
import MuiTextField from 'src/components/form/MuiTextField';
import MuiSubmitBtn from 'src/components/form/MuiSubmitBtn';
import { journalDelete } from '../config/JournalApi';

// import JournalTableAction from './JournalTableAction';
// import { DeleteEmployee } from 'src/features/dimentions/config/DimentionsApi';
// import { LinearIndeterminate, customStyles } from '../invoice-blocks/invoice-table/InvoiceTable';
// import CustomTablePagination from '../invoice-blocks/invoice-table/CustomTablePagination';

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
        <MoreIcon color="primary" />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row && row.entry_status === 'Draft' ? (
            <MenuItem
              onClick={() => {
                navigate(`/accounts/journal-entry/${row?.id}`);
                setMenu(null);
              }}
            >
              <EditOutlinedIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> Edit
            </MenuItem>
          ) : null}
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

const DeleteModal = ({ show, row, setShow, setOpenDelete, openDelete, setItem, fetchList }) => {
  const { handleSubmit, control, setValue } = useForm();

  const [isComment, setIsComment] = useState(false);
  const dispatch = useDispatch();

  const handleDeleteWithReason = (data) => {
    const body = {
      delete_reason: data?.delete_reason?.title,
      comment: data?.delete_comments,
      journal_entry_id: [row?.id],
    };
    dispatch(journalDelete(body))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          fetchList();
          setValue('delete_reason', { title: '' });
          setValue('delete_comments', '');
          setShow(false);
          toast.success(data.message);
        }
      });
  };

  const deleteReason = [
    {
      id: 64,
      title: 'Duplicate',
    },
    {
      id: 71,
      title: 'Others',
    },
  ];

  return (
    <>
      <MuiDialog close={() => setShow(false)} open={show} title={t('Delete Reason')} size="xs">
        <Grid
          container
          spacing={2}
          component="form"
          marginTop
          noValidate
          onSubmit={handleSubmit((data) => handleDeleteWithReason(data))}
        >
          <Grid item xs={12}>
            <MuiAutoComplete
              label="Delete reason"
              name="delete_reason"
              placeholder="select reason"
              list={deleteReason}
              getOptionLabel={(option) => option?.title || ''}
              changehandler={(newValue) => {
                if (newValue?.title === 'Others') {
                  setIsComment(true);
                } else {
                  setIsComment(false);
                }
              }}
              control={control}
              rules={{
                required: false,
              }}
            />
          </Grid>
          <Grid item xs={12}>
            <MuiTextField
              label={t('Comment')}
              name="delete_comments"
              multiline={true}
              rows={3}
              isRequired={isComment}
              control={control}
              rules={{
                required: isComment,
              }}
            />
          </Grid>
          <Grid item xs={12} textAlign="right">
            <MuiSubmitBtn text="save" />
          </Grid>
        </Grid>
      </MuiDialog>
    </>
  );
};

const EntryListTable = ({
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
  setRowsPerPage,
}) => {
  const { journalList } = useSelector((state) => state.JournalSlice);
  const [selectedRows, setSelectedRows] = useState([]);

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [item, setItem] = useState({});

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteEmployee(item.id)).then(() => {
        dispatch(
          handleEmployee({
            check: 'delete',
            item: item,
          })
        );
      });
      setIsConfirm(false);
      setOpenDelete(false);
      setActionID({});
    }
  }, [isConfirm]);

  const tableColums = [
    {
      name: 'Journal Number',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.entry_status === 'Draft') {
          return row.draft_number;
        } else if (row.entry_status === 'Approved') {
          return row.entry_number;
        }
      },
    },

    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => {
        if (row.create_date) {
          const date = new Date(row.create_date);
          const day = date.getDate().toString().padStart(2, '0');
          const month = (date.getMonth() + 1).toString().padStart(2, '0');
          const year = date.getFullYear();
          return `${day}-${month}-${year}`;
        }
        return '-';
      },
    },
    {
      name: 'Debit  ',
      sortable: false,
      omit: false,
      selector: (row) => row?.debit,
    },
    {
      name: 'Credit  ',
      sortable: false,
      omit: false,
      selector: (row) => row?.credit,
    },

    {
      name: 'Business Unit ',
      sortable: false,
      omit: false,
      selector: (row) => row?.business_unit_information?.name,
      fixed: true,
    },
    {
      name: 'Status',
      sortable: false,
      omit: false,
      cell: (row) => <StatusChip row={row} />,
      selector: (row) => row?.entry_status,
    },
    {
      name: 'Action',
      cell: (row) => <EntryListActions {...{ row, setItem, fetchList }} />,
      allowOverflow: true,
      button: true,
      width: '3.5rem',
    },
  ];

  const rowSelectCritera = (row) => {
    setSelectedRows(row);
  };

  return (
    <>
      <DataTable
        title={filters}
        columns={tableColums}
        data={journalList}
        pagination
        progressPending={loading}
        paginationComponent={CustomTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="600px"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        //  expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={customStyles}
        selectableRows
        selectableRowSelected={rowSelectCritera}
      />
    </>
  );
};

export default EntryListTable;
