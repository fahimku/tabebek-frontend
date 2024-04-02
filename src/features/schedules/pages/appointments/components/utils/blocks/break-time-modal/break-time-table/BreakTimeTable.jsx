import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { DeleteDocBreakTime } from '../config/DocBreakTimeApi';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleUpdateDocBreakTime } from '../config/DocBreakTimeSlice';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';

const DocBreakTimeTable = ({ selectedItem }) => {
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,
      cell: (row) => row?.start_time || '-',
      selector: (row) => row?.start_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      cell: (row) => row?.end_time || '-',
      selector: (row) => row?.end_time || '-',
    },
    {
      name: 'Reason',
      sortable: false,
      cell: (row) => row?.reason || '-',
      selector: (row) => row?.reason || '-',
    },
  ];

  return (
    <>
      <Box
        sx={{
          padding: '1rem',
        }}
      >
        <StyledDataTable
          title=""
          columns={tableColums}
          data={selectedItem?.break_time}
          direction="auto"
          responsive
          subHeaderAlign="right"
          subHeaderWrap
          fixedHeader
          dense
          highlightOnHover
          pointerOnHover
        />
      </Box>
    </>
  );
};

const BreakTimeTableAction = ({ row, fetchList, setIsEdit }) => {
  const dispatch = useDispatch();

  const [openDelete, setOpenDelete] = useState(false);
  const [isConfirm, setIsConfirm] = useState(false);
  const [menu, setMenu] = useState(null);

  useEffect(() => {
    if (isConfirm) {
      dispatch(DeleteDocBreakTime(row?.id)).then(() => {
        // handleReset();
        fetchList();
      });
    }
  }, [isConfirm]);

  const handleMenu = (event) => {
    setMenu(event.currentTarget);
  };

  const handleEdit = () => {
    setMenu(null);
    setIsEdit(true);
    console.log(1);
    dispatch(
      handleUpdateDocBreakTime({
        check: 'edit',
        breakObj: row,
      })
    );
  };
  const handleDelete = () => {
    setOpenDelete(true);
    setMenu(null);
  };
  return (
    <>
      <IconButton onClick={(event) => handleMenu(event)}>
        <MoreVertIcon />
      </IconButton>
      {menu && (
        <DropDown ddlist={[]} ddWidth="7rem" control={menu} setcontrol={setMenu}>
          <MenuItem onClick={() => handleEdit()}>Edit</MenuItem>
          <MenuItem onClick={() => handleDelete()}>Delete</MenuItem>
        </DropDown>
      )}

      <MuiModal size="xs" open={openDelete} close={() => setOpenDelete(false)} isdelete={setIsConfirm}>
        <Typography align="center">{t('delete_confirmation_msg')}</Typography>
      </MuiModal>
    </>
  );
};

const BreakTimeTable = ({
  tableData,
  fetchList,
  setIsEdit,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
}) => {
  const tableColums = [
    {
      name: 'Date',
      sortable: false,
      cell: (row) => row?.break_date || '-',
      selector: (row) => row?.break_date || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      cell: (row) => row?.user_information?.name || '-',
      selector: (row) => row?.user_information?.name || '-',
    },
    {
      name: 'Speciality',
      sortable: false,
      cell: (row) => row?.speciality_information?.name || '-',
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Sub Speciality',
      sortable: false,
      cell: (row) => row?.speciality_information?.name || '-',
      selector: (row) => row?.speciality_information?.name || '-',
    },
    {
      name: 'Practitioner',
      sortable: false,
      cell: (row) => row?.user_information?.name || '-',
      selector: (row) => row?.user_information?.name || '-',
    },
    {
      name: 'Action',
      cell: (row) => <BreakTimeTableAction row={row} fetchList={fetchList} setIsEdit={setIsEdit} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = ({ data }) => <DocBreakTimeTable selectedItem={data} />;

  return (
    <>
      <DataTable
        title=""
        columns={tableColums}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
        onChangeRowsPerPage={handlePerRowsChange}
        onChangePage={handlePageChange}
        direction="auto"
        responsive
        subHeaderAlign="right"
        subHeaderWrap
        fixedHeader
        highlightOnHover
        pointerOnHover
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        customStyles={customStyles}
      />
    </>
  );
};

export default BreakTimeTable;
