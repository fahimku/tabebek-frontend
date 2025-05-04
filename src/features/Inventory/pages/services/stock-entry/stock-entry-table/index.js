import React, { useState, useEffect, useCallback } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import DataTable from 'react-data-table-component';
import { Box, Button, IconButton, ListItemIcon, ListItemText, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import StatusChip from './StatusChip';
import DropDown from 'src/components/ui/DropDown';
import DeleteModal from './DeleteModal';
import ExpandedComponent from './ExpandedComponent';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import ApprovedPrint from './ApprovedPrint';
import { getDateFormate } from 'src/constants/helper';
// import { approveJournal, getSingleJournal, updateJournal } from '../config/StockApi';
import MuiDialog from 'src/components/form/MuiDialog';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import RemoveRedEyeIcon from '@mui/icons-material/RemoveRedEye';
import FileCopyIcon from '@mui/icons-material/FileCopy';
import { t } from 'i18next';
import { fTimeString } from 'src/utils/formatTime';
import { approveStock } from '../config/StockApi';

const EntryListActions = ({ row, setItem, fetchList }) => {
  const navigate = useNavigate();

  const [menu, setMenu] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  const handleDelete = (row) => {
    setItem(row);
    setOpenDelete(true);
  };

  return (
    <div>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          {row.status === 'Draft' && (
            <MenuItem
              onClick={() => {
                navigate(`/services/stock-entry/${row?.id}`);
                setMenu(null);
              }}
            >
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>Edit</ListItemText>
            </MenuItem>
          )}
          {row.status !== 'Draft' && (
            <MenuItem
              onClick={() => {
                navigate(`/services/stock-entry/${row?.id}`);
                setMenu(null);
              }}
            >
              <ListItemIcon>
                <RemoveRedEyeIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>View</ListItemText>
            </MenuItem>
          )}

          {/* <MenuItem
            onClick={() => {
              navigate(`/services/stock-entry/add`, {
                state: {
                  isClone: true,
                  row,
                },
              });
              setMenu(null);
            }}
          >
            <ListItemIcon>
              <FileCopyIcon fontSize="small" />
            </ListItemIcon>
            <ListItemText>{t('clone')}</ListItemText>
          </MenuItem>*/}

          {row && row?.status === 'Draft' && (
            <MenuItem
              onClick={() => {
                handleDelete(row);
                setMenu(null);
              }}
            >
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText>{t('delete')}</ListItemText>
            </MenuItem>
          )}
        </DropDown>
      )}
      {openDelete && <DeleteModal setShow={setOpenDelete} show={openDelete} row={row} fetchList={fetchList} />}
    </div>
  );
};

const StockEntryTable = ({
  filters,
  loading,
  totalRows,
  handlePageChange,
  handlePerRowsChange,
  fetchList,
  handleSort,
}) => {
  const { userData } = useSelector((state) => state.AuthSlice);
  const { stockList, stockListFilters } = useSelector((state) => state.StockSlice);
  const [selectedRows, setSelectedRows] = useState([]);
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [openDelete, setOpenDelete] = useState(false);
  const [show, setShow] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [item, setItem] = useState({});
  const [printAbleInvoice, setPrintAbleInvoice] = useState({});
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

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

  // const handleDraftPreview = useCallback((id) => {
  //   dispatch(getSingleJournal({ id }))
  //     .unwrap()
  //     .then(({ data }) => {
  //       if (data?.success) {
  //         setPrintAbleInvoice(data?.data);
  //       }
  //     });
  // }, []);

  const tableColums = [
    {
      name: '#',
      sortable: false,
      omit: false,
      selector: (row) => (
        <Box
          onClick={() => {
            navigate(`/services/stock-entry/${row?.id}`);
            setMenu(null);
          }}
          className={'styledLink'}
        >
          {row.entry_number ? `SE - ${row.entry_number || ''}` : `DRFT - ${row.draft_number}`}
        </Box>
      ),
    },

    {
      name: 'Date',
      // sortable: true,
      omit: false,
      fieldName: 'posting_date',
      selector: (row) => (row.posting_date ? getDateFormate(new Date(row.posting_date)) : '-'),
    },
    {
      name: 'Time',
      // sortable: true,
      omit: false,
      fieldName: 'posting_date',
      selector: (row) => (row.posting_time ? fTimeString(row.posting_time) : '-'),
    },
    // {
    //   name: 'Debit',
    //   // sortable: true,
    //   fieldName: 'debit',
    //   omit: false,
    //   selector: (row) =>
    //     row?.debit.toLocaleString('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    // },
    // {
    //   name: 'Credit',
    //   fieldName: 'credit',
    //   // sortable: true,
    //   omit: false,
    //   selector: (row) =>
    //     row?.credit.toLocaleString('en-US', { style: 'decimal', minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    // },
    {
      name: 'Stock Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.stock_type,
      fixed: true,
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
      cell: (row) => (
        <span
          onClick={() => {
            if (row.status === 'Draft') {
              setItem(row);
              setShow(!show);
            }
          }}
        >
          <StatusChip row={row} />
        </span>
      ),
      selector: (row) => row?.status,
    },
    {
      name: (
        <>
          <IconButton
            onClick={() => {
              setOpen(!open);
            }}
          >
            <SettingsIcon />
          </IconButton>
        </>
      ),
      cell: (row) => (
        <>
          {/* <InvoiceToolbar handleOpen={() => handleDraftPreview(row?.id)}>
            <ApprovedPrint invoice={printAbleInvoice} userName={userData?.name} />
          </InvoiceToolbar> */}
          <EntryListActions {...{ row, setItem, fetchList }} />
        </>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const rowSelectCritera = (row) => {
    setSelectedRows(row);
  };

  const ExpandedCmpnt = ({ data }) => <ExpandedComponent selectedItem={data} />;

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };  
  return (
    <>
      <DataTable
        title={filters}
        columns={visibleColumns}
        data={stockList}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        //  defaultSortFieldId={1}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        expandableRows
        expandableRowsComponent={ExpandedCmpnt}
        pointerOnHover
        customStyles={customStyles}
        onSort={handleSort}
        selectableRowSelected={rowSelectCritera}
      />

      <MuiDialog
        close={() => {
          setShow(!show);
        }}
        open={show}
        title={'Approve The Entry'}
        size="xs"
      >
        <Typography textAlign={'center'}>
          <CheckCircleOutlineIcon color="primary" sx={{ fontSize: '3.25rem' }} />
        </Typography>
        <Typography fontSize={'1.1rem'} pb={4} pt={2} variant="body1" textAlign={'center'}>
          Is it okay to mark this entry as approved?
        </Typography>
        <Box display={'flex'}>
          <Button
            sx={{ ml: 'auto' }}
            variant="outlined"
            onClick={() => {
              setShow(!show);
              setItem({});
            }}
          >
            Cancel
          </Button>
          <Button
            sx={{ ml: '.5rem' }}
            variant="contained"
            onClick={() => {
               const obj = {
                  ...({ id : item.id }),
                  business_unit_id: item?.business_unit_id,
                  stock_type: item?.stock_type,
                  posting_date: item?.posting_date,
                  posting_time: item?.posting_time,
                  comment: item?.comment || "",
                  source_warehouse_id: "",
                  target_warehouse_id: item?.target_warehouse_id,
                  status: "Approved",
                  activity_log: "",
                  general_ledger: {
                    id: '',
                    uuid: item?.general_ledger?.uuid,
                    ledger: item?.general_ledger?.ledger                  ,
                  },
                  stock_ledger: {
                    id: '',
                    uuid: item?.stock_ledger?.uuid,
                    ledger: item?.stock_ledger?.ledger 
                  },
               };
              dispatch(approveStock(obj)).then((data) => {                
                if (data?.payload?.data?.success) {
                  fetchList(stockListFilters);
                  setShow(!show);
                  setItem({});
                }
              });
            }}
          >
            Approve
          </Button>
        </Box>
      </MuiDialog>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default StockEntryTable;
