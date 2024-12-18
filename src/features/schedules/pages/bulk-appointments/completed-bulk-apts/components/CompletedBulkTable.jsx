import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';

import { useMemo } from 'react';
import UpdateBulkApptModal from './OldUpdateBulkApptModal';
import ViewBulkCompletedModal from '../../components/ViewBulkCompletedModal';
import { ViewBulkAppointment } from '../../config/BulkAppointmentApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import BulkPrint from '../../components/BulkPrint';
import { useDispatch } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';
import { Box, IconButton, Tooltip } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import i18next from 'i18next';
import ActionComplete from './ActionComplete';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CompleteAccordionDetails from './AccordionDetails';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { t } from 'i18next';
import moment from 'moment';

const isExpiredSO = (row) => {
  const now = moment();
  const endOfExpiryDate = moment(row?.so_expiry_date).endOf('day');
  return endOfExpiryDate.isBefore(now);
};

const BulkPrintComp = ({ row }) => {
  const dispatch = useDispatch();
  const [printAbleBulk, setPrintAbleBulk] = useState({});
  const handleOpenPreview = useCallback((selectedId) => {
    dispatch(ViewBulkAppointment(selectedId))
      .unwrap()
      .then(({ data }) => {
        if (data?.success) setPrintAbleBulk(data?.data);
      });
  }, []);
  return (
    <InvoiceToolbar handleOpen={() => handleOpenPreview(row?.id)}>
      <BulkPrint bulkData={printAbleBulk} />
    </InvoiceToolbar>
  );
};

const CompletedBulkTable = ({
  tableData,
  filters,
  loading,
  totalRows,
  handlePerRowsChange,
  handlePageChange,
  fetchList,
}) => {
  const [omittedColumns, setOmittedColumns] = useState([
    'SO Expiry Date',
    'Credit note qty.',
    'Sub Speciality',
    'No. Of Sessions',
  ]);
  const [open, setOpen] = useState(false);

  const tableColums = [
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
      // selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
      selector: (row) => (row?.appointment_date ? getDateFormate(new Date(row?.appointment_date)) : '-'),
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
      name: 'Practitioner',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.staff_information?.name || '-'} />,

      fixed: true,
    },
    {
      name: 'Speciality',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.bu_speciality_information?.name || '-'} />,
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
      name: 'Bill Type',
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.patient_type || '-'} />,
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
      selector: (row) => row?.quantity || 0,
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

      cell: (row) => (
        <>
          <BulkPrintComp row={row} />
          <ActionComplete selectedItem={row} fetchList={fetchList} isDisabled={isExpiredSO(row)} />
        </>
      ),
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <CompleteAccordionDetails selectedItem={data} />, [tableData]);

  const handleCheckboxChange = (columnName) => {
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };
  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  // const tableColums = useMemo(
  //   () => [
  //     {
  //       name: 'Invoice No.',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) =>
  //         row?.invoice_information
  //           ? row?.invoice_information?.invoice_number
  //             ? `INV-${row?.invoice_information?.invoice_number}`
  //             : `PR-${row?.invoice_information?.performa_number}`
  //           : '-',
  //     },
  //     {
  //       name: 'Service Order No.',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) =>
  //         row?.service_order_information
  //           ? row?.service_order_information?.order_number
  //             ? `SO-${row?.service_order_information?.order_number}`
  //             : `SO-${row?.service_order_information?.draft_number}`
  //           : '-',
  //     },
  //     {
  //       name: 'Date',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => (row?.bulk_created_date ? getDateFormate(new Date(row?.bulk_created_date)) : '-'),
  //     },
  //     {
  //       name: 'Patient',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => (
  //         <Tooltip
  //           placement="left"
  //           title={`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
  //             row?.patient_information?.family_name || ''
  //           } `}
  //         >
  //           <span>{`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
  //             row?.patient_information?.family_name || ''
  //           } `}</span>
  //         </Tooltip>
  //       ),
  //       // selector: (row) =>
  //       //   `${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
  //       //     row?.patient_information?.family_name || ''
  //       //   } `,
  //       fixed: true,
  //     },
  //     {
  //       name: 'Code',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.service_information?.code || '-',
  //       fixed: true,
  //     },
  //     {
  //       name: 'Description',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) =>
  //         row?.service_information[i18next.dir() === 'ltr' ? 'english_description' : 'arabic_description'] || '-',
  //       fixed: true,
  //     },
  //     {
  //       name: 'No. Of Sessions',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.service_information?.no_of_session || '-',
  //     },
  //     {
  //       name: 'qty.',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.service_information?.quantity || 0,
  //     },
  //     {
  //       name: 'Credit note qty.',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.service_information?.credit_note_qty || 0,
  //     },
  //     {
  //       name: 'total count',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.bulkCount?.total_count || 0,
  //     },
  //     {
  //       name: 'consumed count',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.bulkCount?.consumed_count || 0,
  //     },
  //     {
  //       name: 'remaining qty',
  //       sortable: false,
  //       omit: false,
  //       selector: (row) => row?.bulkCount?.remaining_qty || 0,
  //     },
  //     {
  //       name: 'Action',
  //       cell: (row) => (
  //         <>
  //           <BulkPrintComp row={row} />
  //           <ActionComplete selectedItem={row} fetchList={fetchList} />
  //         </>
  //       ),
  //     },
  //   ],
  //   []
  // );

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
            customStyles={customStyles}
            expandableRows
            expandableRowsComponent={ExpandedComponent}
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

export default CompletedBulkTable;
