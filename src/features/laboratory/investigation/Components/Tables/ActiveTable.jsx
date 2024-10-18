import React, { useEffect, useState } from 'react';
import { Box, Checkbox, IconButton, MenuItem, Typography } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { deleteProduct } from '../../configs/ProductCategoryApi';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DataTable from 'react-data-table-component';
import i18n from 'src/i18n/i18n';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import DropDown from 'src/components/ui/DropDown';
import { Link, useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { DeleteInvestigation } from 'src/features/laboratory/config/LaboratorySettingApi';
import { fNumber } from 'src/utils/formatNumber';

export default function ActiveTable({ loading, totalRows, setPage, page, rowsPerPage, setRowsPerPage, fetchList }) {
  const { investigationList } = useSelector((state) => state.LaboratorySettingSliceSlice);
  
  const [clmn, setClmn] = useState(0);
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const dispatch = useDispatch();

  const Actions = ({ row, fetchList }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const [isConfirm, setIsConfirm] = useState(false);
    const [deleteID, setDeleteID] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
      if (isConfirm) {
        dispatch(DeleteInvestigation({ id: deleteID})).then(({ payload: { status } }) => {
          if (status) {
            fetchList();
            setIsConfirm(false);
            setDeleteID('');
          }
        });
      }
    }, [isConfirm]);

    return (
      <div>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                navigate(`/laboratory/edit-investigation/${row?.id}`);
                setMenu(null);
              }}
            >
              Edit
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                setDeleteID(row.id);
                setMenu(null);
              }}
            >
              Delete
            </MenuItem>
          </DropDown>
        )}
        {openDelete && (
          <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
            <Typography align="center">{t('delete_confirmation_msg')}</Typography>
          </MuiModal>
        )}
      </div>
    );
  };

  const tableColumns = [
    {
      name: 'Code',
      sortable: false,
      selector: (row) => (
        <Link className="styledLink" to={`/laboratory/edit-investigation/${row?.id}`}>
          {`INVG - ${row?.code}`}
        </Link>
      ),
      minWidth: '6.5rem',
    },
    {
      name: 'Name',
      sortable: false,
      selector: (row) => row['title'] || '-',
      minWidth: '6.5rem',
    },
    {
      name: 'Other Name',
      sortable: false,
      selector: (row) => row['sub_title'] || '-',
      minWidth: '7rem',
    },
    {
      name: 'Unit Type',
      sortable: false,
      selector: (row) => row?.unit_type_information?.title || '-',
      minWidth: '6.5rem',
    },   
    {
      name: 'Lab Test',
      sortable: false,
      selector: (row) => row?.lab_test_information?.title || '-',
      minWidth: '6.5rem',
    },  
    {
      name: 'Sample Type',
      sortable: false,
      selector: (row) => row?.sample_type_information?.title || '-',
      minWidth: '7.5rem',
    }, 
    {
      name: 'Specimen Storage',
      sortable: false,
      selector: (row) => <span title={row?.specimen_storage_information?.title }>{row?.specimen_storage_information?.title || '-'}</span>,
      minWidth: '10rem',
    }, 
    {
      name: 'Status',
      sortable: false,
      selector: (row) => row?.status ? "Active" : "In-Active" || '-',
      minWidth: '6.5rem',
    },
    {
      name: 'Price',
      sortable: false,
      selector: (row) => fNumber(row?.price) || '-',
      minWidth: '6.5rem',
    },
    {
      name: 'Discount',
      sortable: false,
      selector: (row) => fNumber(row?.max_discount) || '0',
    },
    {
      name: 'Discount Amount',
      sortable: false,
      selector: (row) => fNumber(row?.max_discount_amount) || '0',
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
      cell: (row) => <Actions {...{ row }} fetchList={fetchList} />,
      allowOverflow: true,
      button: true,
      width: '3.5rem',
    },
  ];

  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));
  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  return (
    <>
      {clmn !== -1 && (
        <DataTable
          columns={visibleColumns} 
          data={investigationList?.data}
          pagination
          progressPending={loading}
          paginationComponent={CustomTablePagination}
          progressComponent={<LinearIndeterminate />}
          paginationServer
          paginationPerPage={rowsPerPage}
          paginationTotalRows={totalRows}
          onChangeRowsPerPage={(newPerPage, _) => {
            setPage(0);
            setRowsPerPage(newPerPage);
          }}
          onChangePage={(page) => {
            setPage(page - 1);
          }}
          direction="auto"
          fixedHeaderScrollHeight="600px"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          highlightOnHover
          pointerOnHover
          customStyles={customStyles}
        />
      )}
       <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={['Code', 'Name', 'Price','Status']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
}
