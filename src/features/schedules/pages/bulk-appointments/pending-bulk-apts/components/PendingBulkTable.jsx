import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import { useMemo } from 'react';
import MuiIcon from 'src/components/ui/MuiIcon';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { getDateFormate } from 'src/constants/helper';
import { Box, IconButton } from '@mui/material';
import i18next, { t } from 'i18next';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import PendingAccordionDetails from './AccordionDetails';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';

const disableIcon = (
  <MuiIcon
    statusImage={
      <AddBoxIcon
        sx={{
          fill: (t) => `${t.palette.grey[300]} !important`,
        }}
      />
    }
  />
);

const PendingBulkTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([
    'SO Expiry Date',
    'Credit note qty.',
    'Sub Speciality',
    'No. Of Sessions',
  ]);
  const navigate = useNavigate();

  const isExpiredSO = (row) => {
    const now = moment();
    const endOfExpiryDate = moment(row?.so_expiry_date).endOf('day');
    return endOfExpiryDate.isBefore(now);
  };

  const tableColums = useMemo(
    () => [
      {
        name: 'SO No.',
        sortable: false,
        omit: false,
        selector: (row) =>
          row?.order_number
            ? row?.order_number?.order_number
              ? `SO-${row?.order_number}`
              : `SO-${row?.order_number}`
            : '-',
      },
      {
        name: 'Date',
        sortable: false,
        omit: false,
        selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
      },
      {
        name: t('SO Expiry Date'),
        sortable: false,
        cell: (row) => {
          var dValue = (
            <Box className={isExpiredSO(row) ? 'blinking styledLink' : 'styledLink'}>
              {row?.so_expiry_date ? moment(row?.so_expiry_date).format('DD-MM-YYYY') : 'N/A'}
            </Box>
          );
          return <CustomTableCell value={dValue} />;
        },
        selector: (row) => (row?.so_expiry_date ? moment(row?.so_expiry_date).format('DD-MM-YYYY') : 'N/A'),
      },
      {
        name: 'Patient',
        sortable: false,
        omit: false,
        cell: (row) => (
          <CustomTableCell
            value={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
              row?.patient_information?.family_name || ''
            } `}
          />
        ),

        fixed: true,
      },
      {
        name: 'Code',
        sortable: false,
        omit: false,
        selector: (row) => (row?.service_information?.code ? 'SER-' + row?.service_information?.code : '-'),
      },
      {
        name: 'Description',
        sortable: false,
        omit: false,
        selector: (row) =>
          row?.service_information[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
        cell: (row) => (
          <CustomTableCell
            value={
              row?.service_information[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-'
            }
          />
        ),
      },
      {
        name: 'Doctor',
        sortable: false,
        omit: false,
        cell: (row) => (
          <CustomTableCell
            value={
              (row?.practitioners && row?.practitioners.length > 0 && row?.practitioners[0]?.staff_information?.name) ||
              '-'
            }
          />
        ),

        fixed: true,
      },
      {
        name: 'Speciality',
        sortable: false,
        omit: false,
        cell: (row) => (
          <CustomTableCell
            value={
              (row?.practitioners &&
                row?.practitioners.length > 0 &&
                row?.practitioners[0]?.speciality_information?.name) ||
              '-'
            }
          />
        ),
        fixed: true,
      },
      {
        name: 'Sub Speciality',
        sortable: false,
        omit: false,
        cell: (row) => (
          <CustomTableCell
            value={
              (row?.practitioners &&
                row?.practitioners.length > 0 &&
                row?.practitioners[0]?.sub_speciality_information?.name) ||
              '-'
            }
          />
        ),
        fixed: true,
      },
      {
        name: 'Bill Type',
        sortable: false,
        omit: false,
        cell: (row) => <CustomTableCell value={row?.bill_type || '-'} />,
        fixed: true,
      },
      {
        name: 'No. Of Sessions',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.no_of_session || '-',
      },
      {
        name: 'Qty',
        sortable: false,
        omit: false,
        selector: (row) => row?.unallocate_qty || 0,
      },
      {
        name: 'Credit note qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.credit_note_qty || 0,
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
        // cell: (row) =>
        //   Number(row?.quantity || 0) - Number(row?.service_information?.credit_note_qty || 0) !== 0 ? (
        //     <CreateBulkApptModal selectedItem={row} fetchList={fetchList} />
        //   ) : (
        //     disableIcon
        //   ),
        cell: (row) => (
          <IconButton
            disabled={isExpiredSO(row)}
            onClick={() => {
              // dispatch(handleCreateBulkPendingSelectedItem(row));
              const state = { createSelectedItem: row };
              navigate('/bulk-appointment-create', { state });
            }}
          >
            <AddBoxIcon />
          </IconButton>
        ),
        allowOverflow: true,
        button: true,
      },
    ],
    []
  );

  const ExpandedComponent = useCallback(({ data }) => <PendingAccordionDetails selectedItem={data} />, [tableData]);
  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <Box>
        {filters}
        <Box mt={1}>
          <DataTable
            title={''}
            columns={visibleColumns}
            data={tableData}
            pagination
            paginationServer
            paginationTotalRows={totalRows}
            paginationComponent={DataTablePagination}
            progressPending={loading}
            progressComponent={<LinearIndeterminate />}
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
            pointerOnHover
            expandableRows
            expandableRowsComponent={ExpandedComponent}
            customStyles={customStyles}
          />
        </Box>
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['No.', 'Comment', 'Create Date', 'Created By']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PendingBulkTable;
