import React, { useCallback } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import CustomTablePagination from 'src/features/billing/blocks/invoice-blocks/invoice-table/CustomTablePagination';
import { useMemo } from 'react';
import MuiIcon from 'src/components/ui/MuiIcon';
import AddBoxIcon from '@mui/icons-material/AddBox';
import CreateBulkApptModal from './CreateBulkApptModal';
import { getDateFormate } from 'src/constants/helper';
import { Box, Tooltip } from '@mui/material';
import i18next from 'i18next';
import { CustomTableCell } from 'src/components/ui/DataTablePagination';
import PendingAccordionDetails from './AccordionDetails';

const disableIcon = (
  <MuiIcon
    statusImage={
      <AddBoxIcon
        sx={{
          fill: (t) => `${t.palette.gray.light} !important`,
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
  const tableColums = useMemo(
    () => [
      {
        name: 'Service Order No.',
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
        selector: (row) => row?.service_information?.code || '-',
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
        cell: (row) => <CustomTableCell value={row?.staff_information?.name || '-'} />,

        fixed: true,
      },
      {
        name: 'Speciality',
        sortable: false,
        omit: false,
        cell: (row) => <CustomTableCell value={row?.speciality_information?.name || '-'} />,
        fixed: true,
      },
      {
        name: 'Sub Speciality',
        sortable: false,
        omit: false,
        cell: (row) => <CustomTableCell value={row?.sub_speciality_information?.name || '-'} />,
        fixed: true,
      },

      {
        name: 'No. Of Sessions',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.no_of_session || '-',
      },
      {
        name: 'qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.allocate_qty || 0,
      },
      {
        name: 'Credit note qty.',
        sortable: false,
        omit: false,
        selector: (row) => row?.service_information?.credit_note_qty || 0,
      },
      {
        name: 'Action',
        cell: (row) =>
          Number(row?.quantity || 0) - Number(row?.service_information?.credit_note_qty || 0) !== 0 ? (
            <CreateBulkApptModal selectedItem={row} fetchList={fetchList} />
          ) : (
            disableIcon
          ),
        allowOverflow: true,
        button: true,
      },
    ],
    []
  );

  const ExpandedComponent = useCallback(({ data }) => <PendingAccordionDetails selectedItem={data} />, [tableData]);

  return (
    <>
      {filters}
      <Box pt={1}>
        <DataTable
          title={''}
          columns={tableColums}
          data={tableData}
          pagination
          paginationServer
          paginationTotalRows={totalRows}
          paginationComponent={CustomTablePagination}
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
    </>
  );
};

export default PendingBulkTable;
