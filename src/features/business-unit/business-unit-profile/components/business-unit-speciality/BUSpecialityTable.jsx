import React, { useEffect, useState } from 'react';
import { t } from 'i18next';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import DataTable from 'react-data-table-component';
import { IconButton, MenuItem, Typography } from '@mui/material';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import MuiModal from 'src/components/ui/MuiModal';
import { DeleteSpeciality } from '../../config/BusinessUnitApi';
import { useDispatch } from 'react-redux';
import { handleBUSpeciality } from '../../config/BusinessUnitSlice';

const TableAction = ({ selectedItem, fetchData }) => {
  const dispatch = useDispatch();
  const [menu, setMenu] = useState(null);
  const [isConfirm, setIsConfirm] = useState(false);
  const [openDelete, setOpenDelete] = useState(false);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteSpeciality(selectedItem?.id)).then(() => {
        fetchData();
        setIsConfirm(false);
        setOpenDelete(false);
      });
    }
  }, [isConfirm]);

  const handleEdit = () => {
    setMenu(null);
    dispatch(
      handleBUSpeciality({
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

const BUSpecialityTable = ({ tableData, fetchData }) => {
  const tableColums = [
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.speciality_name || '-',
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      omit: false,
      selector: (row) => row?.sub_specialities?.map((i) => i?.name)?.toString() || '-',
    },
    {
      name: 'Classification',
      sortable: false,
      omit: false,
      selector: (row) => row?.classification?.name || '-',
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
        paginationComponent={CustomTablePagination}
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

export default BUSpecialityTable;
