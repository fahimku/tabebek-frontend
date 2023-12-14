import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import EditOutlinedIcon from '@mui/icons-material/EditOutlined';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import moment from 'moment';

// custom function or styles
import {
  customStyles,
  LinearIndeterminate,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import { getSingleJournal } from '../config/JournalApi';

// custom components
import { MoreIcon } from 'src/services/shared/sharedStyle';
import StatusChip from './StatusChip';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DropDown from 'src/components/ui/DropDown';
import DeleteModal from './DeleteModal';
import ExpandedComponent from './ExpandedComponent';
import InsurancePrint from 'src/features/billing/blocks/invoicesPrintFormates/InsurancePrint';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import DraftPrint from 'src/features/billing/blocks/invoicesPrintFormates/DraftPrint';
import ApprovedPrint from './ApprovedPrint';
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
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});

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

  const handleDraftPreview = useCallback((id) => {
    dispatch(getSingleJournal({ id }))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) {
          setPrintAbleInvoice(data?.data);
        }
      });
  }, []);

  const tableColums = [
    {
      name: 'Journal Number',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Typography
          sx={{
            ':hover': {
              color: (t) => t.palette.primary.main,
            },
          }}
          onClick={() => {
            navigate(`/accounts/journal-entry/${row?.id}`);
            setMenu(null);
          }}
        >
          {' '}
          {row.entry_status === 'Draft'
            ? row.draft_number
            : row.entry_status === 'Approved'
            ? row.entry_number
            : ''}{' '}
        </Typography>
      ),
    },

    {
      name: 'Date',
      sortable: false,
      omit: false,
      selector: (row) => moment(row.create_date, 'DD-MM-YYYY').format('DD-MM-YYYY') || '-',
    },
    {
      name: 'Debit',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.debit.toLocaleString('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    },
    {
      name: 'Credit',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.credit.toLocaleString('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }),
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
      cell: (row) => (
        <>
          <InvoiceToolbar handleOpen={() => handleDraftPreview(row?.id)}>
            <ApprovedPrint invoice={printAbleInvoice} />
          </InvoiceToolbar>
          <EntryListActions {...{ row, setItem, fetchList }} />
        </>
      ),
      allowOverflow: true,
      button: true,
      width: '3.5rem',
    },
  ];

  const rowSelectCritera = (row) => {
    setSelectedRows(row);
  };

  const ExpandedCmpnt = ({ data }) => <ExpandedComponent selectedItem={data} />;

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
        expandableRowsComponent={ExpandedCmpnt}
        pointerOnHover
        customStyles={customStyles}
        // selectableRows
        selectableRowSelected={rowSelectCritera}
      />
    </>
  );
};

export default EntryListTable;
