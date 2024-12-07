import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { Box, IconButton, Typography } from '@mui/material';
import { dataTableStyle, HtmlTooltip } from 'src/services/shared/sharedStyle';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useDispatch } from 'react-redux';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';
import { t } from 'i18next';
// import SOTableAction from './SalesTableAction';
import { handleStatus } from 'src/features/billing-new/service-orders/service-order-table';
import SalesOrderAccordion from './SalesOrderAccordion';

const SalesOrderTable = ({ tableData, loading, totalRows, handlePageChange, handlePerRowsChange }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { roleHasPermissionList } = useSelector((state) => state.AuthSlice);
  const { billing_service_order } = roleHasPermissionList;

  const [omittedColumns, setOmittedColumns] = useState([]);
  const [open, setOpen] = useState(false);

  // const handleNavigate = (row) => {
  //   if (billing_service_order?.edit && row?.status === 'Draft') {
  //     navigate(`/billing/update-service-order/${row?.id}`, {
  //       state: {
  //         isView: false,
  //         status: row?.status,
  //         billType: row?.bill_type,
  //       },
  //     });
  //   }
  //   if (billing_service_order?.view && row?.status !== 'Draft') {
  //     navigate(`/billing/view-service-order/${row?.id}`, {
  //       state: {
  //         isView: true,
  //         status: row?.status,
  //       },
  //     });
  //   }
  // };

  const tableColums = [
    {
      name: t('no'),
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box
            className="styledLink"
            //  onClick={() => handleNavigate(row)}
          >
            {row?.order_number ? `Order - ${row?.order_number}` : `DRFT - ${row?.draft_number}` || '-'}
          </Box>
        );
      },
    },
    {
      name: t('date'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.create_date ? moment(row?.create_date).format('DD-MM-YYYY') : '-'),
      // selector: (row) => Changed by bagicha sir
      //   row?.appt_class_information?.appointment_date
      //     ? getDateFormate(new Date(row?.appt_class_information?.appointment_date))
      //     : '-',
    },
    {
      name: t('appt_id'),
      sortable: false,
      omit: false,
      cell: (row) => row?.appt_class_information?.appointment_id || '-',
      selector: (row) => row?.appt_class_information?.appointment_id,
    },
    {
      name: t('qty'),
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || '-',
    },
    {
      name: t('patient'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <HtmlTooltip
            title={
              <Typography variant="caption" color="inherit">
                {t('go_to_file')}
              </Typography>
            }
          >
            <Box
              className="styledLink"
              onClick={() => {
                navigate(`/patient/update/${row?.patient_id}`);
              }}
            >
              {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${
                row?.patient_information?.middle_name || ''
              } ${row?.patient_information?.family_name || ''} `}
            </Box>
          </HtmlTooltip>
        );
        return <CustomTableCell value={iValue} />;
      },
    },
    {
      name: t('practitioner'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={`${row?.practitioners?.map((i) => i?.name)?.toString() || ''} `} />,
    },
    {
      name: t('bill_type'),
      sortable: false,
      omit: false,
      cell: (row) => row?.bill_type,
      selector: (row) => row?.bill_type,
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: t('order_type'),
      sortable: false,
      omit: false,
      cell: (row) => (row?.so_section ? row?.so_section : 'Single'),
      selector: (row) => (row?.so_section ? row?.so_section : 'Single'),
      style: {
        minWidth: '0 !important',
      },
    },
    {
      name: t('status'),
      sortable: false,
      omit: false,
      cell: (row) => handleStatus(row?.status) || '',
      style: {
        minWidth: '0 !important',
      },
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
      // cell: (row) => <SOTableAction row={row} />,
      allowOverflow: true,
      button: true,
    },
  ];

  const ExpandedComponent = useCallback(({ data }) => <SalesOrderAccordion selectedItem={data} />, [tableData]);

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const visibleColumns = tableColums.filter((column) => !omittedColumns?.includes(column?.name));

  return (
    <>
      <DataTable
        title=""
        columns={visibleColumns}
        data={tableData}
        pagination
        progressPending={loading}
        paginationComponent={DataTablePagination}
        progressComponent={<LinearIndeterminate />}
        paginationServer
        paginationTotalRows={totalRows}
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
        expandableRows
        expandableRowsComponent={ExpandedComponent}
        pointerOnHover
        customStyles={dataTableStyle}
      />
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={[t('no'), t('date'), t('appt_id'), t('patient'), t('bill_type')]}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default SalesOrderTable;
