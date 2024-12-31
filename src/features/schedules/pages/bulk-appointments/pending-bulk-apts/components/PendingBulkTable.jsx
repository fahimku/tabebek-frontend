import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import { useNavigate } from 'react-router-dom';
import { useMemo } from 'react';
import AddBoxIcon from '@mui/icons-material/AddBox';
import { getDateFormate } from 'src/constants/helper';
import { Box, IconButton, Typography } from '@mui/material';
import i18next, { t } from 'i18next';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import PendingAccordionDetails from './AccordionDetails';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import SettingsIcon from '@mui/icons-material/Settings';
import moment from 'moment';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import {
  handleCashInvoiceStatus,
  handleCIAdvance,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { LinearIndeterminate } from 'src/components/ui/LinearIndeterminate';
import { customStyles } from 'src/features/billing-new/invoices/invoice-table';
import { useDispatch } from 'react-redux';
import { handleCompletedFilters } from 'src/features/approvals/config/ApprovalSlice';

const BulkInvNumber = ({ row }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleInvNavigate = (i) => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    if (i?.invoice_status !== 'Draft') {
      var invType = row?.bill_type;
      navigate(`/billing/invoices/view-invoice/${i?.brach_invoice_id}`, {
        state: {
          isView: true,
          section: i?.performa_number ? 'Proforma' : 'Insurance',
          billType:
            invType === 'Cash'
              ? 'Cash'
              : invType === 'Cash Insurance' || invType === 'Insurance'
                ? 'Insurance'
                : invType === 'Cash Credit' || invType === 'Credit'
                  ? 'Credit'
                  : 'Cash',
        },
      });
    } else {
      navigate(`/billing/invoices/update-invoice/${i?.brach_invoice_id}`);
    }
  };
  return (
    <>
      {row?.invoice?.map((i) => {
        return (
          <Box className="styledLink" onClick={() => handleInvNavigate(i)}>
            {i?.performa_number
              ? `PRO - ${i?.performa_number}`
              : i?.invoice_number
                ? `INV - ${i?.invoice_number}`
                : `DRAFT - ${i?.draft_number}` || '-'}
          </Box>
        );
      })}
    </>
  );
};

const PendingBulkTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [open, setOpen] = useState(false);
  const [omittedColumns, setOmittedColumns] = useState([
    'SO Expiry Date',
    'Credit note qty.',
    'Sub Speciality',
    'No. Of Sessions',
  ]);

  const isExpiredSO = (row) => {
    const now = moment();
    const endOfExpiryDate = moment(row?.so_expiry_date).endOf('day');
    return endOfExpiryDate.isBefore(now);
  };

  const handleSOEdit = (row) => {
    if (row?.order_number) {
      navigate(`/billing/view-service-order/${row?.service_order_id}`, {
        state: {
          isView: true,
          status: 'Approved',
        },
      });
    } else {
      navigate(`/billing/update-service-order/${row?.service_order_id}`, {
        state: {
          isView: false,
          status: 'Draft',
          billType: row?.bill_type || 'Cash',
        },
      });
    }
  };

  const tableColums = useMemo(
    () => [
      {
        name: 'Date',
        sortable: false,
        omit: false,
        cell: (row) => {
          return (
            <Box
              className="styledLink"
              onClick={() => {
                // dispatch(handleCreateBulkPendingSelectedItem(row));
                const state = { createSelectedItem: row };
                navigate('/bulk-appointment-create', { state });
              }}
            >
              {row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'}
            </Box>
          );
        },
        selector: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
      },
      {
        name: 'Order No.',
        sortable: false,
        omit: false,
        cell: (row) => {
          return (
            <Box className="styledLink" onClick={() => handleSOEdit(row)}>
              {row?.order_number ? `SO - ${row?.order_number}` : `DRFT - ${row?.draft_number}`}
            </Box>
          );
        },
        selector: (row) => (row?.order_number ? `SO - ${row?.order_number}` : `DRFT - ${row?.draft_number}`),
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
        name: 'Invoice No.',
        sortable: false,
        omit: false,
        cell: (row) => (row?.invoice?.length > 0 ? <BulkInvNumber row={row} /> : '-'),
        selector: (row) => row?.invoice?.map((i) => i?.invoice_number)?.toString() || '',
      },
      {
        name: 'Approval No.',
        sortable: false,
        omit: false,
        cell: (row) => {
          var dValue = (
            <Box
              className="styledLink"
              onClick={() => {
                dispatch(
                  handleCompletedFilters({
                    check: 'changeValue',
                    name: 'approval_number',
                    value: row?.approval?.approval_number,
                  })
                );
                navigate('/approvals?tab=4');
              }}
            >
              {row?.approval?.approval_number || '-'}
            </Box>
          );
          return row?.approval?.approval_number ? <CustomTableCell value={dValue} /> : '-';
        },
        selector: (row) => row?.approval?.approval_number || '-',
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
        cell: (row) => (
          <CustomTableCell
            value={
              (
                row?.practitioners?.length > 0 && row?.practitioners?.map((i) => i?.staff_information?.name)
              ).toString() || '-'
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
