import React, { useEffect, useState } from 'react';
import { t } from 'i18next';

import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteClassification } from '../../config/BusinessUnitApi';
import { useDispatch } from 'react-redux';
import { handleBUClassification } from '../../config/BusinessUnitSlice';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { useParams } from 'react-router-dom';

const TableAction = ({ selectedItem, fetchData }) => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteClassification(
        {
          id: selectedItem?.id,
          obj: { 
            classification_name : selectedItem?.classification_information?.name ,
            business_unit_id : id
          }
        }
      )).then(() => {
        fetchData();
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    setMenu(null);
    dispatch(
      handleBUClassification({
        check: 'edit',
        selectedItem,
      })
    );
  };

  const handleDelete = () => {
    setMenu(null);
    setOpenDelete(true);
  };
  return (
    <>
      <IconButton onClick={(event) => setMenu(event.currentTarget)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="11rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
        </DropDown>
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

const BUClassificationTable = ({ tableData, fetchData }) => {
  const dispatch = useDispatch();
  const handleEdit = (row) => {
    dispatch(
      handleBUClassification({
        check: 'edit',
        selectedItem:row
      })
    );
  }
  const tableColums = [
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => <Box className="styledLink" onClick={() => handleEdit(row)} >
        {row?.classification_information?.name || "-"}
      </Box>,
    },
    {
      name: 'Sub Classifications',
      sortable: false,
      omit: false,
      selector: (row) => row?.sub_classification?.map((i) => i?.name)?.toString(),
    },
    {
      name: 'Action',
      cell: (row) => <TableAction size="small" selectedItem={row} fetchData={fetchData} />,
      allowOverflow: true,
      button: true,
    },
  ];

  return (
    <>
      <DataTable
        columns={tableColums}
        data={tableData}
        pagination
        paginationComponent={DataTablePagination}
        direction="auto"
        fixedHeaderScrollHeight="75vh"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        customStyles={customStyles}
      />
    </>
  );
};

export default BUClassificationTable;
