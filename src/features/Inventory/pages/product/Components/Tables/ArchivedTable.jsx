import React, { useEffect, useState } from 'react';
import { IconButton, MenuItem, Typography } from '@mui/material';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { deleteProduct, restoreProduct } from '../../configs/ProductCategoryApi';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import DataTable from 'react-data-table-component';
import i18n from 'src/i18n/i18n';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import ReplayIcon from '@mui/icons-material/Replay';

export default function ActiveTable({ loading, totalRows, setPage, page, rowsPerPage, setRowsPerPage, fetchList }) {
  const { inventoryProducts } = useSelector((s) => s.InventoryProductsSlice);
  const [isConfirm, setIsConfirm] = useState(false);
  const [deleteID, setDeleteID] = useState('');
  const dispatch = useDispatch();

  const tableColumns = [
    // {
    //   name: 'Product Code',
    //   sortable: false,
    //   omit: false,
    //   selector: (row) => row['product_code'] || '-',
    // },
    {
      name: 'SKU',
      sortable: false,
      omit: false,
      selector: (row) => row['product_sku'],
    },
    {
      name: 'Product Name',
      sortable: false,
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'product_name' : 'other_name'],
    },
    {
      name: 'Category Name',
      sortable: false,
      omit: false,
      selector: (row) =>
        row?.category_information
          ? row?.category_information?.code +
            ' - ' +
            row?.category_information[i18n.dir() === 'ltr' ? 'name' : 'other_name']
          : '-',
    },
    {
      name: 'Unit Type',
      sortable: false,
      omit: false,
      selector: (row) => row?.unit_type_information[i18n.dir() === 'ltr' ? 'unit_type' : 'unit_type_arabic'],
    },
    {
      name: 'Buying Price',
      sortable: false,
      omit: false,
      selector: (row) => row['buying_price'],
    },
    {
      name: 'Selling Price',
      sortable: false,
      omit: false,
      selector: (row) => row['selling_price'],
    },
    {
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row['qty'],
    },

    {
      name: 'Bying Price',
      sortable: false,
      omit: false,
      selector: (row) => row['buying_price'],
    },
    {
      name: 'Inventory item',
      sortable: false,
      omit: false,
      selector: (row) => row['buying_price'],
    },
    {
      name: 'POS',
      sortable: false,
      omit: false,
      selector: (row) => row['buying_price'],
    },

    {
      name: 'Action',
      cell: (row) => <Actions {...{ row }} />,
      allowOverflow: true,
      button: true,
      width: '3.5rem',
    },
  ];

  useEffect(() => {
    if (isConfirm) {
      dispatch(deleteProduct({ id: deleteID, type: 1 })).then(({ payload: { status } }) => {
        if (status) {
          fetchList();
          setIsConfirm(false);
          setDeleteID('');
        }
      });
    }
  }, [isConfirm]);

  const Actions = ({ row }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const navigate = useNavigate();

    return (
      <div>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreIcon color="primary" />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                dispatch(restoreProduct(row.id)).then(() => {
                  fetchList();
                });
                setMenu(null);
              }}
            >
              <ReplayIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> restore
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                setDeleteID(row.id);
                setMenu(null);
              }}
            >
              <DeleteOutlineOutlinedIcon style={{ color: 'gray', paddingRight: '0.3125rem' }} size="sm" /> Delete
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
  return (
    <DataTable
      columns={tableColumns}
      data={inventoryProducts}
      pagination
      progressPending={loading}
      paginationComponent={CustomTablePagination}
      progressComponent={<LinearIndeterminate />}
      paginationServer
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
  );
}
