import { Box, IconButton, Tooltip } from '@mui/material';
import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';

import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import SettingsIcon from '@mui/icons-material/Settings';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import moment from 'moment';
import PatientBalanceRptTableAccordion from './PatientBalanceRptTableAccordion';
import { GetPatientPendingInvReport } from 'src/features/reports/config/ReportsApi';
import { handlePatientBalanceInnerTable } from 'src/features/reports/config/ReportsSlice';
import { useDispatch } from 'react-redux';
import { getFixedAmount } from 'src/constants/helper';
import { useNavigate } from 'react-router-dom';
import { t } from 'i18next';

const PatientBalanceRptTable = ({ tableData, filters, loading, filtersPatientBalance }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([]);

  const tableColums = [
    {
      name: t('patient_mrn'),
      sortable: false,
      omit: false,
      selector: (row) => row?.patient_mrn || '-',
    },
    {
      name: t('patient_name'),
      sortable: false,
      omit: false,
      cell: (row) => {
        const iValue = (
          <Box
            className="styledLink"
            onClick={() => {
              navigate(`/patient/update/${row?.id}`);
            }}
          >
            {`${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `}
          </Box>
        );
        return (
          <Tooltip title="Go to file">
            <CustomTableCell value={iValue} />
          </Tooltip>
        );
      },
      selector: (row) => `${row?.first_name || ''} ${row?.middle_name || ''} ${row?.family_name || ''} `,
    },
    {
      name: t('id_iqama_no'),
      sortable: false,
      omit: false,
      cell: (row) => <CustomTableCell value={row?.iqama_id_no || '-'} />,
      selector: (row) => (
        <Tooltip placement="left" title={row?.iqama_id_no}>
          <span>{row?.iqama_id_no}</span>
        </Tooltip>
      ),
    },
    {
      name: t('phone_number'),
      sortable: false,
      omit: false,
      selector: (row) => row?.phone || '-',
    },
    {
      name: t('id_type'),
      sortable: false,
      omit: false,
      selector: (row) => row?.id_type || '-',
    },
    {
      name: t('gender'),
      sortable: false,
      omit: false,
      selector: (row) => row?.gender || '-',
    },
    {
      name: t('date_of_birth'),
      sortable: false,
      omit: false,
      selector: (row) => (row?.date_of_birth ? moment(row?.date_of_birth).format('DD-MM-YYYY') : '-'),
    },
    {
      name: t('bill_type'),
      sortable: false,
      omit: false,
      selector: (row) => row.bill_type || '-',
    },
    {
      name: t('nationality'),
      sortable: false,
      omit: false,
      selector: (row) => row?.name || '-',
    },
    {
      name: t('patient_balance'),
      sortable: false,
      omit: false,
      selector: (row) => {
        return (
          <Box
            sx={{
              color: 'red',
            }}
          >
            {`${getFixedAmount(row?.balance_amount)}` || 0}
          </Box>
        );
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
      cell: () => <></>,
      maxWidth: '0',
    },
  ];

  const visibleColumns = tableColums.filter((column) => {
    return !omittedColumns?.includes(column?.name);
  });

  const handleCheckboxChange = (columnName) => {
    // Toggle the visibility of the column
    setOmittedColumns((prevColumns) =>
      prevColumns.includes(columnName) ? prevColumns.filter((col) => col !== columnName) : [...prevColumns, columnName]
    );
  };

  const handleRowExpanded = (state, data) => {
    const fIdx = tableData?.findIndex((i) => i?.id === data?.id);
    if (state) {
      const body = {
        patient_id: data?.id || '',
        start_date: filtersPatientBalance?.start_date || '',
        end_date: filtersPatientBalance?.end_date || '',
        bill_type: 'Cash',
      };
      dispatch(GetPatientPendingInvReport(body))
        .unwrap()
        .then(({ data }) => {
          if (data?.success) {
            dispatch(
              handlePatientBalanceInnerTable({
                index: fIdx,
                newList: data?.data,
              })
            );
          }
        });
    } else {
      dispatch(
        handlePatientBalanceInnerTable({
          index: fIdx,
          newList: [],
        })
      );
    }
  };

  const ExpandedComponent = useCallback(({ data }) => <PatientBalanceRptTableAccordion selectedItem={data} />, []);

  return (
    <>
      <Box>
        {filters}
        <Box sx={{ pt: 4 }}>
          <DataTable
            columns={visibleColumns}
            data={tableData}
            pagination
            paginationComponent={DataTablePagination}
            progressPending={loading}
            progressComponent={<LinearIndeterminate />}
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
            onRowExpandToggled={handleRowExpanded}
            customStyles={customStyles}
          />
        </Box>
      </Box>
      <DataTableSettingModal
        open={open}
        close={() => setOpen(false)}
        tableColums={tableColums}
        omittedColumns={omittedColumns}
        preDisabled={['Patient mrn', 'Patient Name']}
        handleCheckboxChange={handleCheckboxChange}
      />
    </>
  );
};

export default PatientBalanceRptTable;
