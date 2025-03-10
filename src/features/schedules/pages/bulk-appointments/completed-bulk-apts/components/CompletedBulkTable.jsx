import React, { useCallback, useState } from 'react';
import DataTable from 'react-data-table-component';
import {
  LinearIndeterminate,
  customStyles,
} from 'src/features/billing/blocks/invoice-blocks/invoice-table/InvoiceTable';
import { ViewBulkAppointment } from '../../config/BulkAppointmentApi';
import { InvoiceToolbar } from 'src/features/patients/utils/patient-treatmentnotes/treatmentnote-print';
import BulkPrint from '../../components/BulkPrint';
import { useDispatch } from 'react-redux';
import { getDateFormate } from 'src/constants/helper';
import { Box, IconButton, LinearProgress, Typography } from '@mui/material';
import SettingsIcon from '@mui/icons-material/Settings';
import i18next from 'i18next';
import ActionComplete from './ActionComplete';
import DataTablePagination, { CustomTableCell } from 'src/components/ui/DataTablePagination';
import CompleteAccordionDetails from './AccordionDetails';
import DataTableSettingModal from 'src/components/ui/DataTableSettingModal';
import { t } from 'i18next';
import moment from 'moment';
import { useNavigate } from 'react-router-dom';
import {
  handleCashInvoiceStatus,
  handleCIAdvance,
} from 'src/features/billing-new/invoices/cash-invoice/config/CashInvoiceSlice';
import { HtmlTooltip } from 'src/services/shared/sharedStyle';
import { handleCompletedFilters } from 'src/features/approvals/config/ApprovalSlice';
import { useSelector } from 'react-redux';

const BulkAttendanceRange = ({ row }) => {

  const usedValue = row?.attendance_template_count || 0;
  const totalValue = row?.quantity || 1; // Avoid division by zero
  const ProgressValue = Math.min(Math.max(parseInt((usedValue / totalValue) * 100), 0), 100); // Clamp between 0-100

  const pColor = ProgressValue <= 30 ? '#ff6f61' : ProgressValue <= 80 ? '#1e88e5' : '#43a047'; // Dynamic colors

  return (
    <Box sx={{ width: '100%', position: 'relative', padding: '10px 0' }}>
      {/* Linear Progress Bar */}
      <LinearProgress
        variant="determinate"
        value={ProgressValue}
        sx={{
          height: 20,
          borderRadius: 10,
          backgroundColor: '#e0e0e0', // Gray for unfilled part
          '& .MuiLinearProgress-bar': {
            transform: ProgressValue > 0 ? `translateX(-${100 - ProgressValue}%) !important` : 0,
            backgroundColor: pColor, // Dynamic color for filled portion
            transition: 'width 0.5s ease-in-out', // Smooth animation when filling
          },
        }}
      />
      {/* Text Display */}
      <Typography
        variant="body2"
        sx={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          fontSize: '9px',
          transform: 'translate(-50%, -50%)',
          color: '#555555',
          fontWeight: 'bold',
        }}
      >
        {ProgressValue}% Complete
      </Typography>
    </Box>
  );
};

const isExpiredSO = (row) => {
  const now = moment();
  const endOfExpiryDate = moment(row?.so_expiry_date).endOf('day');
  return endOfExpiryDate.isBefore(now);
};

export const BulkPrintComp = ({ row }) => {
  const { singleCompletedBulk, apptStatusListBulk } = useSelector((state) => state.BulkAppointmentSlice);
  const { logedinBusinessunitList } = useSelector((state) => state.HeaderSlice);
  const primaryDoctor = logedinBusinessunitList[0]?.setting?.bulk_print_primary_doctor || false;
  console.log({ primaryDoctor })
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
      <BulkPrint bulkData={printAbleBulk} primaryDoctor={primaryDoctor} />
    </InvoiceToolbar>
  );
};

const BulkInvNumber = ({ row }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleInvNavigate = (i) => {
    dispatch(handleCIAdvance());
    dispatch(handleCashInvoiceStatus(false));
    if (i?.invoice_status !== 'Draft') {
      var invType = row?.patient_type;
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

const CompletedBulkTable = ({ tableData, loading, totalRows, handlePerRowsChange, handlePageChange, fetchList }) => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [omittedColumns, setOmittedColumns] = useState([
    'SO Expiry Date',
    'Credit note qty.',
    'Sub Speciality',
    'No. Of Sessions',
    'Credit note qty',
  ]);
  const [open, setOpen] = useState(false);

  const handleSOEdit = (row) => {
    if (row?.order_number) {
      navigate(`/billing/view-service-order/${row?.so_order_id}`, {
        state: {
          isView: true,
          status: 'Approved',
        },
      });
    } else {
      navigate(`/billing/update-service-order/${row?.so_order_id}`, {
        state: {
          isView: false,
          status: 'Draft',
          billType: row?.patient_type || 'Cash',
        },
      });
    }
  };

  const tableColums = [
    {
      name: 'Bulk No.',
      sortable: false,
      omit: false,
      cell: (row) => {
        return (
          <Box
            className="styledLink"
            onClick={() => {
              const state = { updateSelectedItem: row };
              navigate('/bulk-appointment-update', { state });
            }}
          >
            {`BLK - ${row?.bulk_number}` || '-'}
          </Box>
        );
      },
      selector: (row) => `BLK - ${row?.bulk_number}` || '-',
    },
    {
      name: 'Date',
      sortable: false,
      omit: false,
      cell: (row) => (row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'),
      //   {
      //   return (
      //     <Box
      //       className="styledLink"
      //       onClick={() => {
      //         const state = { updateSelectedItem: row };
      //         navigate('/bulk-appointment-update', { state });
      //       }}
      //     >
      //       {row?.create_date ? getDateFormate(new Date(row?.create_date)) : '-'}
      //     </Box>
      //   );
      // },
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
              {`${row?.patient_information?.patient_mrn || ''} - ${row?.patient_information?.first_name || ''} ${row?.patient_information?.middle_name || ''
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
      name: 'Qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.quantity || 0,
    },
    {
      name: 'Credit note qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.credit_note_qty || 0,
    },
    {
      name: 'Total count',
      sortable: false,
      omit: false,
      selector: (row) => row?.bulkCount?.total_count || 0,
    },
    {
      name: 'Consumed count',
      sortable: false,
      omit: false,
      selector: (row) => row?.bulkCount?.consumed_count || 0,
    },
    {
      name: 'Visited count',
      sortable: false,
      omit: false,
      selector: (row) => row?.vistCount?.total_count || 0,
    },
    {
      name: 'Remaining qty',
      sortable: false,
      omit: false,
      selector: (row) => row?.bulkCount?.remaining_qty || 0,
    },
    {
      name: 'Attendance Range',
      sortable: false,
      omit: false,
      minWidth: '11rem',
      cell: (row) => <BulkAttendanceRange row={row} />,
      fixed: true,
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
        customStyles={customStyles}
        expandableRows
        expandableRowsComponent={ExpandedComponent}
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

export default CompletedBulkTable;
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
