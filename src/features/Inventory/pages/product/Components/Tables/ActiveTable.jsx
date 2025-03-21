import React, { useEffect, useState } from 'react';
import { Box, Checkbox, IconButton, LinearProgress, ListItemIcon, ListItemText, MenuItem, Typography, useTheme } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import { t } from 'i18next';
import { useDispatch, useSelector } from 'react-redux';
import { LinearIndeterminate } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { deleteProduct } from '../../configs/ProductCategoryApi';

import DataTable from 'react-data-table-component';
import i18n from 'src/i18n/i18n';
import { MoreIcon } from 'src/services/shared/sharedStyle';
import DropDown from 'src/components/ui/DropDown';
import { useNavigate } from 'react-router-dom';
import MuiModal from 'src/components/ui/MuiModal';
import MuiDialog from 'src/components/form/MuiDialog';

import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import Label from 'src/components/Label';
import { sentenceCase } from 'change-case';

export default function ActiveTable({ loading, totalRows, setPage, page, rowsPerPage, setRowsPerPage, fetchList }) {
  const { inventoryProducts } = useSelector((s) => s.InventoryProductsSlice);
  const [isConfirm, setIsConfirm] = useState(false);
  const [deleteID, setDeleteID] = useState('');
  const [clmn, setClmn] = useState(0);
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();
  const theme = useTheme();
  const navigate = useNavigate();
  const [omittedColumns, setOmittedColumns] = useState([
    t("generic_name"),
    t("sku"),
    t("category_name"),
    t("unit_type"),
    t('product_type'),
    t('valuation_method')
  ]);
  useEffect(() => {
    if (isConfirm) {
      dispatch(deleteProduct({ id: deleteID, type: 0 })).then(({ payload: { status } }) => {
        if (status) {
          fetchList();
          setIsConfirm(false);
          setDeleteID('');
        }
      });
    }
  }, [isConfirm]);

  const StockQty = ({ row }) => {
    return (
      <Box sx={{ display: "flex", flexDirection: "column", gap: 0.5 }} >
        <LinearProgress
          value={row?.qty}
          variant='determinate'
          sx={{
            height: 5,
            borderRadius: 3,
            width: "120px",
            backgroundColor: row?.qty === 0 ? t => t.palette.error.light : row?.qty > 0 && row?.qty <= 20 ? t => t.palette.warning.light : t => t.palette.primary.main,

          }}
        />
        <Typography variant='caption' >
          {row?.qty === 0 ? "out of Stock" : row?.qty > 0 && row?.qty <= 20 ? `${row?.qty} low stock` : `${row?.qty} in stock`}
        </Typography>
      </Box>
    )
  }

  const Actions = ({ row }) => {
    const [menu, setMenu] = useState(false);
    const [openDelete, setOpenDelete] = useState(false);
    const navigate = useNavigate();

    return (
      <div>
        <IconButton onClick={(event) => setMenu(event.currentTarget)}>
          <MoreIcon />
        </IconButton>
        {menu && (
          <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
            <MenuItem
              onClick={() => {
                navigate(`/services/product-edit/${row?.id}`);
                setMenu(null);
              }}
            >
              <ListItemIcon>
                <EditIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText> {t('edit')}</ListItemText>
            </MenuItem>
            <MenuItem
              onClick={() => {
                setOpenDelete(true);
                setDeleteID(row.id);
                setMenu(null);
              }}
            >
              <ListItemIcon>
                <DeleteIcon fontSize="small" />
              </ListItemIcon>
              <ListItemText> {t('delete')}</ListItemText>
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

  if (!localStorage.getItem('ProductActiveTableColumns')) {
    localStorage.setItem(
      'ProductActiveTableColumns',
      JSON.stringify({
        productSKU: false,
        sfdaCode: false,
        name: false,
        genericName: false,
        barcode: false,
        category: false,
        productCode: false,
        unitType: false,
        buyingPrice: false,
        sellingPrice: false,
        qty: false,
        mininumItemLevel: false,
        mininumOrderLevel: false,
        productType: false,
        valuationMethod: false,
      })
    );
  }

  // const isShowColumn = (val) => {
  //   const obj = JSON.parse(localStorage.getItem('ProductActiveTableColumns'));
  //   return obj[val];
  // };

  const hideShowTableColumns = (val) => {
    const obj = JSON.parse(localStorage.getItem('ProductActiveTableColumns'));
    obj[val] = !obj[val];
    localStorage.setItem('ProductActiveTableColumns', JSON.stringify(obj));
    setClmn(clmn + 1);
  };

  const tableColumns = [
    {
      name: t('code'),
      sortable: false,
      // minWidth: '100px',
      omit: false,
      selector: (row) => (row?.product_code ? 'PRDT - ' + row?.product_code : '-'),
      cell: (row) => (
        <CustomTableCell
          value={
            <Box className="styledLink" onClick={() => navigate(`/services/product-edit/${row?.id}`)}>
              {row?.product_code ? 'PRDT - ' + row?.product_code : '-'}
            </Box>
          }
        />
      ),
    },
    {
      name: t('product_name'),
      sortable: false,
      // minWidth: '200px',
      omit: false,
      selector: (row) => row[i18n.dir() === 'ltr' ? 'product_name' : 'other_name'] || '-',
      cell: (row) => <CustomTableCell value={row[i18n.dir() === 'ltr' ? 'product_name' : 'other_name'] || '-'} />,
    },
    {
      name: t('generic_name'),
      sortable: false,
      // minWidth: '200px',
      omit: false,
      selector: (row) => row['generic_name'] || '-',
      cell: (row) => <CustomTableCell value={row.generic_name || '-'} />,
    },
    {
      name: t('sku'),
      sortable: false,
      // minWidth: '200px',
      omit: false,
      selector: (row) => row['product_sku'] || '-',
      cell: (row) => <CustomTableCell value={row['product_sku'] || '-'} />,
    },

    {
      name: t('category_name'),
      sortable: false,
      // minWidth: '200px',
      omit: false,
      selector: (row) =>
        row?.category_information
          ? row?.category_information?.code +
          ' - ' +
          row?.category_information[i18n.dir() === 'ltr' ? 'name' : 'other_name']
          : '-',
      cell: (row) => (
        <CustomTableCell
          value={
            row?.category_information
              ? row?.category_information?.code +
              ' - ' +
              row?.category_information[i18n.dir() === 'ltr' ? 'name' : 'other_name']
              : '-'
          }
        />
      ),
    },
    {
      name: t('unit_type'),
      sortable: false,
      omit: false,
      // minWidth: '200px',
      selector: (row) => row?.unit_type_information[i18n.dir() === 'ltr' ? 'unit_type' : 'unit_type_arabic'] || '-',
      cell: (row) => (
        <CustomTableCell
          value={row?.unit_type_information[i18n.dir() === 'ltr' ? 'unit_type' : 'unit_type_arabic'] || '-'}
        />
      ),
    },
    {
      name: t('buying_price'),
      sortable: false,
      omit: false,
      selector: (row) => row['buying_price']?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',') || '0',
      cell: (row) => (
        <CustomTableCell value={row['buying_price']?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',') || '0'} />
      ),
    },
    {
      name: t('selling_price'),
      sortable: false,
      omit: false,
      selector: (row) => row['selling_price']?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',') || '0',
      cell: (row) => (
        <CustomTableCell
          value={row['selling_price']?.toString().replace(/(?<=\d)(?=(\d{3})+(\.\d+)?$)/g, ',') || '0'}
        />
      ),
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row['qty'] || '0',
    },
    {
      name: "Stock",
      sortable: false,
      omit: false,
      selector: row => <StockQty row={row} />,
      textAlign: "center"
      // width: "8rem",
    },
    {
      name: t('Mini. Item Level '),
      sortable: false,
      omit: false,
      selector: (row) => row['mininum_item_level'] || '0',
    },
    {
      name: t('Mini. Order Level'),
      sortable: false,
      omit: false,
      selector: (row) => row['mininum_order_level'] || '0',
    },
    {
      name: t('valuation_method'),
      sortable: false,
      omit: false,
      selector: (row) => row['valuation_method'] || '-',
      cell: (row) => <CustomTableCell value={row['valuation_method'] || '-'} />,
    },
    {
      name: t('product_type'),
      sortable: false,
      omit: false,
      minWidth: '150px',
      selector: (row) => row['product_type'] || '-',
      cell: (row) => <CustomTableCell value={row['product_type'] || '-'} />,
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
      cell: (row) => <Actions {...{ row }} />,
      allowOverflow: true,
      button: true,
      width: '3.5rem',
    },
  ];
  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  const visibleColumns = tableColumns.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        columns={visibleColumns}
        data={inventoryProducts}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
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

      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColumns}
        omittedColumns={omittedColumns}
        preDisabled={[t('code'), t('product_name')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
}
