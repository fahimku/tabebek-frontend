import { Box, IconButton, MenuItem, Typography } from '@mui/material';
import React, { useEffect, useState } from 'react';
import { StyledDataTable } from 'src/services/shared/sharedStyle';
import MoreVertIcon from '@mui/icons-material/MoreVert';
import DropDown from 'src/components/ui/DropDown';
import { DeleteDocBreakTime, ViewBreakTime, deleteUserBreaks } from '../config/BreakTimeApi';
import { useDispatch } from 'react-redux';
import MuiModal from 'src/components/ui/MuiModal';
import { t } from 'i18next';
import DataTable from 'react-data-table-component';
import { customStyles } from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { handleEditObject, handleUpdateDocBreakTime } from '../config/BreakTimeSlice';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination from 'src/components/ui/DataTablePagination';
import { useSelector } from 'react-redux';
import moment from 'moment';
import { fTimeString } from 'src/utils/formatTime';

const DocBreakTimeTable = ({ selectedItem }) => {
  const tableColums = [
    {
      name: 'Start Time',
      sortable: false,
      cell: (row) => fTimeString(row?.start_time) || '-',
      selector: (row) => row?.start_time || '-',
    },
    {
      name: 'End Time',
      sortable: false,
      cell: (row) => fTimeString(row?.end_time) || '-',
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
      dispatch(deleteUserBreaks(row?.id)).then(() => {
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
    // dispatch(handleEditObject(row));
    dispatch(ViewBreakTime(row?.id));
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

const BreakTimeTable = ({ fetchList, setIsEdit, loading, totalRows, handlePerRowsChange, handlePageChange }) => {
  const dispatch = useDispatch();
  const { breakTimeList } = useSelector((s) => s.BreakTimeSlice);

  const handleEdit = (row) => {
    setIsEdit(true);
    dispatch(ViewBreakTime(row?.id));
  };

  const tableColums = [
    {
      name: 'Practitioner',
      sortable: false,
      cell: (row) => row?.staff_information?.name || '-',
      cell: (row) => {
        return (
          <Box className="styledLink" onClick={() => handleEdit(row)}>
            {row?.staff_information?.name || ''}
          </Box>
        );
      },
      selector: (row) => row?.staff_information?.name || '-',
    },
    {
      name: 'Start Date',
      sortable: false,
      cell: (row) => moment(row?.start_date).format('DD-MM-YYYY') || '-',
      selector: (row) => moment(row?.start_date).format('DD-MM-YYYY') || '-',
    },
    {
      name: 'End Date',
      sortable: false,
      cell: (row) => moment(row?.end_date).format('DD-MM-YYYY') || '-',
      selector: (row) => moment(row?.end_date).format('DD-MM-YYYY') || '-',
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
        data={breakTimeList || []}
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
